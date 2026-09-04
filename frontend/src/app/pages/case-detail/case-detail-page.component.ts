import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { CASE_STUDIES, CaseId } from '../../data/case-studies';

@Component({
  selector: 'app-case-detail-page',
  imports: [RouterLink, SiteFooterComponent, SiteHeaderComponent],
  templateUrl: './case-detail-page.component.html',
  styleUrl: './case-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly caseStudy =
    CASE_STUDIES[this.route.snapshot.data['caseId'] as CaseId];
}
