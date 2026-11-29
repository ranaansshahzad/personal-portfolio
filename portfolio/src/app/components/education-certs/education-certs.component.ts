import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
}

interface Publication {
  title: string;
  publisher: string;
  link: string;
  description: string;
}

@Component({
  selector: 'app-education-certs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education-certs.component.html',
  styleUrl: './education-certs.component.scss'
})
export class EducationCertsComponent implements AfterViewInit {
  educationList: Education[] = [
    {
      degree: 'Master of Science (MSCS) in Computer Science',
      institution: 'University of Engineering & Technology (UET)',
      period: '2023 – 2025',
      location: 'Lahore, Pakistan'
    },
    {
      degree: 'Bachelor of Science (BSCS) in Computer Science',
      institution: 'Superior University',
      period: '2018 – 2022',
      location: 'Lahore, Pakistan'
    },
    {
      degree: 'Intermediate in Computer Science (ICS)',
      institution: 'Government Islamia College (GICCL)',
      period: '',
      location: 'Lahore, Pakistan'
    },
    {
      degree: 'Matriculation (Matric) in Computer Science',
      institution: 'Government Central Model School, Lower Mall',
      period: '',
      location: 'Lahore, Pakistan'
    }
  ];

  // Training not listed under LinkedIn licenses (those live in the Certifications section)
  additionalLearning: Certification[] = [
    {
      title: 'Microsoft Learn AI Skills Challenge',
      issuer: 'Microsoft',
      date: 'Aug 2023'
    },
    {
      title: 'Artificial Intelligence & Law',
      issuer: 'Lund University',
      date: ''
    }
  ];

  publication: Publication = {
    title: 'A Comprehensive Review of Cyber Threat Modeling and Phishing Resilience in the Microsoft 365 Cloud Ecosystem',
    publisher: 'International Journal of Computer Science & Technology (IJCST), Volume 16, Issue 1',
    link: 'https://www.ijcst.org/Volume16/Issue1/p2_16_1.pdf',
    description: 'A research publication reviewing cyber threat landscapes, risk modeling, and phishing resilience strategies for organizations operating in the Microsoft 365 cloud ecosystem.'
  };

  ngAfterViewInit() {
    this.initScrollAnimations();
  }

  private initScrollAnimations() {
    // Staggered column entry
    gsap.fromTo('.edu-col',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.25,
        scrollTrigger: {
          trigger: '.edu-certs-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}
