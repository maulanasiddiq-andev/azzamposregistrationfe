import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectSubscriptionPlan } from './select-subscription-plan';

describe('SelectSubscriptionPlan', () => {
  let component: SelectSubscriptionPlan;
  let fixture: ComponentFixture<SelectSubscriptionPlan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectSubscriptionPlan],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectSubscriptionPlan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
