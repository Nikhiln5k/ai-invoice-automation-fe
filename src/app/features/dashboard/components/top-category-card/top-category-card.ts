import { Component, input } from '@angular/core';
import { Icon } from '../../../../shared/ui/icon/icon';
import { TopCategory } from '../../models/dashboard.models';

/** Dark highlight card showing the top spend category and its share. */
@Component({
  selector: 'app-top-category-card',
  imports: [Icon],
  templateUrl: './top-category-card.html',
  styleUrl: './top-category-card.scss',
})
export class TopCategoryCard {
  readonly category = input.required<TopCategory>();
}
