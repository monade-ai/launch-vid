// Shared animation configs

export const SPRING_SNAP = {
  damping: 20,
  stiffness: 200,
} as const;

export const SPRING_SMOOTH = {
  damping: 200,
} as const;

export const SPRING_BOUNCY = {
  damping: 8,
} as const;

// Stagger delay in frames (at 60fps)
export const STAGGER_FAST = 6; // 100ms
export const STAGGER_MEDIUM = 9; // 150ms
export const STAGGER_SLOW = 15; // 250ms
