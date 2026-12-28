import { RouterLink } from '@angular/router';
import { Component, input, output } from '@angular/core';
import type { Badge } from '../offer-row/offer-view';

/** One offer's column: every word already worked out. */
export interface Column {
  id: string;
  heading: string;
  product: string;
  level: { litres: string; tenths: number; fill: number } | null;
  /** Set when the price does not apply today. */
  status: Badge | null;
  notes: string[];
  inCase: { amount: string; cheapest: boolean; fill: boolean; verdict: string | null; perLitre: string } | null;
  unit: { amount: string; more: string | null } | null;
  brand: string;
  water: string;
  pack: string;
  label: string;
  score: string;
  km: string;
  drive: string;
  validity: string;
  verifiedOn: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

type TextKey = 'brand' | 'water' | 'pack' | 'label' | 'score' | 'km' | 'drive' | 'validity';
interface Row { key: TextKey; label: string }

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** The offers head to head, one row per fact. */
@Component({
  imports: [ProofButton, RouterLink, SaveButton],
  selector: 'app-comparison-table',
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.scss',
})
export class ComparisonTable {
  readonly columns = input.required<Column[]>();
  /** "Per L", in the chosen unit. */
  readonly unitName = input.required<string>();
  readonly removed = output<string>();
  readonly explained = output<{ id: string; opener: HTMLElement }>();

  protected explain(event: Event, id: string): void {
    this.explained.emit({ id, opener: event.currentTarget as HTMLElement });
  }

  /** The rows of plain text. */
  protected readonly rows: Row[] = [
    { key: 'brand', label: 'Brand' },
    { key: 'water', label: 'Water' },
    { key: 'pack', label: 'Pack' },
    { key: 'label', label: 'Whose brand' },
    { key: 'score', label: 'Il Sorso score, out of 100' },
    { key: 'km', label: 'Road distance' },
    { key: 'drive', label: 'Drive (estimate)' },
    { key: 'validity', label: 'Validity' },
  ];
}
