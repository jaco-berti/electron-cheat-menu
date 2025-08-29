import { Component, signal } from '@angular/core';
import { settingsCards } from './settings.model';
import { CardModel } from '../../ui/card/card.model';
import { CardViewComponent } from "../card-view/card-view.component";

@Component({
  selector: 'app-settings',
  imports: [CardViewComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  cards = signal<CardModel[]>(settingsCards);
}
