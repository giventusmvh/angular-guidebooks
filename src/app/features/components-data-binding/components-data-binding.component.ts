import { Component, ChangeDetectionStrategy, signal, input, output, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';

/**
 * Components & Data Binding Component
 * 
 * TEACHING FOCUS:
 * - Component structure
 * - Property binding []
 * - Event binding ()
 * - Two-way binding [(ngModel)]
 * - input() and output() functions
 * - Component communication
 */
@Component({
  selector: 'app-components-data-binding',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSlideToggleModule,
    MatExpansionModule,
    RouterLink
  ],
  templateUrl: './components-data-binding.component.html',
  styleUrl: './components-data-binding.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ComponentsDataBindingComponent {
  // ========================================
  // Interactive Examples
  // ========================================

  // Interpolation example
  title = signal('Angular Components');
  message = signal('Data binding makes components dynamic!');

  // Property binding example
  isDisabled = signal(false);
  imageUrl = signal('https://angular.dev/assets/icons/logo.svg');
  buttonColor = signal<'primary' | 'accent' | 'warn'>('primary');

  // Event binding example
  clickCount = signal(0);
  lastEvent = signal('');

  // Two-way binding example
  username = signal('');
  email = signal('');

  // Class and style binding
  isActive = signal(true);
  fontSize = signal(16);
  textColor = signal('#667eea');

  // ========================================
  // Code Examples
  // ========================================
  readonly codeExamples = {
    interpolation: `<!-- Interpolation: {{ }} -->
<h1>{{ title }}</h1>
<p>{{ message }}</p>
<p>2 + 2 = {{ 2 + 2 }}</p>
<p>{{ getUserName() }}</p>`,

    propertyBinding: `<!-- Property Binding: [property]="value" -->
<img [src]="imageUrl" [alt]="title">
<button [disabled]="isDisabled">Click Me</button>
<div [class.active]="isActive"></div>
<p [style.color]="textColor">Colored text</p>`,

    eventBinding: `<!-- Event Binding: (event)="handler()" -->
<button (click)="handleClick()">Click Me</button>
<input (input)="onInput($event)" (blur)="onBlur()">
<div (mouseenter)="onHover()" (mouseleave)="onLeave()">
  Hover over me
</div>`,

    twoWayBinding: `<!-- Two-way Binding: [(ngModel)]="property" -->
<input [(ngModel)]="username">
<p>Hello, {{ username }}!</p>

<!-- Or use signals with model() -->
<input [value]="email()" (input)="email.set($event.target.value)">`,

    inputOutput: `// Parent Component
import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  template: \`
    <app-child 
      [message]="parentMessage"
      (notify)="onChildNotify($event)">
    </app-child>
  \`
})
export class ParentComponent {
  parentMessage = 'Hello from parent!';
  
  onChildNotify(data: string) {
    console.log('Child says:', data);
  }
}

// Child Component
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-child',
  template: \`
    <p>{{ message() }}</p>
    <button (click)="sendMessage()">Notify Parent</button>
  \`
})
export class ChildComponent {
  // Input signal
  message = input<string>('');
  
  // Output event emitter
  notify = output<string>();
  
  sendMessage() {
    this.notify.emit('Hello from child!');
  }
}`
  };

  // ========================================
  // Event Handlers
  // ========================================

  handleClick(): void {
    this.clickCount.update(v => v + 1);
    this.lastEvent.set('Button clicked!');
  }

  handleInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.lastEvent.set(`Input: ${value}`);
  }

  handleMouseEnter(): void {
    this.lastEvent.set('Mouse entered');
  }

  handleMouseLeave(): void {
    this.lastEvent.set('Mouse left');
  }

  toggleDisabled(): void {
    this.isDisabled.update(v => !v);
  }

  toggleActive(): void {
    this.isActive.update(v => !v);
  }

  increaseFontSize(): void {
    this.fontSize.update(v => Math.min(v + 2, 32));
  }

  decreaseFontSize(): void {
    this.fontSize.update(v => Math.max(v - 2, 12));
  }
}
