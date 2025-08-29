import { Component, signal } from '@angular/core';
import { CardModel } from '../../ui/card/card.model';
import { miscCards } from './misc.model';
import { CardViewComponent } from "../card-view/card-view.component";

@Component({
  selector: 'app-misc',
  imports: [CardViewComponent],
  templateUrl: './misc.component.html',
  styleUrl: './misc.component.css'
})
export class MiscComponent {
  cards = signal<CardModel[]>(miscCards);
}
