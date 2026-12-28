import { Component, input, model } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';

export interface NearbyStore {
  id: string;
  number: number;
  name: string;
  branch: string;
  outside: boolean;
  amount?: string;
  per?: string | null;
  condition: string | null;
  flag?: string;
  verified?: string;
  source?: string | null;
  sourceLabel?: string;
  distance: string;
  drive: string;
  directions: string;
}

/** The list uses the radar's road order and active marker, including stores without a price. */
@Component({
  selector: 'app-store-list',
  templateUrl: './store-list.html',
  styleUrl: './store-list.scss',
})
export class StoreList {
  readonly stores = input.required<readonly NearbyStore[]>();
  readonly highlighted = input.required<string | null>();
  readonly hovered = model<string | null>(null);
  readonly focused = model<string | null>(null);
  protected readonly openDossier = injectOpenDossier();
}
