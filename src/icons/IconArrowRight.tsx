import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Kantenlänge in px. Standard: 24 wie die Figma-Komponente */
  size?: number;
  /** Strichstärke in px, unabhängig von der Größe. Standard: 2 wie die Figma-Komponente */
  strokeWidth?: number;
}

/**
 * Pfeil nach rechts. Figma: Icon/ArrowRight (Node 2771:2653), Code-Name laut Figma: IconArrowRight.
 * Pfad unverändert aus Figma exportiert. Die Farbe folgt der Textfarbe (currentColor).
 */
export function IconArrowRight({ size = 24, strokeWidth = 2, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path
        d="M4 12L19 12M13 18L19 12L13 6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
