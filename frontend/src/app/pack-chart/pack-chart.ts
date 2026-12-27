import { Component, input } from '@angular/core';

/** One way water is packed and the lowest flyer price held for it. */
export interface PackPrice {
  no: number;
  name: string;
  what: string;
  amount: string | null;
  per: string;
  note: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

/** The three ways water is sold, each with a price and where it was seen. */
@Component({
  selector: 'app-pack-chart',
  templateUrl: './pack-chart.html',
  styleUrl: './pack-chart.scss',
})
export class PackChart {
  readonly packs = input.required<PackPrice[]>();
  readonly verified = input.required<string>();
}
