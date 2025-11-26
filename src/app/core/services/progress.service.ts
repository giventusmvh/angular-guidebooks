import { Injectable, signal, computed } from '@angular/core';

/**
 * Progress Tracking Service
 * 
 * Tracks user progress through learning sections.
 * Uses localStorage to persist progress across sessions.
 * 
 * LEARNING: This demonstrates:
 * - Singleton service pattern
 * - LocalStorage integration
 * - Signals for reactive state
 * - Computed values for derived data
 */

export interface TopicProgress {
    id: string;
    title: string;
    visited: boolean;
    completed: boolean;
    lastVisited?: Date;
}

@Injectable({
    providedIn: 'root'
})
export class ProgressService {
    private readonly STORAGE_KEY = 'angular-gravity-hub-progress';

    /**
     * All available topics in the learning platform
     */
    private readonly allTopics: TopicProgress[] = [
        { id: 'basics', title: 'Angular Basics', visited: false, completed: false },
        { id: 'components-data-binding', title: 'Components & Data Binding', visited: false, completed: false },
        { id: 'directives', title: 'Directives', visited: false, completed: false },
        { id: 'services-di', title: 'Services & DI', visited: false, completed: false },
        { id: 'routing', title: 'Routing & Navigation', visited: false, completed: false },
        { id: 'rxjs', title: 'RxJS & Observables', visited: false, completed: false },
        { id: 'signals', title: 'Signals', visited: false, completed: false },
        { id: 'forms', title: 'Forms', visited: false, completed: false },
        { id: 'http-client', title: 'HTTP Client & APIs', visited: false, completed: false },
        { id: 'state-management', title: 'State Management', visited: false, completed: false },
        { id: 'pipes', title: 'Pipes', visited: false, completed: false },
        { id: 'lifecycle-hooks', title: 'Lifecycle Hooks', visited: false, completed: false },
        { id: 'best-practices', title: 'Best Practices', visited: false, completed: false },
        { id: 'mini-projects', title: 'Mini Projects', visited: false, completed: false }
    ];

    /**
     * Signal holding all topic progress
     */
    private readonly _progress = signal<TopicProgress[]>(this.loadProgress());

    /**
     * Public read-only access to progress
     */
    public readonly progress = this._progress.asReadonly();

    /**
     * Computed: Total number of topics
     */
    public readonly totalTopics = computed(() => this.allTopics.length);

    /**
     * Computed: Number of visited topics
     */
    public readonly visitedCount = computed(() =>
        this._progress().filter(t => t.visited).length
    );

    /**
     * Computed: Number of completed topics
     */
    public readonly completedCount = computed(() =>
        this._progress().filter(t => t.completed).length
    );

    /**
     * Computed: Overall progress percentage
     */
    public readonly progressPercentage = computed(() =>
        Math.round((this.completedCount() / this.totalTopics()) * 100)
    );

    /**
     * Mark a topic as visited
     */
    markVisited(topicId: string): void {
        this._progress.update(topics =>
            topics.map(topic =>
                topic.id === topicId
                    ? { ...topic, visited: true, lastVisited: new Date() }
                    : topic
            )
        );
        this.saveProgress();
    }

    /**
     * Mark a topic as completed
     */
    markCompleted(topicId: string): void {
        this._progress.update(topics =>
            topics.map(topic =>
                topic.id === topicId
                    ? { ...topic, completed: true, visited: true, lastVisited: new Date() }
                    : topic
            )
        );
        this.saveProgress();
    }

    /**
     * Toggle completion status
     */
    toggleCompleted(topicId: string): void {
        this._progress.update(topics =>
            topics.map(topic =>
                topic.id === topicId
                    ? { ...topic, completed: !topic.completed }
                    : topic
            )
        );
        this.saveProgress();
    }

    /**
     * Get progress for a specific topic
     */
    getTopicProgress(topicId: string): TopicProgress | undefined {
        return this._progress().find(t => t.id === topicId);
    }

    /**
     * Reset all progress
     */
    resetProgress(): void {
        this._progress.set(this.allTopics.map(t => ({ ...t, visited: false, completed: false })));
        this.saveProgress();
    }

    /**
     * Load progress from localStorage
     */
    private loadProgress(): TopicProgress[] {
        if (typeof window === 'undefined') return this.allTopics;

        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (!stored) return this.allTopics;

        try {
            const parsed = JSON.parse(stored) as TopicProgress[];
            // Merge with allTopics to handle new topics
            return this.allTopics.map(topic => {
                const saved = parsed.find(p => p.id === topic.id);
                return saved ? { ...topic, ...saved } : topic;
            });
        } catch {
            return this.allTopics;
        }
    }

    /**
     * Save progress to localStorage
     */
    private saveProgress(): void {
        if (typeof window === 'undefined') return;
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._progress()));
    }
}
