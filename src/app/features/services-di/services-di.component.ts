import { Component, ChangeDetectionStrategy, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-services-di',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatExpansionModule,
        RouterLink,
        HighlightDirective
    ],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div class="header-content">
          <h1>Services & Dependency Injection</h1>
          <p class="subtitle">Share data and logic across your application</p>
        </div>
      </header>

      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🔧 What are Services?</h2>
              <p>
                Services are singleton classes that provide specific functionality across your app.
                Dependency Injection (DI) is Angular's way of providing services to components.
              </p>
            </mat-card-content>
          </mat-card>
        </section>

        <section class="examples-section">
          <h2 class="section-title">Creating a Service</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ codeExamples.createService }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>

        <section class="examples-section">
          <h2 class="section-title">Using inject() Function</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ codeExamples.injectFunction }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>

        <section class="examples-section">
          <h2 class="section-title">Interactive Example: Counter Service</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <div class="demo-area">
                <h3>Shared Counter: {{ count() }}</h3>
                <div class="button-group">
                  <button mat-raised-button color="primary" (click)="increment()">
                    <mat-icon>add</mat-icon> Increment
                  </button>
                  <button mat-raised-button color="accent" (click)="decrement()">
                    <mat-icon>remove</mat-icon> Decrement
                  </button>
                </div>
                <p class="hint">This counter is shared across the entire app via a service!</p>
              </div>
            </mat-card-content>
          </mat-card>
        </section>

        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <p>Master more Angular concepts!</p>
              <button mat-raised-button color="primary" [routerLink]="['/routing']">
                Next: Routing & Navigation <mat-icon>arrow_forward</mat-icon>
              </button>
            </mat-card-content>
          </mat-card>
        </section>
      </div>
    </div>
  `,
    styles: [`@import '../basics/basics.component.scss';`],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesDiComponent implements OnInit {
    private progressService = inject(ProgressService);
    count = signal(0);

    readonly codeExamples = {
        createService: `import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'  // Singleton service
})
export class DataService {
  private data = signal<string[]>([]);
  
  getData() {
    return this.data.asReadonly();
  }
  
  addData(item: string) {
    this.data.update(items => [...items, item]);
  }
}`,

        injectFunction: `import { Component, inject } from '@angular/core';
import { DataService } from './data.service';

@Component({
  selector: 'app-my-component',
  template: \`
    <ul>
      @for (item of data(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  \`
})
export class MyComponent {
  // Modern way: inject() function
  private dataService = inject(DataService);
  data = this.dataService.getData();
  
  // Old way: constructor injection
  // constructor(private dataService: DataService) {}
}`
    };

    ngOnInit() {
        this.progressService.markVisited('services-di');
    }

    increment() {
        this.count.update(v => v + 1);
    }

    decrement() {
        this.count.update(v => v - 1);
    }
}
