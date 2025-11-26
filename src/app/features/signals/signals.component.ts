import { Component, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';

/**
 * Signals Component
 * 
 * This page teaches Angular Signals - the modern reactive state management solution.
 * 
 * TEACHING FOCUS:
 * - What are signals?
 * - signal(), computed(), effect()
 * - Signals vs RxJS Observables
 * - When to use signals
 * - Best practices
 */
@Component({
  selector: 'app-signals',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule,
    MatExpansionModule,
    RouterLink
  ],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignalsComponent {
  // ========================================
  // Example 1: Basic Signal
  // ========================================
  count = signal(0);

  // ========================================
  // Example 2: Computed Signal
  // ========================================
  firstName = signal('John');
  lastName = signal('Doe');
  fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  // ========================================
  // Example 3: Shopping Cart
  // ========================================
  cartItems = signal<CartItem[]>([
    { id: 1, name: 'Angular Book', price: 29.99, quantity: 1 },
    { id: 2, name: 'TypeScript Course', price: 49.99, quantity: 1 }
  ]);

  cartTotal = computed(() => {
    return this.cartItems().reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  });

  cartItemCount = computed(() => {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  });

  // ========================================
  // Example 4: Effect (Side Effects)
  // ========================================
  theme = signal<'light' | 'dark'>('light');

  constructor() {
    // Effect runs whenever theme changes
    effect(() => {
      const currentTheme = this.theme();
      console.log(`Theme changed to: ${currentTheme}`);
      // In a real app, you'd update the DOM or localStorage here
    });
  }

  // ========================================
  // Code Examples
  // ========================================
  readonly codeExamples = {
    basicSignal: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`
    <button (click)="increment()">
      Count: {{ count() }}
    </button>
  \`
})
export class CounterComponent {
  // Create a signal with initial value
  count = signal(0);
  
  increment() {
    // Update using .set()
    this.count.set(this.count() + 1);
    
    // Or use .update()
    this.count.update(value => value + 1);
  }
}`,

    computed: `import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-user',
  template: \`
    <p>Full Name: {{ fullName() }}</p>
  \`
})
export class UserComponent {
  firstName = signal('John');
  lastName = signal('Doe');
  
  // Computed signal automatically updates
  fullName = computed(() => {
    return \`\${this.firstName()} \${this.lastName()}\`;
  });
  
  // Computed signals are read-only
  // fullName.set('...') // ERROR!
}`,

    effect: `import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-logger',
  template: \`<button (click)="increment()">Count: {{ count() }}</button>\`
})
export class LoggerComponent {
  count = signal(0);
  
  constructor() {
    // Effect runs when dependencies change
    effect(() => {
      console.log(\`Count is now: \${this.count()}\`);
      
      // Side effects: localStorage, API calls, etc.
      localStorage.setItem('count', this.count().toString());
    });
  }
  
  increment() {
    this.count.update(v => v + 1);
  }
}`,

    vsObservables: `// ❌ RxJS Observable (more complex)
import { BehaviorSubject } from 'rxjs';

export class CounterService {
  private countSubject = new BehaviorSubject(0);
  count$ = this.countSubject.asObservable();
  
  increment() {
    this.countSubject.next(this.countSubject.value + 1);
  }
}

// ✅ Signal (simpler, better performance)
import { signal } from '@angular/core';

export class CounterService {
  count = signal(0);
  
  increment() {
    this.count.update(v => v + 1);
  }
}`
  };

  // ========================================
  // Key Concepts
  // ========================================
  readonly keyConcepts = [
    {
      title: 'What are Signals?',
      icon: 'bolt',
      description: 'Signals are a reactive primitive that notify Angular when their value changes, triggering automatic UI updates.',
      benefits: [
        'Fine-grained reactivity',
        'Better performance than Zone.js',
        'Simpler than RxJS for state',
        'Type-safe',
        'No subscriptions to manage'
      ]
    },
    {
      title: 'signal() - Writable State',
      icon: 'edit',
      description: 'Create reactive state that can be read and written.',
      methods: [
        '.set(value) - Replace the value',
        '.update(fn) - Update based on current value',
        '() - Read the current value',
        '.asReadonly() - Create read-only version'
      ]
    },
    {
      title: 'computed() - Derived State',
      icon: 'functions',
      description: 'Create read-only signals that automatically recompute when dependencies change.',
      features: [
        'Automatically tracks dependencies',
        'Memoized (cached) values',
        'Only recomputes when needed',
        'Read-only (cannot be set)',
        'Can depend on other computed signals'
      ]
    },
    {
      title: 'effect() - Side Effects',
      icon: 'sync',
      description: 'Run code when signal values change. Perfect for logging, API calls, or DOM updates.',
      useCases: [
        'Logging and debugging',
        'Syncing with localStorage',
        'Making API calls',
        'Updating external libraries',
        'Analytics tracking'
      ]
    }
  ];

  // ========================================
  // Interactive Methods
  // ========================================

  incrementCount(): void {
    this.count.update(v => v + 1);
  }

  decrementCount(): void {
    this.count.update(v => v - 1);
  }

  resetCount(): void {
    this.count.set(0);
  }

  updateFirstName(name: string): void {
    this.firstName.set(name);
  }

  updateLastName(name: string): void {
    this.lastName.set(name);
  }

  incrementItemQuantity(itemId: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decrementItemQuantity(itemId: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  removeItem(itemId: number): void {
    this.cartItems.update(items => items.filter(item => item.id !== itemId));
  }

  toggleTheme(): void {
    this.theme.update(current => current === 'light' ? 'dark' : 'light');
  }
}

// ========================================
// Interfaces
// ========================================
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
