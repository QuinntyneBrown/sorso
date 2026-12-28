import { Component, input } from '@angular/core';

export type Call =
  | { kind: 'take'; store: string; pack: string; price: string; why: string }
  | { kind: 'explain'; title: string; why: string };

/** The call above the comparison: which to take and why. */
@Component({
  selector: 'app-verdict',
  templateUrl: './verdict.html',
  styleUrl: './verdict.scss',
})
export class Verdict {
  readonly call = input.required<Call>();
}
