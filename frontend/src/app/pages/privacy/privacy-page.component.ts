import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';

@Component({
  selector: 'app-privacy-page',
  imports: [SiteFooterComponent, SiteHeaderComponent],
  templateUrl: './privacy-page.component.html',
  styleUrl: '../legal-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPageComponent {}
