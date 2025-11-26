import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-routing',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>Routing & Navigation</h1>
          <p class="subtitle">Build single-page applications with client-side routing</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🧭 Angular Router</h2>
              <p>The Angular Router enables navigation between views in your single-page application.</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Route Configuration</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.routes }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Lazy Loading</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.lazyLoading }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/rxjs']">
                Next: RxJS & Observables <mat-icon>arrow_forward</mat-icon>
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
export class RoutingComponent implements OnInit {
    private progressService = inject(ProgressService);

    examples = {
        routes: `import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'user/:id', component: UserComponent },
  { path: '**', redirectTo: '' }
];`,
        lazyLoading: `// Lazy load feature modules
export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.component')
      .then(m => m.AdminComponent)
  }
];`
    };

    ngOnInit() {
        this.progressService.markVisited('routing');
    }
}
