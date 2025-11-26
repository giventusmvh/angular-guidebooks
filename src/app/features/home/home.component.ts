import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { GravityService } from '../../core/services/gravity.service';

/**
 * Home Component
 * 
 * Landing page featuring the Google Gravity effect and topic navigation.
 * 
 * LEARNING POINTS:
 * 
 * 1. Standalone Components (Angular 14+, default in 18+)
 *    - No need for NgModule
 *    - Import dependencies directly in the component
 *    - More modular and tree-shakeable
 * 
 * 2. ChangeDetectionStrategy.OnPush
 *    - Only checks for changes when:
 *      a) Input signals change
 *      b) Events fire
 *      c) Async pipe emits
 *    - Better performance, especially with signals
 * 
 * 3. inject() Function
 *    - Modern way to inject dependencies
 *    - Can be used outside constructor
 *    - More flexible than constructor injection
 * 
 * 4. Signals for Local State
 *    - gravityActive tracks button state
 *    - Automatically updates template
 *    - No need for manual change detection
 */
@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        MatButtonModule,
        MatCardModule,
        MatIconModule
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
    /**
     * Inject the GravityService
     * LEARNING: inject() is the modern alternative to constructor injection
     */
    private readonly gravityService = inject(GravityService);

    /**
     * Local signal for UI state
     * LEARNING: Signals are perfect for component-level state
     */
    readonly gravityActive = this.gravityService.isActive;

    /**
     * Learning topics to display as cards
     * LEARNING: TypeScript array with explicit type
     */
    readonly topics: Topic[] = [
        {
            title: 'Angular Basics',
            description: 'Learn the fundamentals of Angular: architecture, components, and modules',
            icon: 'school',
            route: '/basics',
            color: '#e91e63'
        },
        {
            title: 'Components & Data Binding',
            description: 'Master component communication, property binding, and event handling',
            icon: 'widgets',
            route: '/components-data-binding',
            color: '#9c27b0'
        },
        {
            title: 'Directives',
            description: 'Understand structural and attribute directives, create custom directives',
            icon: 'code',
            route: '/directives',
            color: '#673ab7'
        },
        {
            title: 'Services & DI',
            description: 'Dependency injection, singleton services, and the inject() function',
            icon: 'settings',
            route: '/services-di',
            color: '#3f51b5'
        },
        {
            title: 'Routing & Navigation',
            description: 'Client-side routing, lazy loading, route guards, and navigation',
            icon: 'navigation',
            route: '/routing',
            color: '#2196f3'
        },
        {
            title: 'RxJS & Observables',
            description: 'Reactive programming with RxJS: operators, subscriptions, and patterns',
            icon: 'stream',
            route: '/rxjs',
            color: '#03a9f4'
        },
        {
            title: 'Signals',
            description: 'Modern reactive state with signals, computed values, and effects',
            icon: 'bolt',
            route: '/signals',
            color: '#00bcd4'
        },
        {
            title: 'Forms',
            description: 'Template-driven and reactive forms, validation, and form controls',
            icon: 'edit_note',
            route: '/forms',
            color: '#009688'
        },
        {
            title: 'HTTP Client & APIs',
            description: 'Making HTTP requests, interceptors, and error handling',
            icon: 'cloud',
            route: '/http-client',
            color: '#4caf50'
        },
        {
            title: 'State Management',
            description: 'Managing application state with signals and NgRx',
            icon: 'storage',
            route: '/state-management',
            color: '#8bc34a'
        },
        {
            title: 'Pipes',
            description: 'Built-in pipes, custom pipes, and data transformation',
            icon: 'filter_alt',
            route: '/pipes',
            color: '#cddc39'
        },
        {
            title: 'Lifecycle Hooks',
            description: 'Component lifecycle, hooks, and when to use them',
            icon: 'refresh',
            route: '/lifecycle-hooks',
            color: '#ff9800'
        },
        {
            title: 'Best Practices',
            description: 'Angular coding standards, patterns, and performance optimization',
            icon: 'verified',
            route: '/best-practices',
            color: '#ff5722'
        },
        {
            title: 'Mini Projects',
            description: 'Build real-world applications to practice your skills',
            icon: 'rocket_launch',
            route: '/mini-projects',
            color: '#f44336'
        }
    ];

    /**
     * Toggle gravity effect
     * 
     * LEARNING: Event Handlers
     * - Methods called from template
     * - Can access component properties and services
     * - Keep logic simple, delegate to services
     */
    toggleGravity(): void {
        if (this.gravityActive()) {
            this.gravityService.reset();
        } else {
            // Apply gravity to all cards and buttons
            this.gravityService.activate('.gravity-element');
        }
    }
}

/**
 * Topic interface
 * 
 * LEARNING: Interfaces for Type Safety
 * - Define the shape of data
 * - Provides autocomplete and error checking
 * - Can be exported and reused
 */
interface Topic {
    title: string;
    description: string;
    icon: string;
    route: string;
    color: string;
}
