import { Component, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements AfterViewInit {
  ngAfterViewInit() {
    gsap.from('.about-label', {
      scrollTrigger: { trigger: '.about-section', start: 'top 90%', once: true },
      y: 30, opacity: 0, duration: 0.6
    });
    gsap.from('.about-title', {
      scrollTrigger: { trigger: '.about-section', start: 'top 90%', once: true },
      y: 50, opacity: 0, duration: 0.8, delay: 0.2, clearProps: 'transform'
    });
    gsap.from('.about-image-wrapper', {
      scrollTrigger: { trigger: '.about-grid', start: 'top 90%', once: true },
      x: -60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    gsap.from('.about-text-block', {
      scrollTrigger: { trigger: '.about-grid', start: 'top 90%', once: true },
      x: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    gsap.from('.about-card', {
      scrollTrigger: { trigger: '.about-cards', start: 'top 90%', once: true },
      y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out'
    });
  }
}
