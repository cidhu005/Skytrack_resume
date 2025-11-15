import { Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { MapComponent } from './components/map/map.component';
import { ResumePanelComponent } from './components/resume-panel/resume-panel.component';
import { SkillsComponent } from './components/skills/skills.component';

export const routes: Routes = [
    { path: '', component: AboutComponent },
    { path: 'skills', component: SkillsComponent }, // /skills
    { path: 'contact', component: ContactComponent }, // /contact
    { path: 'tracker', component: MapComponent },   // /tracker (Leaflet map)
    { path: 'resume', component: ResumePanelComponent }
];
