import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import styles from './Button.module.css';

/*
 * Button nach docs/guardrails/design-ux/components/button.md (Version 0.4.0).
 * Figma: Komponentenset „Button“ (Node 6044:2015). Eigenschaften heißen wie in Figma.
 */

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost';
/** In der monochromen Ausprägung gibt es kein secondary (Figma). */
export type ButtonMonoVariant = 'primary' | 'tertiary' | 'ghost';
export type ButtonContent = 'text' | 'icon-left' | 'icon-only';

type VariantProps =
  | {
      /** Monochrome Ausprägung ohne Markenfarbe. Standard: false */
      mono?: false;
      /** Gestalterische Variante. Standard: primary */
      variant?: ButtonVariant;
    }
  | { mono: true; variant?: ButtonMonoVariant };

type ContentProps =
  | { content?: 'text'; icon?: never; children: ReactNode; 'aria-label'?: string }
  | { content: 'icon-left'; icon: ReactNode; children: ReactNode; 'aria-label'?: string }
  | {
      content: 'icon-only';
      icon: ReactNode;
      children?: never;
      /** Pflicht bei icon-only: beschreibt die Handlung oder das Ziel, nicht das Icon */
      'aria-label': string;
    };

type OwnProps = VariantProps & ContentProps & { className?: string };

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'aria-label'>;
type NativeLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'aria-label'>;

/** Aktion: löst etwas aus. Wird als <button> ausgegeben. */
export type ButtonAsButtonProps = OwnProps & NativeButtonProps & { href?: undefined };

/**
 * Link im Button-Stil: führt zu einer anderen Seite, Stelle oder Datei.
 * Wird als <a> ausgegeben. Kein inaktiver Zustand (design-ux:INT-08).
 */
export type ButtonAsLinkProps = OwnProps & NativeLinkProps & { href: string; disabled?: never };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>((props, ref) => {
  const { mono = false, variant = 'primary', content = 'text', icon, className, children, ...rest } = props;

  const classes = [
    styles.button,
    styles[variant],
    mono && styles.mono,
    content === 'icon-left' && styles.iconLeft,
    content === 'icon-only' && styles.iconOnly,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      {icon && content !== 'text' && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {content !== 'icon-only' && <span className={styles.label}>{children}</span>}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} className={classes} {...(rest as NativeLinkProps)}>
        {inner}
      </a>
    );
  }

  const { type = 'button', ...buttonRest } = rest as NativeButtonProps;
  return (
    <button ref={ref as Ref<HTMLButtonElement>} type={type} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
});

Button.displayName = 'Button';
