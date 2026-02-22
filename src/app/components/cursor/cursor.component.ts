import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-cursor',
  imports: [],
  templateUrl: './cursor.component.html',
  styleUrl: './cursor.component.scss'
})
export class CursorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cursorDot') cursorDot!: ElementRef;
  @ViewChild('cursorOutline') cursorOutline!: ElementRef;

  private mouseMoveHandler = (e: MouseEvent) => this.onMouseMove(e);
  private mouseDownHandler = () => this.onMouseDown();
  private mouseUpHandler = () => this.onMouseUp();

  ngAfterViewInit() {
    document.addEventListener('mousemove', this.mouseMoveHandler);
    document.addEventListener('mousedown', this.mouseDownHandler);
    document.addEventListener('mouseup', this.mouseUpHandler);

    // Add hover effect for interactive elements
    setTimeout(() => {
      document.querySelectorAll('a, button, .interactive').forEach(el => {
        el.addEventListener('mouseenter', () => {
          gsap.to(this.cursorOutline.nativeElement, { scale: 2, duration: 0.3, ease: 'power2.out' });
          gsap.to(this.cursorDot.nativeElement, { scale: 0, duration: 0.3, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
          gsap.to(this.cursorOutline.nativeElement, { scale: 1, duration: 0.3, ease: 'power2.out' });
          gsap.to(this.cursorDot.nativeElement, { scale: 1, duration: 0.3, ease: 'power2.out' });
        });
      });
    }, 500);
  }

  ngOnDestroy() {
    document.removeEventListener('mousemove', this.mouseMoveHandler);
    document.removeEventListener('mousedown', this.mouseDownHandler);
    document.removeEventListener('mouseup', this.mouseUpHandler);
  }

  onMouseMove(e: MouseEvent) {
    gsap.to(this.cursorDot.nativeElement, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: 'power2.out'
    });
    gsap.to(this.cursorOutline.nativeElement, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.5,
      ease: 'power2.out'
    });
  }

  onMouseDown() {
    gsap.to(this.cursorOutline.nativeElement, { scale: 0.8, duration: 0.2 });
  }

  onMouseUp() {
    gsap.to(this.cursorOutline.nativeElement, { scale: 1, duration: 0.2 });
  }
}
