import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Appoinment } from './appoinment/appoinment';
import { Tollbar } from './tollbar/tollbar';
export const routes: Routes = [
 { path: '', component: Tollbar },
  { path: '', component: Tollbar },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'appointment', component: Appoinment }


];
