import { Component, input } from '@angular/core';
import { CheckComponent } from "./check/check.component";
import { CardOption, CardOptionTypes } from './card.model';
import { RangeComponent } from './range/range.component';
import { RangeModel } from './range/range.model';
import { HotkeyComponent } from './hotkey/hotkey.component';
import { HotKeyModel } from './hotkey/hotkey.model';

@Component({
  selector: 'app-card',
  imports: [CheckComponent, RangeComponent, HotkeyComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  title = input.required<string>();
  options = input.required<CardOption[]>();

  onChangeOption(option: CardOptionTypes) {

  }

  getMinRange(option: CardOption) { return (option.option as RangeModel).min; }

  getMaxRange(option: CardOption) { return (option.option as RangeModel).max; }

  getHotkey(option: CardOption) { return (option.option as HotKeyModel).hotkey; }
}
