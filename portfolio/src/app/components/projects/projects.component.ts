import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  role: string;
  description: string;
  platform: string;
  tech: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements AfterViewInit {
  projects: Project[] = [
    // Tech Implement
    {
      title: 'AI-Powered Teams Meeting Automation for Dynamics 365 CRM',
      role: 'Tech Implement',
      description: 'End-to-end integration between Microsoft Teams and a model-driven CRM for Lion Elastomers (US synthetic rubber manufacturer) that turns customer meetings into complete CRM records without manual note-taking. A custom JavaScript dialog schedules Teams meetings from a contact via Microsoft Graph; five Power Automate flows handle transcript detection, Call Log creation, secure transcript download through an app-only Entra ID app registration, and AI processing. An AI Builder prompt (GPT-4.1 mini, structured JSON output) writes a meeting summary and extracts action items with owner and due date, grounded strictly in the transcript, creating salesperson-assigned records with duplicate/overwrite safeguards, safe re-runs and error logging. Also designed the Dataverse data model and wrote the functional and technical documentation.',
      platform: 'USA · AI Meeting Automation',
      tech: ['Power Automate', 'Dataverse', 'Power Apps (Model-Driven)', 'AI Builder Prompts', 'Microsoft Graph API', 'Microsoft Teams', 'Microsoft Entra ID', 'JavaScript']
    },
    {
      title: 'Dynamics 365 for School Admissions & Complaint Management',
      role: 'Tech Implement',
      description: 'Working Dynamics 365 proof of concept for The City School (Pakistani private school network) enterprise CRM RFP, built entirely through standard configuration. Modelled the five-level structure (Head Office, Region, Area, Campus, Department) as business units with security roles scoping campus and regional access. Adapted Dynamics 365 Sales for admissions (custom Lead fields, Opportunity renamed to Admission Enquiry, two business process flows through to enrolment) and Customer Service for parent complaints (category and campus on Case, WhatsApp and Walk-in origins, four-level priority matching the escalation matrix, six-stage complaint flow). Built Admissions and Complaint dashboards with six charts, loaded sample data via CSV import, and produced the client demo document with a requirements coverage matrix.',
      platform: 'Pakistan · D365 Sales & Customer Service PoC',
      tech: ['Dynamics 365 Sales', 'Dynamics 365 Customer Service', 'Dataverse', 'Power Apps (Model-Driven)', 'Business Process Flows', 'Business Units & Security Roles']
    },
    {
      title: 'Speridian Technologies',
      role: 'Tech Implement',
      description: 'Dynamics 365 Sales implementation for a US-based client operating across multiple regions - delivered multiple Sales module customizations, C# plugins (including Pre-Operation), JavaScript web resources and business process flows, with deployments from DEV to UAT to Production alongside the India-based team.',
      platform: 'USA · Dynamics 365 Sales CRM',
      tech: ['Dynamics 365 Sales', 'C# Plugins', 'JavaScript Web Resources', 'Business Process Flows', 'Dataverse', 'Solution Deployment']
    },
    {
      title: 'InfoDash',
      role: 'Tech Implement',
      description: 'Revenue-automation and sales-pipeline CRM - automated revenue calculation logic, contract value formulas with monthly term conversion, structured subscription product catalog, and opportunity-filtering workflows with Power BI dashboards.',
      platform: 'USA · Dynamics 365 Sales CRM',
      tech: ['Dynamics 365 Sales', 'Model-Driven Apps', 'Dataverse', 'Power Automate', 'Power BI']
    },
    {
      title: 'NZF - National Zakat Foundation',
      role: 'Tech Implement',
      description: 'Model-Driven charity CRM for donation tracking and fundraising - donor & donation management, customized Sales/Marketing/Service modules, automated approvals, plus Business Central integration via Power Automate with Azure App Registration for secure authentication.',
      platform: 'UK · D365 CRM & Business Central',
      tech: ['Power Apps', 'Dataverse', 'Dynamics 365 Modules', 'Business Central', 'Power Automate', 'Azure']
    },
    {
      title: 'Microba',
      role: 'Tech Implement',
      description: 'End-to-end equipment register solution built independently - Canvas App for equipment registration and tracking with document management, backed by SharePoint and Power Automate. Also integrated Intercom with a Dynamics 365 Model-Driven App, syncing Intercom email activities to the Contact Timeline.',
      platform: 'Australia · Equipment Register & Intercom',
      tech: ['Power Apps (Canvas)', 'D365 Model-Driven App', 'Intercom Integration', 'SharePoint Online', 'Power Automate']
    },
    {
      title: 'Restaurant365',
      role: 'Tech Implement',
      description: 'Reporting and analytics for a US-based client on the Restaurant365 platform - custom reports delivering operational and financial reporting insights.',
      platform: 'USA · Reporting & Analytics',
      tech: ['Restaurant365', 'Power BI', 'Reporting & Analytics']
    },
    // AHF Business Solutions Ltd
    {
      title: 'Assisted Lives',
      role: 'AHF Business Solutions',
      description: 'Enterprise healthcare suite developed single-handedly, covering all development and ALM end to end - AL HUB (data management), AL HRM (onboarding & lifecycle), Finance Management, Support & Ticketing, and SharePoint migration via Sharegate, with Power BI reporting across HR, finance, and operations.',
      platform: 'UK · Healthcare Enterprise Suite',
      tech: ['Power Apps', 'SharePoint Online', 'Power Automate', 'Dataverse', 'Power BI', 'ALM']
    },
    {
      title: 'LION Elastomers',
      role: 'AHF Business Solutions',
      description: 'Fully custom Dynamics 365 Model-Driven application with embedded custom Canvas pages and Dataverse - developed multiple JavaScript web resources and plugins, built Power Automate flows and approval systems, and designed bi-directional SAP integration (pulling data from SAP and pushing data back), with Power BI reporting.',
      platform: 'USA · Model-Driven + SAP Integration',
      tech: ['Dynamics 365', 'Model-Driven Apps', 'Canvas Apps', 'Dataverse', 'C# Plugins', 'JavaScript Web Resources', 'Power Automate', 'SAP', 'Power BI']
    },
    {
      title: 'UnderControl',
      role: 'AHF Business Solutions',
      description: 'Dynamics 365 Sales module solution - performed CRM customizations, developed plugins and JavaScript web resources, built Power Automate flows for process automation, and delivered Power BI reporting and dashboards for sales performance and analytics.',
      platform: 'New Zealand · Dynamics 365 Sales CRM',
      tech: ['Dynamics 365 Sales', 'C# Plugins', 'JavaScript Web Resources', 'Power Automate', 'Power BI', 'Dataverse']
    },
    {
      title: 'The Knowledge Portal',
      role: 'AHF Business Solutions',
      description: 'SPFx-based Document Management System built on SharePoint Online document libraries - a central portal for storing, organizing and accessing documents.',
      platform: 'SharePoint SPFx · Document Management',
      tech: ['SharePoint Online', 'SPFx', 'Document Libraries', 'Document Management']
    },
    {
      title: 'Tengizchevroil',
      role: 'AHF Business Solutions',
      description: 'Operational monitoring system for oil well performance and maintenance tracking - real-time monitoring dashboards, maintenance scheduling, and automated compliance reporting.',
      platform: 'USA · Oil Well Monitoring',
      tech: ['Power Apps', 'SQL Server', 'Power Automate', 'SharePoint']
    },
    {
      title: 'Teamsolve (HRMS)',
      role: 'AHF Business Solutions',
      description: 'Global HRMS for payroll and HR automation across regions - payroll, claims, bonuses, policies, automated salary-slip generation and a scalable ALM deployment strategy.',
      platform: 'Singapore · Global HRMS',
      tech: ['Power Apps', 'Power Automate', 'Dataverse', 'Custom Connectors', 'ALM']
    },
    {
      title: 'Clintech.ae',
      role: 'AHF Business Solutions',
      description: 'Clinical coding and document management solution for a UK healthcare support organization - Canvas Apps for clinical workflows, patient-record document management, and SPFx SharePoint customizations.',
      platform: 'UK · Clinical Coding & Documents',
      tech: ['Power Apps', 'Power Automate', 'SharePoint', 'SPFx']
    },
    {
      title: 'Polyteck Building Services',
      role: 'AHF Business Solutions',
      description: 'Power Apps-based expense management system for employee reimbursements - Canvas App for submission and tracking, automated approval workflows, and role-based security.',
      platform: 'UK · Expense Management',
      tech: ['Power Apps', 'Power Automate', 'SharePoint Online']
    },
    // Systems Limited
    {
      title: 'Dubai World Trade Centre (DWTC)',
      role: 'Systems Limited',
      description: 'Enterprise event management suite - Organizer Portal built on Power Portal (exhibitor registration & approvals), Outgoing Request Management, Parking Slot Allocation, and Petty Cash Management, streamlining event operations.',
      platform: 'UAE · Event Management Suite',
      tech: ['Power Apps', 'Power Portal', 'SharePoint', 'Power Automate']
    }
  ];

  ngAfterViewInit() {
    this.initScrollAnimations();
  }

  private initScrollAnimations() {
    // Staggered card fade-in
    gsap.fromTo('.project-card',
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // Gentle glass tilt (max ~4deg); the global pointer handler moves the specular light
  onMouseMove(event: MouseEvent, card: HTMLElement) {
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) scale3d(1.015, 1.015, 1.015)`;
  }

  onMouseLeave(card: HTMLElement) {
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }
}
