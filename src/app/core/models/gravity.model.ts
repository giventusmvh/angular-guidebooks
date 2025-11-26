/**
 * Gravity Models
 * 
 * These interfaces define the structure for our Google Gravity physics simulation.
 * 
 * LEARNING POINT - TypeScript Interfaces:
 * - Interfaces define the "shape" of data
 * - They provide type safety and autocomplete in your IDE
 * - They're removed during compilation (no runtime overhead)
 */

/**
 * Represents a 2D vector for position and velocity
 */
export interface Vector2D {
  x: number;
  y: number;
}

/**
 * Represents a DOM element with physics properties
 */
export interface GravityElement {
  /** Reference to the actual DOM element */
  element: HTMLElement;
  
  /** Current position in pixels */
  position: Vector2D;
  
  /** Current velocity in pixels per frame */
  velocity: Vector2D;
  
  /** Element dimensions */
  width: number;
  height: number;
  
  /** Mass affects how gravity influences the element */
  mass: number;
  
  /** Whether the element has hit the ground */
  grounded: boolean;
  
  /** Original position before gravity (for reset) */
  originalPosition: Vector2D;
  
  /** Original CSS position value */
  originalPositionStyle: string;
}

/**
 * Configuration for gravity behavior
 */
export interface GravityConfig {
  /** Gravity acceleration (pixels per frame squared) */
  gravity: number;
  
  /** Bounce factor (0 = no bounce, 1 = perfect bounce) */
  bounceFactor: number;
  
  /** Friction factor (0 = no friction, 1 = instant stop) */
  friction: number;
  
  /** Minimum velocity before element is considered stopped */
  minVelocity: number;
  
  /** CSS selector for elements to apply gravity to */
  selector: string;
}

/**
 * Default gravity configuration
 * 
 * LEARNING POINT - Constants:
 * - Use 'as const' for literal types
 * - Exported constants can be imported and reused
 */
export const DEFAULT_GRAVITY_CONFIG: Readonly<GravityConfig> = {
  gravity: 0.5,
  bounceFactor: 0.6,
  friction: 0.98,
  minVelocity: 0.1,
  selector: '.gravity-element'
} as const;
