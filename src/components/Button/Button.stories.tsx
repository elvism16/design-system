import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import { IconArrowRight } from '../../icons';
import { Button, type ButtonMonoVariant, type ButtonVariant } from './Button';

/*
 * Spezifikation: docs/guardrails/design-ux/components/button.md
 * Figma: https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=6044-2015
 */

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Löst eine Aktion aus oder führt als Link im Button-Stil zu einem Ziel. ' +
          'Spezifikation: `docs/guardrails/design-ux/components/button.md`. ' +
          'Auf dunklen Flächen die Klasse `.on-color` am umgebenden Element setzen.',
      },
    },
  },
  args: {
    children: 'Angebot anfordern',
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'ghost'] },
    mono: { control: 'boolean' },
    content: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'ghost'];
const monoVariants: ButtonMonoVariant[] = ['primary', 'tertiary', 'ghost'];
const arrow = <IconArrowRight />;

const row: CSSProperties = { display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' };
const stack: CSSProperties = { display: 'grid', gap: '1.5rem' };

/** Dunkle Fläche mit Farbmodus on-color, wie in Figma beschrieben */
function OnColorSurface({ children }: { children: ReactNode }) {
  return (
    <div
      className="on-color"
      style={{ padding: '1.5rem', backgroundColor: 'var(--tece-color-background-brand-default)' }}
    >
      {children}
    </div>
  );
}

/* ---------- Einzelne Varianten ---------- */

export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };
export const Ghost: Story = { args: { variant: 'ghost' } };

export const Mono: Story = {
  render: () => (
    <div style={row}>
      {monoVariants.map((v) => (
        <Button key={v} mono variant={v}>
          {`Mono ${v}`}
        </Button>
      ))}
    </div>
  ),
};

export const IconLeft: Story = {
  render: () => (
    <Button content="icon-left" icon={arrow}>
      Leistungen ansehen
    </Button>
  ),
};

export const IconOnly: Story = {
  render: () => <Button content="icon-only" icon={arrow} aria-label="Weiter" />,
};

/** Link im Button-Stil: verhält sich wie ein Link (design-ux:INT-06, INT-07) */
export const AsLink: Story = {
  render: () => (
    <Button href="#leistungen" content="icon-left" icon={arrow}>
      Leistungen ansehen
    </Button>
  ),
};

/* ---------- Übersicht aller Kombinationen ---------- */

function Matrix() {
  return (
    <div style={stack}>
      {variants.map((v) => (
        <div key={v} style={row}>
          <Button variant={v}>Angebot anfordern</Button>
          <Button variant={v} disabled>
            Angebot anfordern
          </Button>
          <Button variant={v} content="icon-left" icon={arrow}>
            Leistungen ansehen
          </Button>
          <Button variant={v} content="icon-only" icon={arrow} aria-label="Weiter" />
          <Button variant={v} content="icon-only" icon={arrow} aria-label="Weiter" disabled />
        </div>
      ))}
      {monoVariants.map((v) => (
        <div key={`mono-${v}`} style={row}>
          <Button mono variant={v}>
            Angebot anfordern
          </Button>
          <Button mono variant={v} disabled>
            Angebot anfordern
          </Button>
          <Button mono variant={v} content="icon-left" icon={arrow}>
            Leistungen ansehen
          </Button>
          <Button mono variant={v} content="icon-only" icon={arrow} aria-label="Weiter" />
        </div>
      ))}
    </div>
  );
}

export const Overview: Story = { render: () => <Matrix /> };

/**
 * Farbmodus on-color auf dunkler Fläche (SPEC-04).
 * Hinweis: secondary verfehlt hier bei Hover und Active noch 4,5:1 und ist auf dunklen
 * Flächen bis zum Farb-Update aus Figma gesperrt (BUTTON-OP-10).
 */
export const OnColor: Story = {
  render: () => (
    <OnColorSurface>
      <Matrix />
    </OnColorSurface>
  ),
};

/* ---------- Interaktion ---------- */

export const KeyboardActivation: Story = {
  play: async ({ canvas, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Angebot anfordern' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LinkIsAnnouncedAsLink: Story = {
  render: () => <Button href="#leistungen">Leistungen ansehen</Button>,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Leistungen ansehen' });
    await expect(link).toHaveAttribute('href', '#leistungen');
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};
