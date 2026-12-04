import { Component, inject } from '@angular/core';
import { DashboardStore } from '../../data-access/dashboard-store';
import { DashboardHeader } from '../../components/dashboard-header/dashboard-header';
import { MetricCard } from '../../components/metric-card/metric-card';
import { TopCategoryCard } from '../../components/top-category-card/top-category-card';
import { RecentExtractionsTable } from '../../components/recent-extractions-table/recent-extractions-table';

/**
 * Routed container for /dashboard.
 * Owns data access; child components are presentational (inputs/outputs only).
 *
 * Layout (from design):
 *  ┌ header: eyebrow + "Overview" title ............ [Search] [Upload Receipt] ┐
 *  ├ metrics bento: 3 cols (md+) ─ Total Spend │ Pending Review │ Top Category (dark) ┤
 *  └ Recent Extractions table (flex-1, min-h 400px) ──────────────────────────────┘
 */
@Component({
  selector: 'app-dashboard-page',
  imports: [DashboardHeader, MetricCard, TopCategoryCard, RecentExtractionsTable],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage {
  protected readonly store = inject(DashboardStore);
}
