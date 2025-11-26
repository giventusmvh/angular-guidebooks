import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';

/**
 * Directives Component
 * 
 * TEACHING FOCUS:
 * - Built-in directives
 * - Structural directives (@if, @for, @switch)
 * - Attribute directives (ngClass, ngStyle)
 * - Custom directives
 */
@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    RouterLink
  ],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DirectivesComponent {
  // @if example
  isLoggedIn = signal(false);

  // @for example
  items = signal(['Angular', 'TypeScript', 'RxJS', 'Signals']);

  // @switch example
  userRole = signal<'admin' | 'user' | 'guest'>('user');

  // Class binding example
  isActive = signal(true);
  isHighlighted = signal(false);

  readonly codeExamples = {
    ifDirective: `<!-- @if directive (replaces *ngIf) -->
@if (isLoggedIn()) {
  <p>Welcome back!</p>
} @else {
  <p>Please log in</p>
}

<!-- With else if -->
@if (score() >= 90) {
  <p>Grade: A</p>
} @else if (score() >= 80) {
  <p>Grade: B</p>
} @else {
  <p>Grade: C</p>
}`,

    forDirective: `<!-- @for directive (replaces *ngFor) -->
@for (item of items(); track item) {
  <li>{{ item }}</li>
}

<!-- With index and other variables -->
@for (user of users(); track user.id; let i = $index) {
  <p>{{ i + 1 }}. {{ user.name }}</p>
}`,

    switchDirective: `<!-- @switch directive (replaces *ngSwitch) -->
@switch (userRole()) {
  @case ('admin') {
    <p>Admin Dashboard</p>
  }
  @case ('user') {
    <p>User Dashboard</p>
  }
  @default {
    <p>Guest View</p>
  }
}`,

    classBinding: `<!-- Class binding -->
<div [class.active]="isActive()">Active state</div>
<div [class]="{'active': isActive(), 'highlighted': isHighlighted()}">
  Multiple classes
</div>`,

    customDirective: `// Custom Directive Example
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()'
  }
})
export class HighlightDirective {
  constructor(private el: ElementRef) {}
  
  onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }
  
  onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}`
  };

  toggleLogin(): void {
    this.isLoggedIn.update(v => !v);
  }

  addItem(): void {
    this.items.update(items => [...items, `Item ${items.length + 1}`]);
  }

  removeLastItem(): void {
    this.items.update(items => items.slice(0, -1));
  }

  changeRole(role: 'admin' | 'user' | 'guest'): void {
    this.userRole.set(role);
  }

  toggleActive(): void {
    this.isActive.update(v => !v);
  }

  toggleHighlight(): void {
    this.isHighlighted.update(v => !v);
  }
}
