import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutComponent } from '../../components/about/about.component';
import { CasesComponent } from '../../components/cases/cases.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { FaqComponent } from '../../components/faq/faq.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { NeedsComponent } from '../../components/needs/needs.component';
import { ProcessComponent } from '../../components/process/process.component';
import { ServicesComponent } from '../../components/services/services.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';

@Component({
  selector: 'app-home-page',
  imports: [
    AboutComponent,
    CasesComponent,
    ContactComponent,
    FaqComponent,
    HeroComponent,
    NeedsComponent,
    ProcessComponent,
    ServicesComponent,
    SiteFooterComponent,
    SiteHeaderComponent,
  ],
  templateUrl: './home-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
