import { Component, signal } from '@angular/core';
import { aimbotCards } from './aimbot.model';
import { CardModel } from '../../ui/card/card.model';
import { CardViewComponent } from "../card-view/card-view.component";

@Component({
  selector: 'app-aimbot',
  imports: [CardViewComponent],
  templateUrl: './aimbot.component.html',
  styleUrl: './aimbot.component.css'
})
export class AimbotComponent {
  cards = signal<CardModel[]>(aimbotCards);
}
