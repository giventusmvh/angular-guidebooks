import { Injectable, signal, computed, effect } from '@angular/core';
import {
    GravityElement,
    GravityConfig,
    DEFAULT_GRAVITY_CONFIG,
    Vector2D
} from '../models/gravity.model';

/**
 * Gravity Service
 * 
 * This service implements the Google Gravity effect using physics simulation.
 * 
 * LEARNING POINTS:
 * 
 * 1. @Injectable({ providedIn: 'root' })
 *    - Makes this a singleton service available app-wide
 *    - No need to add to providers array
 *    - Angular creates ONE instance shared everywhere
 * 
 * 2. Signals (Angular 16+)
 *    - signal() creates reactive state
 *    - computed() creates derived state
 *    - effect() runs side effects when signals change
 *    - Better performance than RxJS for simple state
 * 
 * 3. Physics Simulation
 *    - Uses requestAnimationFrame for smooth 60fps animation
 *    - Implements gravity, collision detection, and friction
 *    - Each element is an independent physics object
 */
@Injectable({
    providedIn: 'root'
})
export class GravityService {
    // ========================================
    // SIGNALS - Reactive State Management
    // ========================================

    /**
     * Whether gravity is currently active
     * LEARNING: signal() creates a writable signal
     */
    private readonly _isActive = signal<boolean>(false);

    /**
     * Array of elements currently affected by gravity
     * LEARNING: Signals can hold any type, including arrays and objects
     */
    private readonly _elements = signal<GravityElement[]>([]);

    /**
     * Current configuration
     */
    private readonly _config = signal<GravityConfig>(DEFAULT_GRAVITY_CONFIG);

    // ========================================
    // PUBLIC COMPUTED SIGNALS (Read-only)
    // ========================================

    /**
     * Public read-only access to isActive
     * LEARNING: computed() creates derived state that auto-updates
     */
    public readonly isActive = computed(() => this._isActive());

    /**
     * Number of elements currently falling
     */
    public readonly elementCount = computed(() => this._elements().length);

    /**
     * Whether all elements have settled (stopped moving)
     */
    public readonly allSettled = computed(() => {
        const elements = this._elements();
        return elements.length > 0 && elements.every(el => el.grounded);
    });

    // ========================================
    // PRIVATE PROPERTIES
    // ========================================

    /** Animation frame ID for cancellation */
    private animationFrameId: number | null = null;

    /** Ground level (bottom of viewport) */
    private groundLevel = 0;

    /**
     * Constructor
     * 
     * LEARNING: In modern Angular, we use inject() instead of constructor DI
     * But for services with no dependencies, constructor is fine
     */
    constructor() {
        // Update ground level on window resize
        if (typeof window !== 'undefined') {
            window.addEventListener('resize', () => this.updateGroundLevel());
            this.updateGroundLevel();
        }
    }

    // ========================================
    // PUBLIC METHODS
    // ========================================

    /**
     * Activate gravity on elements matching the selector
     * 
     * @param selector CSS selector for elements (optional, uses config default)
     * @param config Custom gravity configuration (optional)
     */
    activate(selector?: string, config?: Partial<GravityConfig>): void {
        if (this._isActive()) {
            console.warn('Gravity is already active');
            return;
        }

        // Update configuration if provided
        if (config) {
            this._config.set({ ...this._config(), ...config });
        }

        // Get elements to apply gravity to
        const targetSelector = selector || this._config().selector;
        const domElements = document.querySelectorAll<HTMLElement>(targetSelector);

        if (domElements.length === 0) {
            console.warn(`No elements found matching selector: ${targetSelector}`);
            return;
        }

        // Convert DOM elements to GravityElements
        const gravityElements: GravityElement[] = Array.from(domElements).map(el =>
            this.createGravityElement(el)
        );

        this._elements.set(gravityElements);
        this._isActive.set(true);

        // Start animation loop
        this.startAnimation();
    }

    /**
     * Deactivate gravity and stop animation
     */
    deactivate(): void {
        if (!this._isActive()) return;

        this._isActive.set(false);
        this.stopAnimation();
    }

