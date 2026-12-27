import type { ComponentProps } from 'react';
import { Card as KapwaCard, CardContent as KapwaCardContent } from '@bettergov/kapwa/card';

/**
 * The Kapwa Card without its fixed screen reader labels: Kapwa 1.4 names every
 * card "Service card" and its content "Service details". Import the Card from
 * here, never from Kapwa. The same wrapper is in the betterallen repository.
 */
const noLabel = { role: undefined, 'aria-label': undefined };

export function Card(props: ComponentProps<typeof KapwaCard>) {
  return <KapwaCard {...noLabel} {...props} />;
}

export function CardContent(props: ComponentProps<typeof KapwaCardContent>) {
  return <KapwaCardContent {...noLabel} {...props} />;
}
