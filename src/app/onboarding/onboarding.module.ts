import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { PersonalInfoStepComponent } from './components/personal-info-step/personal-info-step.component';
import { AccountTypeStepComponent } from './components/account-type-step/account-type-step.component';
import { ReviewStepComponent } from './components/review-step/review-step.component';

const routes: Routes = [
  {
    path: '',
    component: PersonalInfoStepComponent
  }
];

@NgModule({
  declarations: [
    PersonalInfoStepComponent,
    AccountTypeStepComponent,
    ReviewStepComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    PersonalInfoStepComponent,
    AccountTypeStepComponent,
    ReviewStepComponent
  ]
})
export class OnboardingModule { }
