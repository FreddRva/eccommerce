import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderMenu } from '../header-menu/header-menu';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderMenu],
  template: ` <mat-toolbar class="w-full py-2 elevated bg-red-500">
    <div class="max-w-[1200px] mx-auto w-full flex items-center justify-between">
      <span>
        Menu Principal
      </span>
      <app-header-menu/>
    </div>
  </mat-toolbar>`,
  styles: ``,
})
export class Header {}
