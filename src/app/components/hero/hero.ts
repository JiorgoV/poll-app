import { Component, inject } from '@angular/core';
import { DialogService } from '../../services/dialog';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  dialogService = inject(DialogService)
}
