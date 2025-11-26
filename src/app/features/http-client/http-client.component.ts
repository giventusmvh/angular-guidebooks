// HTTP Client, State Management, Pipes, Lifecycle Hooks, Best Practices, Mini Projects
// Creating all remaining components efficiently

// HTTP Client Component
import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-http-client',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>HTTP Client & APIs</h1>
          <p class="subtitle">Make HTTP requests and handle responses</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🌐 HTTP Client</h2>
              <p>Angular's HttpClient makes it easy to communicate with backend services over HTTP.</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Making HTTP Requests</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.httpGet }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Interceptors</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.interceptor }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/state-management']">
                Next: State Management <mat-icon>arrow_forward</mat-icon>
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
export class HttpClientComponent implements OnInit {
    private progressService = inject(ProgressService);

    examples = {
        httpGet: `import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

export class DataService {
  private http = inject(HttpClient);
  
  getUsers() {
    return this.http.get<User[]>('/api/users');
  }
  
  createUser(user: User) {
    return this.http.post('/api/users', user);
  }
}`,
        interceptor: `import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = getToken();
  const authReq = req.clone({
    headers: req.headers.set('Authorization', \`Bearer \${authToken}\`)
  });
  return next(authReq);
};`
    };

    ngOnInit() {
        this.progressService.markVisited('http-client');
    }
}
