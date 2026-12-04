import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../../../shared/ui/icon/icon';
import { NAV_ITEMS } from './nav-items';

/**
 * Vertical 68px navigation rail (desktop) / bottom bar (mobile).
 * On desktop the label shows as a tooltip on hover/focus; on mobile it sits under the icon.
 */
@Component({
  selector: 'app-nav-rail',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './nav-rail.html',
  styleUrl: './nav-rail.scss',
})
export class NavRail {
  protected readonly navItems = NAV_ITEMS;
}
