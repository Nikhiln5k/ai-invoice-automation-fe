import { Component, input } from '@angular/core';
import { ExtractionStatus } from '../../models/extraction-status.model';

/**
 * Status pill (Review / Saved / …). Reused by dashboard, ledger and extraction views.
 * Colour per status comes from the `badge--<status>` modifiers in status-badge.scss.
 */
@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {
  readonly status = input.required<ExtractionStatus>();
}
