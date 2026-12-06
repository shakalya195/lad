import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ContactComponent } from './pages/contact/contact';
import { DonateComponent } from './pages/donate/donate';
import { WorkWithUsComponent } from './pages/work-with-us/work-with-us';
import { InternshipsComponent } from './pages/internships/internships';
import { PartnersComponent } from './pages/partners/partners';
import { TermsComponent } from './pages/terms/terms';
import { PrivacyComponent } from './pages/privacy/privacy';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'LAD Foundation | Home' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us | LAD Foundation' },
  { path: 'donate', component: DonateComponent, title: 'Donate | LAD Foundation' },
  { path: 'work-with-us', component: WorkWithUsComponent, title: 'Work with Us | LAD Foundation' },
  { path: 'internships', component: InternshipsComponent, title: 'Internships | LAD Foundation' },
  { path: 'partners', component: PartnersComponent, title: 'Our Partners | LAD Foundation' },
  { path: 'terms', component: TermsComponent, title: 'Terms and Conditions | LAD Foundation' },
  { path: 'privacy', component: PrivacyComponent, title: 'Privacy Policy | LAD Foundation' },
  { path: '**', redirectTo: '' },
];
