import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-range',
  imports: [FormsModule],
  templateUrl: './range.component.html',
  styleUrl: './range.component.css'
})
export class RangeComponent {
  id = input.required<string>();
  text = input.required<string>();
  min = input.required<number>();
  max = input.required<number>();
  value: number = 0;
  valueChange = output<number>();

  onChange() {
    this.valueChange.emit(this.value);
  }
}
