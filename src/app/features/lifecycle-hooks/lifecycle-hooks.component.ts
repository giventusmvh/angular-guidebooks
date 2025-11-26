import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-lifecycle-hooks',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>Lifecycle Hooks</h1>
          <p class="subtitle">Component lifecycle events</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🔄 Component Lifecycle</h2>
              <p>Angular components have a lifecycle managed by Angular. Lifecycle hooks let you tap into key moments.</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Common Lifecycle Hooks</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.hooks }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/best-practices']">
                Next: Best Practices <mat-icon>arrow_forward</mat-icon>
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
export class LifecycleHooksComponent implements OnInit {
    private progressService = inject(ProgressService);

    examples = {
        hooks: `import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-example'
})
export class ExampleComponent implements OnInit, OnDestroy, AfterViewInit {
  
  // Called once after component is initialized
  ngOnInit() {
    console.log('Component initialized');
    // Fetch data, set up subscriptions
  }
  
  // Called after view is fully initialized
  ngAfterViewInit() {
    console.log('View initialized');
    // Access child components, DOM elements
  }
  
  // Called before component is destroyed
  ngOnDestroy() {
    console.log('Component destroyed');
    // Clean up subscriptions, timers
  }
}`
    };

    ngOnInit() {
        this.progressService.markVisited('lifecycle-hooks');
    }
}
