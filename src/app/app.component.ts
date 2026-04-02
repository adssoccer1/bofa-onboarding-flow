import { Component } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Open a New Account';
  isSubmitted = false;

  personalInfoForm = new UntypedFormGroup({
    firstName: new UntypedFormControl('', [Validators.required]),
    lastName: new UntypedFormControl('', [Validators.required]),
    email: new UntypedFormControl('', [Validators.required, Validators.email]),
    phone: new UntypedFormControl('', [Validators.required]),
    dateOfBirth: new UntypedFormControl('', [Validators.required]),
    ssn: new UntypedFormControl('', [Validators.required])
  });

  accountTypeForm = new UntypedFormGroup({
    accountType: new UntypedFormControl('', [Validators.required]),
    initialDeposit: new UntypedFormControl('', [Validators.required, Validators.min(25)])
  });

  onSubmit(): void {
    if (this.personalInfoForm.valid && this.accountTypeForm.valid) {
      this.isSubmitted = true;
    }
  }
}
