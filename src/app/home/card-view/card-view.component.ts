import { Component, input } from '@angular/core';
import { CardComponent } from "../../ui/card/card.component";
import { CardModel } from '../../ui/card/card.model';

@Component({
  selector: 'app-card-view',
  imports: [CardComponent],
  templateUrl: './card-view.component.html',
  styleUrl: './card-view.component.css'
})
export class CardViewComponent {
  cards = input<CardModel[]>();
}
