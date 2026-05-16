import { Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  members: any[] = [];

  totalMembers = 0;
  onlineCount = 0;
  cashCount = 0;
  totalAttendance = 0;

  constructor(private memberService: MemberService) {}

  ngOnInit() {
    this.memberService.getMembers().subscribe((data: any) => {
      this.members = data;
      this.calculateCards();
    });
  }

  calculateCards() {
    this.totalMembers = this.members.length;

    this.onlineCount = this.members.filter(
      m => m.paymentMode === 'ONLINE'
    ).length;

    this.cashCount = this.members.filter(
      m => m.paymentMode === 'CASH'
    ).length;

    this.totalAttendance = this.members.reduce(
      (sum, m) => sum + (m.attendance || 0),
      0
    );
  }
}
