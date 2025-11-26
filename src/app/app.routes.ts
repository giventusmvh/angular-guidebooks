import { Routes } from '@angular/router';

/**
 * Application Routes
 * 
 * LEARNING POINTS:
 * 
 * 1. Routes Array
 *    - Each route maps a URL path to a component
 *    - Order matters: first match wins
 *    - Use '' for default/home route
 * 
 * 2. Lazy Loading
 *    - Use loadComponent for code splitting
 *    - Components load only when route is accessed
 *    - Improves initial load time
 * 
 * 3. Route Configuration
 *    - path: URL segment
 *    - component: Component to display
 *    - loadComponent: Lazy-loaded component
 *    - redirectTo: Redirect to another route
 *    - pathMatch: 'full' or 'prefix' matching
 */
export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
        title: 'Angular Gravity Hub - Learn Angular from Basics to Advanced'
    },
    {
        path: 'basics',
        loadComponent: () => import('./features/basics/basics.component').then(m => m.BasicsComponent),
        title: 'Angular Basics - Angular Gravity Hub'
    },
    {
        path: 'components-data-binding',
        loadComponent: () => import('./features/components-data-binding/components-data-binding.component').then(m => m.ComponentsDataBindingComponent),
        title: 'Components & Data Binding - Angular Gravity Hub'
    },
    {
        path: 'directives',
        loadComponent: () => import('./features/directives/directives.component').then(m => m.DirectivesComponent),
        title: 'Directives - Angular Gravity Hub'
    },
    {
        path: 'signals',
        loadComponent: () => import('./features/signals/signals.component').then(m => m.SignalsComponent),
        title: 'Signals - Angular Gravity Hub'
    },
    {
        path: 'services-di',
        loadComponent: () => import('./features/services-di/services-di.component').then(m => m.ServicesDiComponent),
        title: 'Services & DI - Angular Gravity Hub'
    },
    {
        path: 'routing',
        loadComponent: () => import('./features/routing/routing.component').then(m => m.RoutingComponent),
        title: 'Routing & Navigation - Angular Gravity Hub'
    },
    {
        path: 'rxjs',
        loadComponent: () => import('./features/rxjs/rxjs.component').then(m => m.RxjsComponent),
        title: 'RxJS & Observables - Angular Gravity Hub'
    },
    {
        path: 'forms',
        loadComponent: () => import('./features/forms/forms.component').then(m => m.FormsComponent),
        title: 'Forms - Angular Gravity Hub'
    },
    {
        path: 'http-client',
        loadComponent: () => import('./features/http-client/http-client.component').then(m => m.HttpClientComponent),
        title: 'HTTP Client & APIs - Angular Gravity Hub'
    },
    {
        path: 'state-management',
        loadComponent: () => import('./features/state-management/state-management.component').then(m => m.StateManagementComponent),
        title: 'State Management - Angular Gravity Hub'
    },
    {
        path: 'pipes',
        loadComponent: () => import('./features/pipes/pipes.component').then(m => m.PipesComponent),
        title: 'Pipes - Angular Gravity Hub'
    },
    {
        path: 'lifecycle-hooks',
        loadComponent: () => import('./features/lifecycle-hooks/lifecycle-hooks.component').then(m => m.LifecycleHooksComponent),
        title: 'Lifecycle Hooks - Angular Gravity Hub'
    },
    {
        path: 'best-practices',
        loadComponent: () => import('./features/best-practices/best-practices.component').then(m => m.BestPracticesComponent),
        title: 'Best Practices - Angular Gravity Hub'
    },
    {
        path: 'mini-projects',
        loadComponent: () => import('./features/mini-projects/mini-projects.component').then(m => m.MiniProjectsComponent),
        title: 'Mini Projects - Angular Gravity Hub'
    },
    // Wildcard route for 404
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
