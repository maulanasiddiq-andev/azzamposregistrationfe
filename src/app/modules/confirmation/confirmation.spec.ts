import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Confirmation } from './confirmation';

describe('Confirmation', () => {
  let component: Confirmation;
  let fixture: ComponentFixture<Confirmation>;
  let router: Router;

  beforeEach(async () => {
    window.history.replaceState({ email: 'bisnis@inovasy.id' }, '');

    await TestBed.configureTestingModule({
      imports: [Confirmation],
      providers: [provideRouter([])],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Confirmation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    window.history.replaceState({}, '');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display thank you, email check message, and passed email', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Terima Kasih');
    expect(text).toContain('periksa email');
    expect(text).toContain('bisnis@inovasy.id');
  });

  it('should navigate to registration replacing history and disabling back navigation', () => {
    const navigateSpy = vi.spyOn(router, 'navigate');
    component.goToRegistration();
    expect(navigateSpy).toHaveBeenCalledWith(['/registration'], {
      replaceUrl: true,
      state: { disableBack: true },
    });
  });
});
