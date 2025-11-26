import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';

/**
 * Angular Basics Component
 * 
 * This page teaches fundamental Angular concepts with interactive examples.
 * 
 * TEACHING FOCUS:
 * - What is Angular?
 * - Architecture overview
 * - Standalone components
 * - TypeScript basics
 * - Component structure
 */
@Component({
  selector: 'app-basics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    RouterLink
  ],
  templateUrl: './basics.component.html',
  styleUrl: './basics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BasicsComponent {
  /**
   * Interactive example: Counter using signals
   * This demonstrates reactive state management
   */
  counter = signal(0);

  /**
   * Interactive example: Message display
   */
  message = signal('Hello, Angular!');

  /**
   * Interactive example: Show/hide toggle
   */
  isVisible = signal(true);

  /**
   * Code examples for display
   */
  readonly codeExamples = {
    component: `import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: true,
  template: \`
    <h1>{{ title }}</h1>
    <p>{{ message }}</p>
  \`
})
export class HelloComponent {
  title = 'Welcome to Angular!';
  message = 'This is a standalone component';
}`,

    signals: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: \`
    <button (click)="increment()">Count: {{ count() }}</button>
  \`
})
export class CounterComponent {
  count = signal(0);
  
  increment() {
    this.count.update(value => value + 1);
  }
}`,

    typescript: `// TypeScript provides type safety
interface User {
  name: string;
  age: number;
  email?: string;  // Optional property
}

const user: User = {
  name: 'John Doe',
  age: 30
};

// Type inference
const numbers = [1, 2, 3];  // TypeScript knows this is number[]

// Arrow functions
const double = (x: number): number => x * 2;`
  };

  /**
   * Key concepts to display
   */
  readonly keyConcepts = [
    {
      title: 'What is Angular?',
      icon: 'info',
      description: 'Angular is a TypeScript-based web application framework developed by Google. It provides a complete solution for building modern, scalable web applications.',
      points: [
        'Component-based architecture',
        'TypeScript for type safety',
        'Built-in routing and forms',
        'Powerful CLI tools',
        'Large ecosystem and community'
      ]
    },
    {
      title: 'Architecture',
      icon: 'architecture',
      description: 'Angular applications are built using components, services, and modules (or standalone components in modern Angular).',
      points: [
        'Components: UI building blocks',
        'Services: Business logic and data',
        'Dependency Injection: Share services',
        'Templates: HTML with Angular syntax',
        'Directives: Extend HTML behavior'
      ]
    },
    {
      title: 'Standalone Components',
      icon: 'widgets',
      description: 'Modern Angular (14+) uses standalone components, eliminating the need for NgModules.',
      points: [
        'No NgModule required',
        'Import dependencies directly',
        'Better tree-shaking',
        'Simpler mental model',
        'Easier to test and reuse'
      ]
    },
    {
      title: 'TypeScript Benefits',
      icon: 'code',
      description: 'TypeScript adds static typing to JavaScript, catching errors at compile time.',
      points: [
        'Type safety prevents bugs',
        'Better IDE autocomplete',
        'Self-documenting code',
        'Refactoring confidence',
        'Modern JavaScript features'
      ]
    }
  ];

  /**
   * Exercises for practice
   */
  readonly exercises = [
    {
      title: 'Exercise 1: Create Your First Component',
      difficulty: 'Beginner',
      description: 'Create a component that displays your name and a greeting message.',
      hints: [
        'Use @Component decorator',
        'Add standalone: true',
        'Create a template with interpolation {{ }}',
        'Export the component class'
      ],
      solution: `import { Component } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: true,
  template: \`
    <div class="greeting">
      <h2>Hello, {{ name }}!</h2>
      <p>{{ message }}</p>
    </div>
  \`,
  styles: [\`
    .greeting {
      padding: 20px;
      background: #f0f0f0;
      border-radius: 8px;
    }
  \`]
})
export class GreetingComponent {
  name = 'Your Name';
  message = 'Welcome to Angular!';
}`
    },
    {
      title: 'Exercise 2: Use Signals for State',
      difficulty: 'Beginner',
      description: 'Create a toggle button that shows/hides a message using signals.',
      hints: [
        'Import signal from @angular/core',
        'Create a signal: isVisible = signal(true)',
        'Use @if directive in template',
        'Update signal with .set() or .update()'
      ],
      solution: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-toggle',
  standalone: true,
  template: \`
    <button (click)="toggle()">
      {{ isVisible() ? 'Hide' : 'Show' }} Message
    </button>
    
    @if (isVisible()) {
      <p>This message can be toggled!</p>
    }
  \`
})
export class ToggleComponent {
  isVisible = signal(true);
  
  toggle() {
    this.isVisible.update(value => !value);
  }
}`
    }
  ];

  // ========================================
  // Interactive Methods
  // ========================================

  incrementCounter(): void {
    this.counter.update(value => value + 1);
  }

  decrementCounter(): void {
    this.counter.update(value => value - 1);
  }

  resetCounter(): void {
    this.counter.set(0);
  }

  updateMessage(newMessage: string): void {
    this.message.set(newMessage);
  }

  toggleVisibility(): void {
    this.isVisible.update(value => !value);
  }
}
