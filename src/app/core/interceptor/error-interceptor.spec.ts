import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpContext, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { errorInterceptor, SKIP_ERROR_TOAST } from './error-interceptor';
import { ToastService } from '../service/toast-service';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let toastService: ToastService;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    toastService = TestBed.inject(ToastService);
  });

  afterEach(() => {
    httpMock.verify();
    toastService.clear();
    vi.useRealTimers();
  });

  it('should show a toast with backend BaseResponse messages on HTTP error and auto-hide after 5s', () => {
    let errored = false;
    http.post('/api/test', {}).subscribe({
      error: () => {
        errored = true;
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush(
      { succeeded: false, messages: ['Email sudah terdaftar', 'Gunakan email lain'] },
      { status: 400, statusText: 'Bad Request' },
    );

    expect(errored).toBe(true);
    expect(toastService.toasts().length).toBe(1);
    expect(toastService.toasts()[0].type).toBe('error');
    expect(toastService.toasts()[0].message).toBe('Email sudah terdaftar, Gunakan email lain');

    vi.advanceTimersByTime(5000);
    expect(toastService.toasts().length).toBe(0);
  });

  it('should show a toast on HTTP 200 when BaseResponse.succeeded is false', () => {
    http.post('/api/test', {}).subscribe();

    const req = httpMock.expectOne('/api/test');
    req.flush({ succeeded: false, messages: ['Registrasi gagal'] });

    expect(toastService.toasts().length).toBe(1);
    expect(toastService.toasts()[0].message).toBe('Registrasi gagal');
  });

  it('should suppress toast when SKIP_ERROR_TOAST context token is true', () => {
    const context = new HttpContext().set(SKIP_ERROR_TOAST, true);
    http.get('/api/test', { context }).subscribe({ error: () => undefined });

    const req = httpMock.expectOne('/api/test');
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });

    expect(toastService.toasts().length).toBe(0);
  });

  it('should show a connection error toast when status is 0', () => {
    http.get('/api/test').subscribe({ error: () => undefined });

    const req = httpMock.expectOne('/api/test');
    req.error(new ProgressEvent('error'), { status: 0, statusText: 'Unknown Error' });

    expect(toastService.toasts().length).toBe(1);
    expect(toastService.toasts()[0].message).toContain('Tidak dapat terhubung ke server');
  });
});
