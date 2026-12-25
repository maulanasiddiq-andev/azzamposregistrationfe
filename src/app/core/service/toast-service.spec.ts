import { TestBed } from '@angular/core/testing';
import { DEFAULT_TOAST_DURATION, ToastService } from './toast-service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToastService);
  });

  afterEach(() => {
    service.clear();
    vi.useRealTimers();
  });

  it('should add an error toast and remove it after 5 seconds', () => {
    service.error('Gagal menyimpan data');
    expect(service.toasts().length).toBe(1);
    expect(service.toasts()[0].type).toBe('error');
    expect(service.toasts()[0].message).toBe('Gagal menyimpan data');
    expect(service.toasts()[0].duration).toBe(DEFAULT_TOAST_DURATION);

    vi.advanceTimersByTime(4999);
    expect(service.toasts().length).toBe(1);

    vi.advanceTimersByTime(1);
    expect(service.toasts().length).toBe(0);
  });

  it('should dismiss a toast manually', () => {
    const id = service.error('Error');
    expect(service.toasts().length).toBe(1);

    service.dismiss(id);
    expect(service.toasts().length).toBe(0);
  });
});
