import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-inject',
  imports: [],
  templateUrl: './inject.component.html',
  styleUrl: './inject.component.css'
})
export class InjectComponent {
  isInjected = signal<boolean>(false);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  onInject() {
    this.isInjected.set(true);
    setTimeout(() => {
      this.router.navigate(['/home'], {
        relativeTo: this.route
      })
    }, 4000);
  }
}
