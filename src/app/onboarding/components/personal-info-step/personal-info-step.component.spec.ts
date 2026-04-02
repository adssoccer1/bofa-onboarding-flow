import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PersonalInfoStepComponent } from './personal-info-step.component';

describe('PersonalInfoStepComponent', () => {
  let component: PersonalInfoStepComponent;
  let fixture: ComponentFixture<PersonalInfoStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PersonalInfoStepComponent],
      imports: [ReactiveFormsModule, NoopAnimationsModule, MatFormFieldModule, MatInputModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalInfoStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a form with required fields', () => {
    expect(component.personalInfoForm.get('firstName')).toBeTruthy();
    expect(component.personalInfoForm.get('lastName')).toBeTruthy();
    expect(component.personalInfoForm.get('email')).toBeTruthy();
    expect(component.personalInfoForm.get('phone')).toBeTruthy();
    expect(component.personalInfoForm.get('ssn')).toBeTruthy();
  });

  it('should be invalid when empty', () => {
    expect(component.personalInfoForm.valid).toBeFalse();
  });
});
