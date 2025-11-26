import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-rxjs',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>RxJS & Observables</h1>
          <p class="subtitle">Reactive programming with asynchronous data streams</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🌊 Reactive Programming</h2>
              <p>RxJS is a library for reactive programming using Observables, making it easier to compose asynchronous code.</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Creating Observables</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.observable }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Common Operators</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.operators }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/forms']">
                Next: Forms <mat-icon>arrow_forward</mat-icon>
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
export class RxjsComponent implements OnInit {
    private progressService = inject(ProgressService);

    examples = {
        observable: `import { Observable } from 'rxjs';

const observable = new Observable(subscriber => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.complete();
});

observable.subscribe({
  next: value => console.log(value),
  complete: () => console.log('Done!')
});`,
        operators: `import { of, map, filter, debounceTime } from 'rxjs';

// Transform data
of(1, 2, 3, 4, 5).pipe(
  filter(n => n % 2 === 0),
  map(n => n * 2)
).subscribe(console.log); // 4, 8

// Debounce user input
searchInput$.pipe(
  debounceTime(300),
  map(term => term.toLowerCase())
).subscribe(search);`
    };

    ngOnInit() {
        this.progressService.markVisited('rxjs');
    }
}
