import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DialogService } from '../../services/dialog';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  dialogService = inject(DialogService);
  variant = input<'dark' | 'light'>('dark');
}