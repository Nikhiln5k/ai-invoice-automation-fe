import { Component, input } from '@angular/core';
import { Icon } from '../../../../shared/ui/icon/icon';
import { DashboardMetric } from '../../models/dashboard.models';

/** KPI card: icon tile, optional trend/live indicator, label, mono value. */
@Component({
  selector: 'app-metric-card',
  imports: [Icon],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCard {
  readonly metric = input.required<DashboardMetric>();
}
