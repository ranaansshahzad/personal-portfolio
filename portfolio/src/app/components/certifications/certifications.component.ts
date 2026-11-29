import { Component, AfterViewInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type IssuerLogo = 'microsoft' | 'google' | 'mindluster' | 'visionet';
type CertGroup = 'applied' | 'microsoft' | 'other';

interface Certification {
  title: string;
  issuer: string;
  logo: IssuerLogo;
  issued: string;
  group: CertGroup;
  credentialId?: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent implements AfterViewInit {
  readonly linkedInCertsUrl = 'https://www.linkedin.com/in/rana-ans-shahzad-226818162/details/certifications/';

  // Newest first
  readonly certifications: Certification[] = [
    { title: 'Microsoft Power Platform security and governance', issuer: 'Microsoft', logo: 'microsoft', issued: 'Jul 2026', group: 'applied' },
    { title: 'Optimize business processes with Microsoft 365 Copilot', issuer: 'Microsoft', logo: 'microsoft', issued: 'Feb 2026', group: 'applied' },
    { title: 'Create agents in Microsoft Copilot Studio', issuer: 'Microsoft', logo: 'microsoft', issued: 'Jan 2026', group: 'applied' },
    { title: 'Create and manage model-driven apps with Power Apps and Dataverse', issuer: 'Microsoft', logo: 'microsoft', issued: 'Jan 2026', group: 'applied' },
    { title: 'Agile Management', issuer: 'MindLuster', logo: 'mindluster', issued: 'Mar 2025', group: 'other', credentialId: '0cf39858' },
    { title: 'Git and GitHub Fundamentals', issuer: 'Microsoft Imagine Cup', logo: 'microsoft', issued: 'Feb 2025', group: 'microsoft' },
    { title: 'Level 3 Leadership: A Path Towards Transcendence', issuer: 'Microsoft Imagine Cup', logo: 'microsoft', issued: 'Dec 2024', group: 'microsoft' },
    { title: 'Foundations of Cybersecurity', issuer: 'Google', logo: 'google', issued: 'Aug 2023', group: 'other', credentialId: 'NBES32K3AUNL' },
    { title: 'Create components with Power Apps Component Framework', issuer: 'Microsoft', logo: 'microsoft', issued: 'Jun 2023', group: 'applied' },
    { title: 'Automate a business process using Power Automate', issuer: 'Microsoft', logo: 'microsoft', issued: 'Jun 2023', group: 'applied' },
    { title: 'Microsoft Certified: Power Platform Fundamentals', issuer: 'Microsoft', logo: 'microsoft', issued: 'May 2023', group: 'microsoft', credentialId: 'I777-6320' },
    { title: 'Information Security Fundamentals – Module 1', issuer: 'Visionet Systems Inc.', logo: 'visionet', issued: 'Nov 2022', group: 'other' },
    { title: 'Information Security Fundamentals – Module 2', issuer: 'Visionet Systems Inc.', logo: 'visionet', issued: 'Nov 2022', group: 'other' },
    { title: 'Information Security Fundamentals – Module 3', issuer: 'Visionet Systems Inc.', logo: 'visionet', issued: 'Nov 2022', group: 'other' }
  ];

  readonly filters: { id: 'all' | CertGroup; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'applied', label: 'Applied Skills' },
    { id: 'microsoft', label: 'Microsoft' },
    { id: 'other', label: 'Google & Others' }
  ];

  activeFilter = signal<'all' | CertGroup>('all');
  hasFiltered = signal<boolean>(false);
  private entrance?: gsap.core.Tween;

  setFilter(id: 'all' | CertGroup) {
    // Once the visitor interacts, drop the scroll entrance so it can't leave cards hidden
    this.entrance?.scrollTrigger?.kill();
    this.entrance?.progress(1);
    this.hasFiltered.set(true);
    this.activeFilter.set(id);
  }

  readonly visibleCerts = computed(() => {
    const f = this.activeFilter();
    return f === 'all' ? this.certifications : this.certifications.filter(c => c.group === f);
  });

  countFor(id: 'all' | CertGroup): number {
    return id === 'all' ? this.certifications.length : this.certifications.filter(c => c.group === id).length;
  }

  ngAfterViewInit() {
    this.entrance = gsap.fromTo('.cert-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        scrollTrigger: {
          trigger: '.certs-grid',
          start: 'top 88%',
          toggleActions: 'play none none none'
        },
        // Hand control back to CSS so filtering/hover transitions aren't fighting inline styles
        clearProps: 'transform,opacity'
      }
    );
  }
}
