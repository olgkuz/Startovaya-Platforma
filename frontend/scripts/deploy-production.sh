#!/usr/bin/env bash

set -Eeuo pipefail

readonly REPOSITORY_ROOT='/opt/startovaya-platforma'
readonly FRONTEND_ROOT="${REPOSITORY_ROOT}/frontend"
readonly BUILD_ROOT="${FRONTEND_ROOT}/dist/startovaya-platforma-frontend/browser"
readonly WEB_ROOT='/var/www/startovaya-ploshadka.ru/current'
readonly BACKUP_ROOT='/var/backups/startovaya-ploshadka'
readonly SITE_ORIGIN='https://startovaya-ploshadka.ru'

timestamp="$(date '+%Y%m%d-%H%M%S')"
backup_directory="${BACKUP_ROOT}/${timestamp}"
backup_created=false
deployment_started=false

log() {
  printf '\n[%s] %s\n' "$(date '+%H:%M:%S')" "$1"
}

fail() {
  printf '\nОшибка: %s\n' "$1" >&2
  exit 1
}

rollback() {
  local exit_code=$?

  if [[ "${deployment_started}" == true && "${backup_created}" == true ]]; then
    printf '\nПроверка не прошла. Возвращаю предыдущую версию сайта...\n' >&2
    rsync -a --delete "${backup_directory}/" "${WEB_ROOT}/"
    chown -R www-data:www-data "${WEB_ROOT}"
    /usr/sbin/nginx -t
    systemctl reload nginx
    printf 'Предыдущая версия восстановлена из %s\n' "${backup_directory}" >&2
  fi

  exit "${exit_code}"
}

trap rollback ERR

[[ "${EUID}" -eq 0 ]] || fail 'запустите скрипт от root'
[[ "${WEB_ROOT}" == '/var/www/startovaya-ploshadka.ru/current' ]] || fail 'неожиданный путь публикации'
[[ -d "${REPOSITORY_ROOT}/.git" ]] || fail "репозиторий не найден: ${REPOSITORY_ROOT}"
[[ -d "${WEB_ROOT}" ]] || fail "текущая версия сайта не найдена: ${WEB_ROOT}"

for command_name in git npm rsync curl systemctl; do
  command -v "${command_name}" >/dev/null 2>&1 || fail "не найдена команда ${command_name}"
done

[[ -x /usr/sbin/nginx ]] || fail 'не найден /usr/sbin/nginx'

log 'Проверяю состояние серверного репозитория'
cd "${REPOSITORY_ROOT}"
if [[ -n "$(git status --porcelain --untracked-files=no)" ]]; then
  fail 'на сервере есть несохранённые изменения в отслеживаемых файлах'
fi

log 'Получаю подтверждённую версию из GitHub'
git fetch origin main
git pull --ff-only origin main
deployed_commit="$(git rev-parse --verify HEAD)"

log 'Устанавливаю зависимости и собираю Angular'
cd "${FRONTEND_ROOT}"
npm ci
npm run build
npm run check:prerender
npm run check:search-files
npm run check:social-images
npm run check:favicons

[[ -f "${BUILD_ROOT}/index.html" ]] || fail 'в сборке отсутствует index.html'
[[ -f "${BUILD_ROOT}/cases/shower-glass/index.html" ]] || fail 'не предрендерен кейс душевых ограждений'
[[ -f "${BUILD_ROOT}/social/og-case-shower-glass.png" ]] || fail 'не создано социальное изображение кейса'

log 'Сохраняю резервную копию текущей версии'
install -d -m 0750 "${backup_directory}"
rsync -a "${WEB_ROOT}/" "${backup_directory}/"
backup_created=true

log 'Публикую новую сборку'
deployment_started=true
rsync -a --delete "${BUILD_ROOT}/" "${WEB_ROOT}/"
chown -R www-data:www-data "${WEB_ROOT}"

log 'Проверяю Nginx и перезагружаю конфигурацию'
/usr/sbin/nginx -t
systemctl reload nginx

log 'Проверяю опубликованные страницы и файлы'
curl --fail --silent --show-error --retry 3 --retry-delay 2 "${SITE_ORIGIN}/" >/dev/null
curl --fail --silent --show-error --retry 3 --retry-delay 2 "${SITE_ORIGIN}/cases/shower-glass" >/dev/null
curl --fail --silent --show-error --retry 3 --retry-delay 2 "${SITE_ORIGIN}/privacy" >/dev/null
curl --fail --silent --show-error --retry 3 --retry-delay 2 "${SITE_ORIGIN}/sitemap.xml" >/dev/null
curl --fail --silent --show-error --retry 3 --retry-delay 2 "${SITE_ORIGIN}/social/og-case-shower-glass.png" >/dev/null

deployment_started=false
trap - ERR

printf '\nДеплой завершён успешно.\n'
printf 'Коммит: %s\n' "${deployed_commit}"
printf 'Резервная копия: %s\n' "${backup_directory}"
