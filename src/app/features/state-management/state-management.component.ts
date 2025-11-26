import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-state-management',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>State Management</h1>
          <p class="subtitle">Manage application state with Signals and NgRx</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🗄️ State Management</h2>
              <p>Manage complex application state with Signals (simple) or NgRx (advanced).</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Signals-based State</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.signals }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">NgRx Store</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <pre><code appHighlight [language]="'typescript'">{{ examples.ngrx }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/pipes']">
                Next: Pipes <mat-icon>arrow_forward</mat-icon>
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
export class StateManagementComponent implements OnInit {
    private progressService = inject(ProgressService);

    examples = {
        signals: `import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  private todos = signal<Todo[]>([]);
  
  readonly allTodos = this.todos.asReadonly();
  readonly completedCount = computed(() => 
    this.todos().filter(t => t.completed).length
  );
  
  addTodo(title: string) {
    this.todos.update(todos => [...todos, { id: Date.now(), title, completed: false }]);
  }
}`,
        ngrx: `// Actions
export const loadUsers = createAction('[Users] Load');
export const loadUsersSuccess = createAction('[Users] Load Success', props<{ users: User[] }>());

// Reducer
export const usersReducer = createReducer(
  initialState,
  on(loadUsersSuccess, (state, { users }) => ({ ...state, users }))
);

// Selector
export const selectUsers = (state: AppState) => state.users;`
    };

    ngOnInit() {
        this.progressService.markVisited('state-management');
    }
}
