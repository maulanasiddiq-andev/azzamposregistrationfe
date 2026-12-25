import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/service/toast-service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  protected readonly toastService = inject(ToastService);
}
