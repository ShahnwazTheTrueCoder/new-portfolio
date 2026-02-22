import { Component, Output, EventEmitter, OnInit, ElementRef, ViewChild, AfterViewInit, NgZone } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-loader',
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent implements OnInit, AfterViewInit {
  @Output() loadingComplete = new EventEmitter<void>();
  @ViewChild('loaderWrapper') loaderWrapper!: ElementRef;
  @ViewChild('counter') counter!: ElementRef;
  @ViewChild('loaderLine') loaderLine!: ElementRef;

  count = 0;

  constructor(private ngZone: NgZone) {}

  ngOnInit() {}

  ngAfterViewInit() {
    this.animateLoader();
  }

  animateLoader() {
    const tl = gsap.timeline();

    // Animate counter from 0 to 100
    tl.to({ val: 0 }, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: function() {
        const target = this['targets']()[0] as { val: number };
        const el = document.querySelector('.loader-count');
        if (el) el.textContent = Math.floor(target.val).toString();
      }
    });

    // Animate the line width
    tl.to(this.loaderLine.nativeElement, {
      width: '100%',
      duration: 2.5,
      ease: 'power2.inOut'
    }, 0);

    // Animate out
    tl.to('.loader-text', {
      y: -60,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.in'
    });

    tl.to(this.loaderWrapper.nativeElement, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut',
      onComplete: () => {
        this.ngZone.run(() => {
          this.loadingComplete.emit();
        });
      }
    }, '-=0.2');
  }
}