    /**
     * Reset all elements to their original positions
     */
    reset(): void {
        const elements = this._elements();

        elements.forEach(gravityEl => {
            const { element, originalPosition, originalPositionStyle } = gravityEl;

            // Reset CSS
            element.style.position = originalPositionStyle;
            element.style.left = '';
            element.style.top = '';
            element.style.transform = '';
        });

        this._elements.set([]);
        this._isActive.set(false);
        this.stopAnimation();
    }

    /**
     * Update gravity configuration
     */
    updateConfig(config: Partial<GravityConfig>): void {
        this._config.set({ ...this._config(), ...config });
    }

    // ========================================
    // PRIVATE METHODS - Physics Simulation
    // ========================================

    /**
     * Create a GravityElement from a DOM element
     * 
     * LEARNING: This shows how to work with DOM APIs in Angular
     * - getBoundingClientRect() gets element position and size
     * - getComputedStyle() gets current CSS values
     */
    private createGravityElement(element: HTMLElement): GravityElement {
        const rect = element.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(element);

        // Store original position for reset
        const originalPositionStyle = computedStyle.position;

        // Make element absolutely positioned for animation
        element.style.position = 'fixed';
        element.style.left = `${rect.left}px`;
        element.style.top = `${rect.top}px`;
        element.style.margin = '0';

        return {
            element,
            position: { x: rect.left, y: rect.top },
            velocity: { x: 0, y: 0 },
            width: rect.width,
            height: rect.height,
            mass: rect.width * rect.height / 10000, // Approximate mass from area
            grounded: false,
            originalPosition: { x: rect.left, y: rect.top },
            originalPositionStyle
        };
    }

    /**
     * Start the animation loop
     * 
     * LEARNING: requestAnimationFrame
     * - Browser API for smooth animations
     * - Runs at 60fps (or monitor refresh rate)
     * - Automatically pauses when tab is inactive
     */
    private startAnimation(): void {
        const animate = () => {
            this.updatePhysics();

            // Continue animation if gravity is active
            if (this._isActive()) {
                this.animationFrameId = requestAnimationFrame(animate);
            }
        };

        this.animationFrameId = requestAnimationFrame(animate);
    }

    /**
     * Stop the animation loop
     */
    private stopAnimation(): void {
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    /**
     * Update physics for all elements
     * 
     * LEARNING: Physics Simulation
     * - Apply gravity to velocity
     * - Update position based on velocity
     * - Check for collisions with ground
     * - Apply friction and bounce
     */
    private updatePhysics(): void {
        const config = this._config();
        const elements = this._elements();
        let allGrounded = true;

        elements.forEach(gravityEl => {
            if (gravityEl.grounded) return;

            // Apply gravity to velocity
            gravityEl.velocity.y += config.gravity;

            // Apply friction to horizontal velocity
            gravityEl.velocity.x *= config.friction;

            // Update position
            gravityEl.position.x += gravityEl.velocity.x;
            gravityEl.position.y += gravityEl.velocity.y;

            // Check ground collision
            const bottomEdge = gravityEl.position.y + gravityEl.height;
            if (bottomEdge >= this.groundLevel) {
                // Hit the ground
                gravityEl.position.y = this.groundLevel - gravityEl.height;
                gravityEl.velocity.y *= -config.bounceFactor; // Bounce

                // Stop if velocity is too small
                if (Math.abs(gravityEl.velocity.y) < config.minVelocity) {
                    gravityEl.velocity.y = 0;
                    gravityEl.grounded = true;
                }
            }

            // Check if still moving
            if (!gravityEl.grounded) {
                allGrounded = false;
            }

            // Apply position to DOM
            this.applyPosition(gravityEl);
        });

        // Stop animation if all elements have settled
        if (allGrounded && elements.length > 0) {
            this.deactivate();
        }
    }

    /**
     * Apply calculated position to DOM element
     * 
     * LEARNING: DOM Manipulation
     * - Direct style manipulation for performance
     * - Using transform would be more performant, but left/top is simpler
     */
    private applyPosition(gravityEl: GravityElement): void {
        const { element, position } = gravityEl;
        element.style.left = `${position.x}px`;
        element.style.top = `${position.y}px`;
    }

    /**
     * Update ground level based on viewport height
     */
    private updateGroundLevel(): void {
        this.groundLevel = window.innerHeight;
    }
}
