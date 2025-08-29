import { Component, computed, Input, input, signal } from '@angular/core';

@Component({
  selector: 'app-hotkey',
  imports: [],
  templateUrl: './hotkey.component.html',
  styleUrl: './hotkey.component.css'
})
export class HotkeyComponent {
  id = input<string>();
  text = input<string>();
  _hotkey = signal<string>('Not set');

  @Input({ required: true }) set hotkey(value: string) {
    this._hotkey.set(value);
  }

  get hotkey() { return this._hotkey(); }

  onClick() {
    this._hotkey.set("Press key");

    const handler = (event: KeyboardEvent | MouseEvent) => {
      try {
        this._hotkey.set((event as KeyboardEvent).key);
      } catch (error) {
        let buttonKey: string;

        switch((event as MouseEvent).button) {
          case 0:
            buttonKey = 'Mouse left';
            break;
          case 1:
            buttonKey = 'Mouse middle';
            break;
          case 2:
            buttonKey = 'Mouse right';
            break;
          default:
            buttonKey = 'Not set';
            break;
        }

        this._hotkey.set(buttonKey);
      }
      document.removeEventListener('keypress', handler);
    };

    document.addEventListener('keypress', handler);
  }
}
