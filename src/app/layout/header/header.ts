import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderMenu } from '../header-menu/header-menu';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderMenu, MatIconButton, MatIcon],
  template: ` <mat-toolbar class="w-full py-2 elevated bg-red-400">
    <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
      <button matIconButton>
        <mat-icon> menu </mat-icon>
      </button>
      <span> Menu Principal </span>
      <app-header-menu />
    </div>
  </mat-toolbar>`,
  styles: ``,
})
export class Header {}
