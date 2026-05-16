import { Component } from '@angular/core';
import { MemberService } from '../../services/member.service';

@Component({
  selector: 'app-add-member',
  templateUrl: './add-member.component.html'
})
export class AddMemberComponent {

  plans: any = {
    monthly: 1000,
    three: 2700,
    six: 5000,
    yearly: 9000
  };

  member: any = {
    name: '',
    email: '',
    contact: '',
    address: '',
    plan: 'monthly',
    amount: 0,
    discount: 0,
    finalAmount: 0,
    attendance: 0,
    feesPaid: true,        
    paymentMode: ''        
  };

  constructor(private memberService: MemberService) {
    this.selectPlan();
  }

  selectPlan() {
    this.member.amount = this.plans[this.member.plan];

    if (this.member.plan === 'three') this.member.discount = 5;
    else if (this.member.plan === 'six') this.member.discount = 10;
    else if (this.member.plan === 'yearly') this.member.discount = 20;
    else this.member.discount = 0;

    this.member.finalAmount =
      this.member.amount -
      (this.member.amount * this.member.discount) / 100;
  }

  add() {

    if (!this.member.paymentMode) {
      alert('Please select payment mode!');
      return;
    }

    this.memberService.addMember(this.member).subscribe(() => {
      alert('Member saved with payment!');
    });
  }
}
