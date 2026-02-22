import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements AfterViewInit {
  activeFilter = 'all';

  filters = [
    { label: 'All', value: 'all' },
    { label: 'Frontend', value: 'frontend' },
    { label: 'Full-Stack', value: 'fullstack' },
  ];

  projects = [
    {
      title: 'ShopZone - E-Commerce Platform',
      description: 'A full-featured online shopping platform with product catalog, cart management, Razorpay payment integration, order tracking, and an admin dashboard for inventory management.',
      tags: ['Angular', 'Node.js', 'MongoDB', 'Razorpay', 'Express'],
      category: 'fullstack',
      icon: 'fas fa-shopping-cart',
      gradient: 'linear-gradient(135deg, #6c63ff, #00d4ff)',
      featured: true,
      github: 'https://github.com/ShahnwazTheTrueCoder/shopzone',
      demo: 'https://shopzone-demo.web.app',
    },
    {
      title: 'ChatSphere - Real-Time Messenger',
      description: 'A WhatsApp-style messaging application with real-time chat, group conversations, media sharing, read receipts, and end-to-end encryption using Socket.io.',
      tags: ['Angular', 'Socket.io', 'Node.js', 'PostgreSQL', 'JWT'],
      category: 'fullstack',
      icon: 'fas fa-comments',
      gradient: 'linear-gradient(135deg, #ff6b9d, #ff8c42)',
      featured: true,
      github: 'https://github.com/ShahnwazTheTrueCoder/chatsphere',
      demo: 'https://chatsphere-demo.web.app',
    },
    {
      title: 'DevBoard - Analytics Dashboard',
      description: 'An interactive analytics dashboard for developers to track GitHub contributions, coding streaks, language usage stats, and project health metrics with beautiful charts.',
      tags: ['Angular', 'D3.js', 'GitHub API', 'SCSS', 'RxJS'],
      category: 'frontend',
      icon: 'fas fa-chart-line',
      gradient: 'linear-gradient(135deg, #00ff88, #00d4ff)',
      featured: false,
      github: 'https://github.com/ShahnwazTheTrueCoder/devboard',
      demo: 'https://devboard-demo.web.app',
    },
    {
      title: 'TaskFlow - Project Manager',
      description: 'A Trello-inspired project management tool with drag-and-drop Kanban boards, sprint planning, team collaboration, real-time notifications, and progress reporting.',
      tags: ['Angular', 'TypeScript', 'Firebase', 'Angular Material'],
      category: 'frontend',
      icon: 'fas fa-tasks',
      gradient: 'linear-gradient(135deg, #a855f7, #6c63ff)',
      featured: true,
      github: 'https://github.com/ShahnwazTheTrueCoder/taskflow',
      demo: 'https://taskflow-demo.web.app',
    },
    {
      title: 'WeatherLens - Weather App',
      description: 'A beautiful weather application with 7-day forecasts, interactive maps, location-based alerts, air quality index, and dynamic backgrounds that change with weather conditions.',
      tags: ['Angular', 'OpenWeather API', 'Geolocation', 'Charts'],
      category: 'frontend',
      icon: 'fas fa-cloud-sun',
      gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
      featured: false,
      github: 'https://github.com/ShahnwazTheTrueCoder/weatherlens',
      demo: 'https://weatherlens-demo.web.app',
    },
  ];

  get filteredProjects() {
    if (this.activeFilter === 'all') return this.projects;
    return this.projects.filter(p => p.category === this.activeFilter);
  }

  setFilter(value: string) {
    this.activeFilter = value;
    setTimeout(() => {
      gsap.from('.project-card', {
        y: 40, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out'
      });
    }, 50);
  }

  ngAfterViewInit() {
    gsap.from('.projects-label', {
      scrollTrigger: { trigger: '.projects-section', start: 'top 90%', once: true },
      y: 30, opacity: 0, duration: 0.6
    });
    gsap.from('.projects-title', {
      scrollTrigger: { trigger: '.projects-section', start: 'top 90%', once: true },
      y: 50, opacity: 0, duration: 0.8, delay: 0.2, clearProps: 'transform'
    });
    gsap.from('.filter-btn', {
      scrollTrigger: { trigger: '.project-filters', start: 'top 90%', once: true },
      y: 20, opacity: 0, duration: 0.4, stagger: 0.1
    });
    gsap.from('.project-card', {
      scrollTrigger: { trigger: '.projects-grid', start: 'top 90%', once: true },
      y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out'
    });
  }
}
