import { Component, signal } from '@angular/core';
import { CardModel } from '../../ui/card/card.model';
import { visualCards } from './visual.model';
import { CardViewComponent } from "../card-view/card-view.component";

@Component({
  selector: 'app-visual',
  imports: [CardViewComponent],
  templateUrl: './visual.component.html',
  styleUrl: './visual.component.css'
})
export class VisualComponent {
  cards = signal<CardModel[]>(visualCards);
}
