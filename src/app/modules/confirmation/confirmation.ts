import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button/button';

@Component({
  imports: [ButtonComponent],
  selector: 'app-confirmation',
  styleUrl: './confirmation.scss',
  templateUrl: './confirmation.html',
})
export class Confirmation implements OnInit {
  readonly #router = inject(Router);
  readonly #navEmail = this.#extractEmail(this.#router.currentNavigation()?.extras.state);

  readonly email = signal<string>('');

  ngOnInit(): void {
    const email = this.#navEmail || this.#extractEmail(window.history.state);
    if (email) {
      this.email.set(email);
    }
  }

  goToRegistration(): void {
    this.#router.navigate(['/registration'], {
      replaceUrl: true,
      state: { disableBack: true },
    });
  }

  #extractEmail(state: unknown): string {
    if (!state || typeof state !== 'object') return '';
    const email = (state as Record<string, unknown>)['email'];
    return typeof email === 'string' ? email : '';
  }
}
