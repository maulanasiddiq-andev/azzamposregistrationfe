import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  readonly label = input<string>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly fullWidth = input(false);
  readonly showIconOnly = input(false);
  readonly size = input<'sm' | 'md' | 'lg' | string>('md');
  readonly fillButton = input<string>('primary');
  readonly fillBorder = input<string>();
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly loadingLabel = input<string>();
  readonly iconShow = input(false);
  readonly iconName = input<string>();
  readonly isWa = input(false);
  readonly pill = input(false);

  protected readonly fillClass = computed(() => `ui-btn--${this.fillButton() || 'primary'}`);
  protected readonly sizeClass = computed(() => `ui-btn--${this.size() || 'md'}`);
  protected readonly displayLabel = computed(() =>
    this.loading() && this.loadingLabel() ? this.loadingLabel() : this.label(),
  );
}
