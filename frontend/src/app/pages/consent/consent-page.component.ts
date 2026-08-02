import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';

@Component({
  selector: 'app-consent-page',
  imports: [SiteFooterComponent, SiteHeaderComponent],
  templateUrl: './consent-page.component.html',
  styleUrl: '../legal-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsentPageComponent {}
