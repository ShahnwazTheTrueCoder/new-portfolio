import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements AfterViewInit {
  skillCategories = [
    {
      title: 'Frontend',
      icon: 'fas fa-laptop-code',
      color: '#6c63ff',
      skills: [
        { name: 'Angular', level: 90, icon: 'fab fa-angular' },
        { name: 'TypeScript', level: 85, icon: 'fas fa-code' },
        { name: 'JavaScript', level: 88, icon: 'fab fa-js' },
        { name: 'RxJS', level: 85, icon: 'fas fa-sync-alt' },
        { name: 'NgRx', level: 80, icon: 'fas fa-archive' },
        { name: 'HTML/CSS', level: 92, icon: 'fab fa-html5' },
        { name: 'Angular Material', level: 85, icon: 'fab fa-angular' },
        { name: 'Bootstrap', level: 82, icon: 'fab fa-bootstrap' },
        { name: 'Syncfusion', level: 78, icon: 'fas fa-th' },
        { name: 'Formly', level: 80, icon: 'fas fa-wpforms' },
      ]
    },
    {
      title: 'Backend',
      icon: 'fas fa-server',
      color: '#00d4ff',
      skills: [
        { name: 'Node.js', level: 82, icon: 'fab fa-node-js' },
        { name: 'NestJS', level: 80, icon: 'fas fa-feather-alt' },
        { name: 'Express.js', level: 80, icon: 'fas fa-bolt' },
        { name: 'PostgreSQL', level: 75, icon: 'fas fa-database' },
        { name: 'DynamoDB', level: 70, icon: 'fas fa-database' },
      ]
    },
    {
      title: 'Testing',
      icon: 'fas fa-vial',
      color: '#ff6b9d',
      skills: [
        { name: 'Jest', level: 80, icon: 'fas fa-check-circle' },
        { name: 'Jasmine', level: 82, icon: 'fas fa-flask' },
        { name: 'Karma', level: 80, icon: 'fas fa-cogs' },
        { name: 'Cypress', level: 75, icon: 'fas fa-desktop' },
        { name: 'Playwright', level: 70, icon: 'fas fa-theater-masks' },
      ]
    },
    {
      title: 'Tools & Architecture',
      icon: 'fas fa-tools',
      color: '#00ff88',
      skills: [
        { name: 'Git', level: 85, icon: 'fab fa-git-alt' },
        { name: 'Postman', level: 82, icon: 'fas fa-paper-plane' },
        { name: 'Azure DevOps', level: 78, icon: 'fab fa-microsoft' },
        { name: 'Micro-Frontend', level: 80, icon: 'fas fa-cubes' },
        { name: 'Single-SPA', level: 78, icon: 'fas fa-layer-group' },
        { name: 'Docker', level: 72, icon: 'fab fa-docker' },
        { name: 'CI/CD Pipelines', level: 75, icon: 'fas fa-sync-alt' },
        { name: 'Nginx', level: 70, icon: 'fas fa-server' },
        { name: 'Linux', level: 72, icon: 'fab fa-linux' },
      ]
    }
  ];

  techStack = [
    'Angular', 'TypeScript', 'JavaScript', 'RxJS', 'NgRx',
    'HTML', 'CSS', 'Angular Material', 'Bootstrap', 'Syncfusion', 'Formly',
    'Micro-Frontend', 'Single-SPA',
    'Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'DynamoDB',
    'Jest', 'Jasmine', 'Karma', 'Cypress', 'Playwright',
    'Git', 'Postman', 'Azure DevOps', 'REST API',
    'Docker', 'CI/CD Pipelines', 'Nginx', 'Linux'
  ];

  private categoryColorMap: Record<string, string> = {
    '#6c63ff': '108,99,255',
    '#00d4ff': '0,212,255',
    '#ff6b9d': '255,107,157',
    '#00ff88': '0,255,136',
  };

  getCategoryBgColor(color: string): string {
    const rgb = this.categoryColorMap[color] || '108,99,255';
    return `rgba(${rgb},0.1)`;
  }

  ngAfterViewInit() {
    gsap.from('.skills-label', {
      scrollTrigger: { trigger: '.skills-section', start: 'top 90%', once: true },
      y: 30, opacity: 0, duration: 0.6
    });
    gsap.from('.skills-title', {
      scrollTrigger: { trigger: '.skills-section', start: 'top 90%', once: true },
      y: 50, opacity: 0, duration: 0.8, delay: 0.2, clearProps: 'transform'
    });
    gsap.from('.skill-category', {
      scrollTrigger: { trigger: '.skills-grid', start: 'top 90%', once: true },
      y: 60, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out'
    });
    gsap.from('.tech-pill', {
      scrollTrigger: { trigger: '.tech-marquee', start: 'top 95%', once: true },
      scale: 0, opacity: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(2)'
    });
  }
}
