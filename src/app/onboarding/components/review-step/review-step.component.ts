import { Component, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-review-step',
  templateUrl: './review-step.component.html',
  styleUrls: ['./review-step.component.scss']
})
export class ReviewStepComponent {
  @Input() personalInfoForm!: UntypedFormGroup;
  @Input() accountTypeForm!: UntypedFormGroup;

  getAccountLabel(type: string): string {
    switch (type) {
      case 'checking': return 'Advantage Banking';
      case 'savings': return 'Advantage Savings';
      case 'premium': return 'Preferred Rewards';
      default: return type;
    }
  }
}
