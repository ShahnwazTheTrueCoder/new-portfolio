import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent implements AfterViewInit {
  experiences = [
    {
      role: 'Software Developer',
      company: 'Stellar Innovations Private Limited',
      period: 'Sep 2024 - Present',
      location: 'Bengaluru, Karnataka, India · On-site',
      highlights: [
        'Architected and built RESTful APIs using NestJS, serving 10+ microservice endpoints consumed by Angular frontend apps',
        'Optimized PostgreSQL queries reducing average response times by ~40% through indexing strategies and query restructuring',
        'Achieved 80%+ unit test coverage on backend modules using Jest, enforcing code quality via CI pipeline gates',
        'Implemented Docker-based local development workflow, cutting onboarding setup time from 2 days to under 2 hours',
      ],
      tags: ['Node.js', 'NestJS', 'Angular', 'PostgreSQL', 'Jest', 'Docker'],
      icon: 'fas fa-building',
      current: true,
    },
    {
      role: 'Full Stack Developer',
      company: 'Kairosmagus Private Limited',
      period: 'Jul 2022 - Sep 2024',
      location: 'Hyderabad, Telangana, India · Remote',
      highlights: [
        'Delivered 8+ client-facing Angular applications end-to-end across healthcare, fintech, and e-commerce domains',
        'Designed and implemented micro-frontend architecture using Single-SPA, enabling independent deployment of 4 app modules',
        'Led a 4-member frontend team — conducted code reviews, sprint planning, and mentored 2 junior developers',
        'Reduced initial page load time by 35% through lazy loading, tree-shaking, and CDN-based asset optimization',
        'Built reusable component libraries with Angular Material and Syncfusion, cutting UI development time by ~30% across projects',
      ],
      tags: ['Angular', 'Node.js', 'Micro-Frontend', 'Azure DevOps', 'Single-SPA', 'PostgreSQL'],
      icon: 'fas fa-code',
      current: false,
    },
    {
      role: 'Intern',
      company: 'Kairosmagus Private Limited',
      period: 'Apr 2022 - May 2022',
      location: 'Hyderabad, Telangana, India · Remote',
      highlights: [
        'Contributed to 2 production Angular modules — built form components and integrated REST API services',
        'Participated in 20+ code reviews, learning best practices for TypeScript typing, RxJS patterns, and Git workflows',
        'Gained hands-on experience with Postman for API testing and NoSQL Workbench for DynamoDB data modeling',
      ],
      tags: ['Angular', 'TypeScript', 'Postman', 'DynamoDB'],
      icon: 'fas fa-user-graduate',
      current: false,
    },
  ];

  education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Swami Vivekananda Subharti University, Meerut',
      period: '2018 - 2021',
      icon: 'fas fa-graduation-cap',
    },
    {
      degree: 'Certificate of Completion',
      school: 'Freedom English Academy (FEA) - Bharat Vihar',
      period: '2021',
      icon: 'fas fa-certificate',
    },
  ];

  ngAfterViewInit() {
    gsap.from('.exp-label', {
      scrollTrigger: { trigger: '.experience-section', start: 'top 90%', once: true },
      y: 30, opacity: 0, duration: 0.6
    });
    gsap.from('.exp-title', {
      scrollTrigger: { trigger: '.experience-section', start: 'top 90%', once: true },
      y: 50, opacity: 0, duration: 0.8, delay: 0.2, clearProps: 'transform'
    });
    gsap.from('.timeline-item', {
      scrollTrigger: { trigger: '.timeline', start: 'top 90%', once: true },
      x: -60, opacity: 0, duration: 0.8, stagger: 0.3, ease: 'power3.out'
    });
    gsap.from('.edu-card', {
      scrollTrigger: { trigger: '.education-grid', start: 'top 90%', once: true },
      y: 40, opacity: 0, duration: 0.6, stagger: 0.2
    });
  }
}
