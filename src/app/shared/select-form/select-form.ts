import { NgClass } from '@angular/common';
import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { outputFromObservable, toObservable } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map, switchMap } from 'rxjs';

@Component({
  selector: 'app-select-form',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './select-form.html',
  styleUrl: './select-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectFormComponent<T extends object = Record<string, unknown>> {
  readonly name = input<string>();
  readonly titleInput = input<string>();
  readonly valuetext = input<string>();
  readonly required = input(false);
  readonly placeholder = input('Select an option');
  readonly disabled = input<boolean>();
  readonly desc = input<string>();
  readonly errorMessage = input<string>();
  readonly padding = input(true);
  readonly isWa = input(false);
  readonly inputControl = input<FormControl>(new FormControl(null));

  readonly options = input<T[]>([]);
  readonly bindLabel = input(''); // key used for the displayed text
  readonly bindValue = input(''); // key used as the control value

  // Emits the full selected option object (or null if nothing matches).
  readonly selectionChange = outputFromObservable(
    toObservable(this.inputControl).pipe(
      switchMap((control) => control.valueChanges),
      map((value) => this.findOption(value)),
    ),
  );

  getLabel(option: T): string {
    return String((option as Record<string, unknown>)[this.bindLabel()] ?? '');
  }

  getValue(option: T): unknown {
    return (option as Record<string, unknown>)[this.bindValue()];
  }

  isShowError(): boolean {
    const control = this.inputControl();
    return control.invalid && control.touched;
  }

  private findOption(value: unknown): T | null {
    return this.options().find((o) => this.getValue(o) === value) ?? null;
  }
}