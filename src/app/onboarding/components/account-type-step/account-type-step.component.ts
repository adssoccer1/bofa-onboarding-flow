import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

interface AccountOption {
  value: string;
  label: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-account-type-step',
  templateUrl: './account-type-step.component.html',
  styleUrls: ['./account-type-step.component.scss']
})
export class AccountTypeStepComponent implements OnInit {
  accountTypeForm!: UntypedFormGroup;

  accountOptions: AccountOption[] = [
    {
      value: 'checking',
      label: 'Advantage Banking',
      description: 'Everyday checking with no minimum balance and free online banking.',
      icon: 'account_balance'
    },
    {
      value: 'savings',
      label: 'Advantage Savings',
      description: 'Build your savings with competitive interest rates.',
      icon: 'savings'
    },
    {
      value: 'premium',
      label: 'Preferred Rewards',
      description: 'Premium banking with enhanced benefits and higher interest rates.',
      icon: 'star'
    }
  ];

  ngOnInit(): void {
    this.accountTypeForm = new UntypedFormGroup({
      accountType: new UntypedFormControl('', [Validators.required]),
      initialDeposit: new UntypedFormControl('', [Validators.required, Validators.min(25)])
    });
  }
}
