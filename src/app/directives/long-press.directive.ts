import { Directive, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, inject } from '@angular/core';

/*
  longPress cuando el usuario mantiene presionado el elemento.
  Se cancela si el dedo se mueve (scroll) o se suelta antes de tiempo.
  Uso: <div appLongPress (longPress)="hacerAlgo()">
 */
@Directive({
  selector: '[appLongPress]',
  standalone: true,
})
export class LongPressDirective implements OnDestroy {
  @Input() pressDuration = 500;
  @Output() longPress = new EventEmitter<void>();

  private timer: ReturnType<typeof setTimeout> | null = null;
  private fired = false;
  private startX = 0;
  private startY = 0;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // Si hubo long-press, ignora el "click" que llega al soltar.
    el.addEventListener(
      'click',
      (e) => {
        if (this.fired) {
          e.stopImmediatePropagation();
          e.preventDefault();
          this.fired = false;
        }
      },
      true,
    );
  }

  @HostListener('pointerdown', ['$event'])
  onDown(e: PointerEvent): void {
    this.fired = false;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.clear();
    this.timer = setTimeout(() => {
      this.fired = true;
      this.longPress.emit();
    }, this.pressDuration);
  }

  @HostListener('pointermove', ['$event'])
  onMove(e: PointerEvent): void {
    if (this.timer && Math.hypot(e.clientX - this.startX, e.clientY - this.startY) > 10) {
      this.clear();
    }
  }

  @HostListener('pointerup')
  @HostListener('pointercancel')
  @HostListener('pointerleave')
  onEnd(): void {
    this.clear();
  }

  @HostListener('contextmenu', ['$event'])
  onContextMenu(e: Event): void {
    e.preventDefault(); // evita el menú nativo del navegador
  }

  ngOnDestroy(): void {
    this.clear();
  }

  private clear(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
