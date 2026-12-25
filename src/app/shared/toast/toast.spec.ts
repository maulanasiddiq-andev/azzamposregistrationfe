import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast';
import { ToastService } from '../../core/service/toast-service';

describe('ToastComponent', () => {
  let fixture: ComponentFixture<ToastComponent>;
  let toastService: ToastService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent],
    }).compileComponents();

    toastService = TestBed.inject(ToastService);
    fixture = TestBed.createComponent(ToastComponent);
    await fixture.whenStable();
  });

  afterEach(() => {
    toastService.clear();
  });

  it('should render active toast and dismiss on close button click', async () => {
    toastService.error('Gagal memuat paket');
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Terjadi Kesalahan');
    expect(text).toContain('Gagal memuat paket');

    const closeBtn = fixture.nativeElement.querySelector('.ui-toast__close') as HTMLButtonElement;
    closeBtn.click();
    fixture.detectChanges();

    expect(toastService.toasts().length).toBe(0);
    expect(fixture.nativeElement.querySelector('.ui-toast')).toBeNull();
  });
});
