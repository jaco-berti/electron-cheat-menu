import { Component, effect, input, output, signal } from '@angular/core';
import { CheckModel } from './check.model';

@Component({
  selector: 'app-check',
  imports: [],
  templateUrl: './check.component.html',
  styleUrl: './check.component.css'
})
export class CheckComponent {
  id = input.required<string>();
  text = input.required<string>();
  checked = signal<boolean>(false);
  isChecked = output<CheckModel>();

  onChecked() {
    this.checked.set(!this.checked());
    this.isChecked.emit({
      id: this.id(),
      text: this.text(),
      checked: this.checked()
    });
  }
}
