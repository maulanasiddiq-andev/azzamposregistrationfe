import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { Registration } from './registration';

describe('Registration', () => {
  let component: Registration;
  let fixture: ComponentFixture<Registration>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Registration],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Registration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate email is required', () => {
    const email = component.form.controls.email;
    email.setValue('');
    expect(email.valid).toBe(false);
    expect(component.emailErrorMessage).toBe('Isi email bisnis terlebih dahulu');
  });

  it('should reject invalid email formats', () => {
    const email = component.form.controls.email;

    for (const value of ['invalid', 'user@', 'user@domain', 'user@domain.c', 'user name@domain.com']) {
      email.setValue(value);
      expect(email.valid).toBe(false);
      expect(component.emailErrorMessage).toBe('Format email tidak valid');
    }
  });

  it('should accept valid email formats', () => {
    const email = component.form.controls.email;

    for (const value of ['user@example.com', 'user.name+tag@sub.domain.co.id']) {
      email.setValue(value);
      expect(email.valid).toBe(true);
      expect(component.emailErrorMessage).toBe('');
    }
  });
});
