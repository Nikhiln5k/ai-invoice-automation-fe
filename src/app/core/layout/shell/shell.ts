import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavRail } from '../nav-rail/nav-rail';

/**
 * Application shell: nav rail + scrollable main content area.
 * Desktop: [68px rail | content]. Mobile: [content / 60px bottom bar].
 */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, NavRail],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {}
