import { NgClass } from '@angular/common';
import { Component, ChangeDetectionStrategy, computed, input, signal } from '@angular/core';
import { outputFromObservable, toObservable } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-input-form',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './input-form.html',
  styleUrl: './input-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputFormComponent {
  readonly name = input<string>();
  readonly titleInput = input<string>();
  readonly valuetext = input<string>();
  readonly required = input(false);
  readonly placeholder = input<string>();
  readonly type = input<string>();
  readonly disabled = input<boolean>();
  readonly desc = input<string>();
  readonly errorMessage = input<string>();
  readonly infoIcon = input(false);
  readonly tooltipMessage = input<string>();
  readonly padding = input(true);
  readonly returnNumber = input(false);
  readonly isInputTelephone = input(false);
  readonly autoComplete = input('off');
  readonly isWa = input(false);
  readonly buttonShowPassword = input(false);
  readonly inputControl = input<FormControl>(new FormControl());

  readonly showPassword = signal(false);
  readonly isPasswordType = computed(() => this.type() === 'password');

  // Re-subscribes automatically if the parent swaps the control;
  // unsubscribes on destroy, so no manual cleanup is needed.
  readonly onValueChange = outputFromObservable(
    toObservable(this.inputControl).pipe(
      switchMap((control) => control.valueChanges),
    ),
  );

  isShowError(): boolean {
    const control = this.inputControl();
    return control.invalid && control.touched;
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }
}