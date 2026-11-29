import { Component, HostListener } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { EducationCertsComponent } from './components/education-certs/education-certs.component';
import { CertificationsComponent } from './components/certifications/certifications.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    TimelineComponent,
    EducationCertsComponent,
    CertificationsComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'portfolio';

  // Moves the specular highlight on whichever glass surface is under the pointer
  @HostListener('document:pointermove', ['$event'])
  onPointerMove(event: PointerEvent) {
    const target = event.target as HTMLElement | null;
    const glass = target?.closest?.('.glass-card') as HTMLElement | null;
    if (!glass) return;
    const rect = glass.getBoundingClientRect();
    glass.style.setProperty('--glow-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    glass.style.setProperty('--glow-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }
}

