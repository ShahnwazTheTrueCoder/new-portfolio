import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements AfterViewInit {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  isSubmitted = false;
  submitError = false;

  // Replace these with your EmailJS credentials from https://emailjs.com
  private readonly EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
  private readonly EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
  private readonly EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

  contactInfo = [
    { icon: 'fas fa-envelope', label: 'Email', value: 'shahnwaz.ahmad.151564@gmail.com', link: 'mailto:shahnwaz.ahmad.151564@gmail.com' },
    { icon: 'fas fa-map-marker-alt', label: 'Location', value: 'Bengaluru, Karnataka, India', link: '' },
  ];

  socialLinks = [
    { icon: 'fab fa-github', label: 'GitHub', color: '#6e5494', link: 'https://github.com/ShahnwazTheTrueCoder' },
    { icon: 'fab fa-linkedin-in', label: 'LinkedIn', color: '#0077b5', link: 'https://www.linkedin.com/in/shahnwazahmad' },
  ];

  ngAfterViewInit() {
    gsap.from('.contact-label', {
      scrollTrigger: { trigger: '.contact-section', start: 'top 90%', once: true },
      y: 30, opacity: 0, duration: 0.6
    });
    gsap.from('.contact-title', {
      scrollTrigger: { trigger: '.contact-section', start: 'top 90%', once: true },
      y: 50, opacity: 0, duration: 0.8, delay: 0.2, clearProps: 'transform'
    });
    gsap.from('.contact-info-card', {
      scrollTrigger: { trigger: '.contact-grid', start: 'top 90%', once: true },
      x: -40, opacity: 0, duration: 0.8, ease: 'power3.out'
    });
    gsap.from('.contact-form-card', {
      scrollTrigger: { trigger: '.contact-grid', start: 'top 90%', once: true },
      x: 40, opacity: 0, duration: 0.8, ease: 'power3.out'
    });
  }

  onSubmit() {
    this.isSubmitting = true;
    this.submitError = false;

    const templateParams = {
      from_name: this.formData.name,
      from_email: this.formData.email,
      subject: this.formData.subject,
      message: this.formData.message,
    };

    emailjs.send(this.EMAILJS_SERVICE_ID, this.EMAILJS_TEMPLATE_ID, templateParams, this.EMAILJS_PUBLIC_KEY)
      .then(() => {
        this.isSubmitting = false;
        this.isSubmitted = true;
        this.formData = { name: '', email: '', subject: '', message: '' };
        setTimeout(() => { this.isSubmitted = false; }, 5000);
      })
      .catch(() => {
        this.isSubmitting = false;
        this.submitError = true;
        setTimeout(() => { this.submitError = false; }, 5000);
      });
  }
}
