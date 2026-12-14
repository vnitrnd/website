import type {ComponentPropsWithRef, PointerEvent, ReactNode} from 'react';
import {motion, useMotionValue, useReducedMotion, useSpring} from 'motion/react';

type TiltCardProps = Omit<ComponentPropsWithRef<typeof motion.article>, 'children'> & {
  children?: ReactNode;
  /** Maximum tilt in degrees. Keep small for large cards. */
  tilt?: number;
};

/**
 * A card that responds to the pointer: it leans gently toward the cursor and a soft
 * blue spotlight follows it. Touch input and reduced-motion users get a static card.
 * Accepts every prop a `motion.article` does (initial, whileInView, layout, ...).
 */
export function TiltCard({
  tilt = 3,
  className = '',
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const rotateXTarget = useMotionValue(0);
  const rotateYTarget = useMotionValue(0);
  const rotateX = useSpring(rotateXTarget, {stiffness: 220, damping: 20, mass: 0.5});
  const rotateY = useSpring(rotateYTarget, {stiffness: 220, damping: 20, mass: 0.5});

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    onPointerMove?.(e);
    if (e.pointerType === 'touch') return;

    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    if (!reduceMotion) {
      rotateYTarget.set((px - 0.5) * 2 * tilt);
      rotateXTarget.set(-(py - 0.5) * 2 * tilt);
    }
  };

  const handlePointerLeave = (e: PointerEvent<HTMLElement>) => {
    onPointerLeave?.(e);
    rotateXTarget.set(0);
    rotateYTarget.set(0);
  };

  return (
    <motion.article
      {...rest}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{...style, rotateX, rotateY, transformPerspective: 1000}}
      className={`group relative ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(37,99,235,0.10), transparent 65%)',
        }}
      />
    </motion.article>
  );
}
