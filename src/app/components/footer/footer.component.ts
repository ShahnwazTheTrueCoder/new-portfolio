import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  footerLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  socialLinks = [
    { icon: 'fab fa-github', label: 'GitHub', link: 'https://github.com/ShahnwazTheTrueCoder' },
    { icon: 'fab fa-linkedin-in', label: 'LinkedIn', link: 'https://www.linkedin.com/in/shahnwazahmad' },
  ];

  scrollTo(event: Event, href: string) {
    event.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
