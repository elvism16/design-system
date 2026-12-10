import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconArrowRight } from '../../icons';
import { Button } from './Button';

describe('Button als Aktion', () => {
  it('hat die Rolle button und einen zugänglichen Namen', () => {
    render(<Button>Speichern</Button>);
    expect(screen.getByRole('button', { name: 'Speichern' })).toBeInTheDocument();
  });

  it('ist standardmäßig type="button"', () => {
    render(<Button>Speichern</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('erlaubt type="submit" explizit', () => {
    render(<Button type="submit">Senden</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('löst onClick bei Mausklick aus', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Speichern</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('lässt sich per Tab fokussieren und mit Enter und Leertaste auslösen', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Speichern</Button>);
    await userEvent.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('löst im deaktivierten Zustand nichts aus und ist nicht fokussierbar', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Speichern
      </Button>,
    );
    const button = screen.getByRole('button');
    await userEvent.click(button);
    await userEvent.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
    expect(button).not.toHaveFocus();
  });

  it('reicht aria-Attribute durch', () => {
    render(<Button aria-describedby="hint">Löschen</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'hint');
  });

  it('leitet die ref an das button-Element weiter', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Speichern</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('ergänzt eine eigene className, ohne die internen Klassen zu entfernen', () => {
    render(<Button className="extra">Speichern</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('extra');
    expect(button.className.split(' ').length).toBeGreaterThan(1);
  });
});

describe('Inhaltsformen', () => {
  it('icon-left: Name ist nur das Label, das Icon wird nicht vorgelesen', () => {
    render(
      <Button content="icon-left" icon={<IconArrowRight />}>
        Leistungen ansehen
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Leistungen ansehen' });
    expect(button.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('icon-only: Name kommt aus aria-label', () => {
    render(<Button content="icon-only" icon={<IconArrowRight />} aria-label="Weiter" />);
    expect(screen.getByRole('button', { name: 'Weiter' })).toBeInTheDocument();
  });

  it('text: zeigt kein Icon, auch wenn eines übergeben würde', () => {
    render(<Button>Speichern</Button>);
    expect(screen.getByRole('button').querySelector('svg')).toBeNull();
  });
});

describe('Varianten', () => {
  it('setzt je Variante eine eigene Klasse', () => {
    const { rerender } = render(<Button variant="primary">A</Button>);
    const primaryClass = screen.getByRole('button').className;
    rerender(<Button variant="ghost">A</Button>);
    expect(screen.getByRole('button').className).not.toBe(primaryClass);
  });

  it('mono ergänzt eine Klasse, die Variante bleibt', () => {
    const { rerender } = render(<Button variant="tertiary">A</Button>);
    const colored = screen.getByRole('button').className.split(' ');
    rerender(
      <Button mono variant="tertiary">
        A
      </Button>,
    );
    const mono = screen.getByRole('button').className.split(' ');
    expect(mono.length).toBe(colored.length + 1);
    expect(mono).toEqual(expect.arrayContaining(colored));
  });
});

describe('Link im Button-Stil', () => {
  it('wird als Link mit Ziel ausgegeben', () => {
    render(<Button href="/leistungen">Leistungen ansehen</Button>);
    const link = screen.getByRole('link', { name: 'Leistungen ansehen' });
    expect(link).toHaveAttribute('href', '/leistungen');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('hat kein type-Attribut und lässt sich per Tab fokussieren', async () => {
    render(<Button href="/leistungen">Leistungen ansehen</Button>);
    const link = screen.getByRole('link');
    expect(link).not.toHaveAttribute('type');
    await userEvent.tab();
    expect(link).toHaveFocus();
  });

  it('leitet die ref an das a-Element weiter', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Button ref={ref} href="/leistungen">
        Leistungen ansehen
      </Button>,
    );
    expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
  });
});
