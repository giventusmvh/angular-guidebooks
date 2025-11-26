import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-forms',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>Angular Forms</h1>
          <p class="subtitle">Template-driven and Reactive forms</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>📝 Forms in Angular</h2>
              <p>Angular provides two approaches: Template-driven (simple) and Reactive (powerful).</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="examples-section">
          <h2 class="section-title">Reactive Form Example</h2>
          <mat-card class="example-card">
            <mat-card-content>
              <form [formGroup]="userForm" (ngSubmit)="onSubmit()" class="demo-area">
                <mat-form-field appearance="outline">
                  <mat-label>Name</mat-label>
                  <input matInput formControlName="name">
                  @if (userForm.get('name')?.hasError('required') && userForm.get('name')?.touched) {
                    <mat-error>Name is required</mat-error>
                  }
                </mat-form-field>
                <mat-form-field appearance="outline">
                  <mat-label>Email</mat-label>
                  <input matInput formControlName="email" type="email">
                  @if (userForm.get('email')?.hasError('email')) {
                    <mat-error>Invalid email</mat-error>
                  }
                </mat-form-field>
                <button mat-raised-button color="primary" type="submit" [disabled]="!userForm.valid">
                  Submit
                </button>
              </form>
              @if (submitted()) {
                <div class="success-box">Form submitted successfully!</div>
              }
              <pre><code appHighlight [language]="'typescript'">{{ examples.reactive }}</code></pre>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>rocket_launch</mat-icon> Continue Learning</h3>
              <button mat-raised-button color="primary" [routerLink]="['/http-client']">
                Next: HTTP Client <mat-icon>arrow_forward</mat-icon>
              </button>
            </mat-card-content>
          </mat-card>
        </section>
      </div>
    </div>
  `,
    styles: [`
    @import '../basics/basics.component.scss';
    form { display: flex; flex-direction: column; gap: 1rem; max-width: 400px; }
    .success-box { background: #e8f5e9; color: #2e7d32; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
  `],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormsComponent implements OnInit {
    private progressService = inject(ProgressService);
    private fb = inject(FormBuilder);
    submitted = signal(false);

    userForm = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]]
    });

    examples = {
        reactive: `import { FormBuilder, Validators } from '@angular/forms';

userForm = this.fb.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});

onSubmit() {
  if (this.userForm.valid) {
    console.log(this.userForm.value);
  }
}`
    };

    ngOnInit() {
        this.progressService.markVisited('forms');
    }

    onSubmit() {
        if (this.userForm.valid) {
            this.submitted.set(true);
            setTimeout(() => this.submitted.set(false), 3000);
        }
    }
}
