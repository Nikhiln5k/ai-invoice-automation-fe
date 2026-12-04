import { Component, output } from '@angular/core';
import { Icon } from '../../../../shared/ui/icon/icon';

/** Page title block + primary actions (Search, Upload Receipt). */
@Component({
  selector: 'app-dashboard-header',
  imports: [Icon],
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader {
  readonly exportCsv = output<void>();
  readonly uploadReceipt = output<void>();
}
