import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  achievement: string;
  tags: string[];
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent implements AfterViewInit {
  experiences: Experience[] = [
    {
      role: 'Microsoft Dynamics 365 CRM Developer & Power Platform AI Developer',
      company: 'Tech Implement',
      location: 'Lahore, Pakistan (Onsite)',
      period: 'Mar 2025 - Present',
      description: [
        'Customized the Dynamics 365 Sales module to client requirements for Speridian Technologies (USA), collaborating with the India-based team.',
        'Developed and implemented multiple C# plugins, including Pre-Operation plugins, and multiple JavaScript web resources for Dynamics 365 Sales.',
        'Implemented multiple business process flows and handled solution deployments across 3 environments (DEV, UAT, Production).',
        'Integrated Intercom with a Dynamics 365 Model-Driven App for Microba (Australia), syncing Intercom email activities to the Contact Timeline.',
        'Integrated Dynamics 365 with Microsoft Business Central for NZF (UK) using Power Automate and Azure App Registration for secure data exchange.',
        'Customized Dataverse entities, forms and views and implemented role-based security across Dynamics 365 Sales and Customer Service modules.',
        'Built Canvas Apps with SharePoint Online and Power Automate cloud flows; delivered Dynamics 365 Customer Insights - Journeys solution demos.'
      ],
      achievement: 'Delivered Dynamics 365 Sales customizations for Speridian Technologies (USA) end to end, from development to Production deployment.',
      tags: ['Dynamics 365 Sales', 'C# Plugins', 'JavaScript Web Resources', 'Business Process Flows', 'Dataverse', 'Business Central', 'Intercom', 'ALM']
    },
    {
      role: 'Microsoft Power Platform, SharePoint SPFx & AI Copilot Consultant',
      company: 'AHF Business Solutions Ltd',
      location: 'Bradford, UK (Remote)',
      period: 'Mar 2023 - Jan 2026',
      description: [
        'Single-handedly built the 4-system Assisted Lives healthcare suite (AL HUB, AL HRM, Finance, Support & Ticketing), owning all development and ALM.',
        'Delivered a custom Dynamics 365 Model-Driven app for LION Elastomers (USA) with bi-directional SAP integration via Power Automate.',
        'Developed multiple JavaScript web resources, plugins, Power Automate flows and approval systems for the LION Elastomers application.',
        'Customized Dynamics 365 Sales for UnderControl (New Zealand) using plugins, JavaScript web resources, Power Automate and Power BI.',
        'Developed The Knowledge Portal, a Document Management System built with SharePoint Framework (SPFx) on SharePoint Online document libraries.',
        'Built an oil well monitoring solution for Tengizchevroil using Power Apps, SQL Server and Power Automate.',
        'Built Power Apps solutions with Power Automate workflows for 3 clients covering HRMS, expense management and clinical document management.',
        'Performed SharePoint tenant-to-tenant migrations with Sharegate and, as Junior Team Lead, guided developers and reviewed solutions.'
      ],
      achievement: 'Single-handedly delivered the Assisted Lives suite of 4 integrated systems, handling all development, ALM and Power BI reporting.',
      tags: ['Dynamics 365', 'Power Apps', 'Power Automate', 'SPFx', 'SAP Integration', 'Dataverse', 'Power BI', 'Sharegate']
    },
    {
      role: 'Microsoft Power Platform Trainee Consultant',
      company: 'Systems Limited',
      location: 'Lahore, Pakistan (Onsite)',
      period: 'Oct 2022 - Mar 2023',
      description: [
        'Developed Power Apps (Canvas and Model-Driven) applications for event management, finance operations and internal workflows.',
        'Built and supported Power Portal (Power Apps Portals) sites for the Dubai World Trade Centre, serving exhibitors and internal departments.',
        'Automated approval workflows and business processes using Power Automate integrated with SharePoint Online.',
        'Integrated Power Apps with SharePoint and Microsoft services for reporting, alerts and data management with role-based access.'
      ],
      achievement: 'Contributed to 4 applications in the Dubai World Trade Centre (DWTC) event management suite.',
      tags: ['Canvas Apps', 'Model-Driven Apps', 'Power Portal', 'Power Automate', 'SharePoint Online']
    },
    {
      role: 'SharePoint Administrator / Developer',
      company: 'WilCode Development / Digital Development',
      location: 'Lahore, Pakistan (Hybrid)',
      period: 'Feb 2021 - Sep 2022',
      description: [
        'Administered SharePoint Online environments, ensuring system stability, performance and availability.',
        'Implemented SharePoint Online solutions for document management and business process automation.',
        'Configured document libraries, permissions and role-based access control for secure data management.',
        'Developed custom workflows to streamline internal processes and supported business teams by resolving technical issues.'
      ],
      achievement: 'Improved internal collaboration and document management efficiency through optimized SharePoint solutions.',
      tags: ['SharePoint Online', 'SharePoint Workflows', 'Document Libraries', 'Permissions', 'Administration']
    }
  ];

  ngAfterViewInit() {
    this.initTimelineAnimations();
  }

  private initTimelineAnimations() {
    // 1. Draw the timeline line on scroll
    gsap.fromTo('.timeline-progress-line',
      { height: '0%' },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline-main-container',
          start: 'top 20%',
          end: 'bottom 80%',
          scrub: true
        }
      }
    );

    // 2. Animate cards and markers entrance
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item, index) => {
      // Card entrance (left/right fade)
      const card = item.querySelector('.timeline-card');
      const marker = item.querySelector('.timeline-marker');
      
      const isEven = index % 2 === 0;
      
      gsap.fromTo(card,
        { 
          opacity: 0, 
          x: isEven ? -50 : 50 
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.fromTo(marker,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }
}
