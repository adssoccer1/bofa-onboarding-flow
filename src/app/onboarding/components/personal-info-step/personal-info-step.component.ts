import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-personal-info-step',
  templateUrl: './personal-info-step.component.html',
  styleUrls: ['./personal-info-step.component.scss']
})
export class PersonalInfoStepComponent implements OnInit {
  personalInfoForm!: UntypedFormGroup;

  ngOnInit(): void {
    this.personalInfoForm = new UntypedFormGroup({
      firstName: new UntypedFormControl('', [Validators.required, Validators.minLength(2)]),
      lastName: new UntypedFormControl('', [Validators.required, Validators.minLength(2)]),
      email: new UntypedFormControl('', [Validators.required, Validators.email]),
      phone: new UntypedFormControl('', [Validators.required]),
      dateOfBirth: new UntypedFormControl('', [Validators.required]),
      ssn: new UntypedFormControl('', [Validators.required, Validators.pattern(/^\d{3}-\d{2}-\d{4}$/)])
    });
  }
}
