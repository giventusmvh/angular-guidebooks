import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { ProgressService } from '../../core/services/progress.service';

@Component({
    selector: 'app-mini-projects',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink, HighlightDirective],
    template: `
    <div class="learning-page">
      <header class="page-header">
        <button mat-icon-button [routerLink]="['/']"><mat-icon>arrow_back</mat-icon></button>
        <div class="header-content">
          <h1>Mini Projects</h1>
          <p class="subtitle">Build real applications to practice your skills</p>
        </div>
      </header>
      <div class="content-container">
        <section class="intro-section">
          <mat-card>
            <mat-card-content>
              <h2>🚀 Practice Projects</h2>
              <p>Build these projects to solidify your Angular knowledge!</p>
            </mat-card-content>
          </mat-card>
        </section>
        <section class="projects-grid">
          @for (project of projects; track project.title) {
            <mat-card class="project-card">
              <mat-card-header>
                <mat-icon mat-card-avatar class="project-icon">{{ project.icon }}</mat-icon>
                <mat-card-title>{{ project.title }}</mat-card-title>
                <mat-card-subtitle>{{ project.difficulty }}</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <p>{{ project.description }}</p>
                <h4>Concepts:</h4>
                <ul>
                  @for (concept of project.concepts; track concept) {
                    <li>{{ concept }}</li>
                  }
                </ul>
              </mat-card-content>
            </mat-card>
          }
        </section>
        <section class="next-steps">
          <mat-card class="cta-card">
            <mat-card-content>
              <h3><mat-icon>celebration</mat-icon> Congratulations!</h3>
              <p>You've completed all learning sections. Now build amazing Angular apps!</p>
              <button mat-raised-button color="primary" [routerLink]="['/']">
                <mat-icon>home</mat-icon> Back to Home
              </button>
            </mat-card-content>
          </mat-card>
        </section>
      </div>
    </div>
  `,
    styles: [`
    @import '../basics/basics.component.scss';
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; margin: 2rem 0; }
    .project-card { border-left: 4px solid #667eea; }
    .project-icon { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
  `],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MiniProjectsComponent implements OnInit {
    private progressService = inject(ProgressService);

    projects = [
        {
            title: 'Todo App',
            difficulty: 'Beginner',
            icon: 'checklist',
            description: 'Build a todo list with add, edit, delete, and filter functionality.',
            concepts: ['Components', 'Forms', 'Signals', 'Pipes']
        },
        {
            title: 'Weather Dashboard',
            difficulty: 'Intermediate',
            icon: 'wb_sunny',
            description: 'Fetch weather data from an API and display it beautifully.',
            concepts: ['HTTP Client', 'RxJS', 'Pipes', 'Services']
        },
        {
            title: 'E-commerce Store',
            difficulty: 'Advanced',
            icon: 'shopping_cart',
            description: 'Build a full e-commerce app with products, cart, and checkout.',
            concepts: ['Routing', 'State Management', 'Forms', 'HTTP Client', 'Guards']
        }
    ];

    ngOnInit() {
        this.progressService.markVisited('mini-projects');
    }
}
