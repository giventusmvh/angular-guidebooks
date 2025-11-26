import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-best-practices',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>Angular Best Practices</h1>
          <p class="subtitle">Write clean, maintainable, performant code</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>✅ Best Practices</h2>
              <p>Follow these guidelines to write production-quality Angular code.</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="practices-grid">
          @for (practice of practices; track practice.title) {
            <mat-card class="practice-card">
              <mat-icon class="practice-icon">{{ practice.icon }}</mat-icon>
              <h3>{{ practice.title }}</h3>
              <p>{{ practice.description }}</p>
            </mat-card>
          }
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/mini-projects']">
                Next: Mini Projects <mat-icon>arrow_forward</mat-icon>
              </button>
            </mat-card-content>
          </mat-card>
        </section>
      </div>
    </div>
  `,
    styles: [`
    @import '../basics/basics.component.scss';
    .practices-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin: 2rem 0; }
    .practice-card { text-align: center; padding: 2rem; }
    .practice-icon { font-size: 48px; width: 48px; height: 48px; color: #667eea; margin-bottom: 1rem; }
  `],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BestPracticesComponent implements OnInit {
    private progressService = inject(ProgressService);

    practices = [
        { icon: 'widgets', title: 'Use Standalone Components', description: 'Prefer standalone components over NgModules for better tree-shaking' },
        { icon: 'bolt', title: 'Use Signals', description: 'Use signals for reactive state management instead of RxJS when appropriate' },
        { icon: 'speed', title: 'OnPush Change Detection', description: 'Always use OnPush change detection for better performance' },
        { icon: 'code', title: 'TypeScript Strict Mode', description: 'Enable strict mode for better type safety' },
        { icon: 'folder', title: 'Organize by Feature', description: 'Use feature-based folder structure (core/shared/features)' },
        { icon: 'security', title: 'Avoid Any Type', description: 'Use specific types or unknown instead of any' }
    ];

    ngOnInit() {
        this.progressService.markVisited('best-practices');
    }
}
