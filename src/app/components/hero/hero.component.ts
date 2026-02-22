import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('heroCanvas') heroCanvas!: ElementRef<HTMLCanvasElement>;

  private particles: Array<{x: number; y: number; vx: number; vy: number; size: number; opacity: number}> = [];
  private animationId = 0;

  ngAfterViewInit() {
    this.initParticles();
    this.animateHero();
  }

  private initParticles() {
    const canvas = this.heroCanvas.nativeElement;
    const ctx = canvas.getContext('2d')!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 80; i++) {
      this.particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      this.particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108, 99, 255, ${p.opacity})`;
        ctx.fill();

        // Draw connections
        this.particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      this.animationId = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  private animateHero() {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from('.hero-badge', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.hero-title-line', { y: 80, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
      .from('.hero-description', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.hero-cta-group', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.hero-stats', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.hero-scroll', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .from('.floating-shape', { scale: 0, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'elastic.out(1, 0.5)' }, '-=1');

    // Floating shapes animation
    gsap.to('.shape-1', { y: -20, x: 10, rotation: 360, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.shape-2', { y: 20, x: -15, rotation: -360, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.shape-3', { y: -15, x: -10, rotation: 180, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
}
