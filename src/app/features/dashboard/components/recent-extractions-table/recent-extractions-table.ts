import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RecentExtraction } from '../../models/dashboard.models';
import { StatusBadge } from '../../../../shared/ui/status-badge/status-badge';

/** "Recent Extractions" table card: Date · Vendor · Category · Amount · Status. */
@Component({
  selector: 'app-recent-extractions-table',
  imports: [CurrencyPipe, DatePipe, StatusBadge],
  templateUrl: './recent-extractions-table.html',
  styleUrl: './recent-extractions-table.scss',
})
export class RecentExtractionsTable {
  readonly rows = input.required<readonly RecentExtraction[]>();
  readonly viewAll = output<void>();
}
