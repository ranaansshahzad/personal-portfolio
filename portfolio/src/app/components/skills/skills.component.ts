import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  level: number; // percentage (e.g., 90)
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements AfterViewInit {
  
  skillCategories: SkillCategory[] = [
    {
      title: 'Platforms & Tools',
      skills: [
        { name: 'Dynamics 365 CE (Sales & Customer Service)', level: 95 },
        { name: 'Power Apps (Model-Driven & Canvas)', level: 95 },
        { name: 'Power Automate & Cloud Flows', level: 95 },
        { name: 'Business Process Flows & Business Rules', level: 92 },
        { name: 'SharePoint Online & Power BI', level: 90 },
        { name: 'Power Portal (Power Apps Portals)', level: 88 },
        { name: 'AI Copilot Agents', level: 85 },
        { name: 'Customer Insights - Journeys', level: 80 }
      ]
    },
    {
      title: 'Development',
      skills: [
        { name: 'C# / .NET Plugins (incl. Pre-Operation)', level: 90 },
        { name: 'JavaScript Web Resources', level: 92 },
        { name: 'Plugin Registration Tool & Visual Studio', level: 90 },
        { name: 'SPFx (SharePoint Framework)', level: 85 },
        { name: 'Custom Components (PCF)', level: 80 },
        { name: 'JavaScript, HTML5, CSS3 & Bootstrap', level: 88 }
      ]
    },
    {
      title: 'Data & Integration',
      skills: [
        { name: 'Dataverse', level: 95 },
        { name: 'REST APIs & Custom Connectors', level: 88 },
        { name: 'SQL Server', level: 85 },
        { name: 'Microsoft Business Central Integration', level: 84 },
        { name: 'SAP Integration', level: 82 },
        { name: 'Intercom Integration', level: 82 },
        { name: 'Azure App Registration', level: 85 },
        { name: 'Sharegate Migration', level: 85 }
      ]
    },
    {
      title: 'ALM & Collaboration',
      skills: [
        { name: 'ALM & Solution Deployment (DEV / UAT / Prod)', level: 92 },
        { name: 'Security Roles & Role-Based Access', level: 92 },
        { name: 'Microsoft Teams Collaboration', level: 90 },
        { name: 'Scrum & Jira', level: 85 }
      ]
    }
  ];

  ngAfterViewInit() {
    this.initScrollAnimations();
  }

  private initScrollAnimations() {
    // Reveal skill category cards
    gsap.fromTo('.category-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Animate progress bars from 0 to target width
    gsap.fromTo('.progress-fill',
      { width: '0%' },
      {
        width: (index, target) => target.getAttribute('data-level') + '%',
        duration: 1.5,
        ease: 'power2.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}
