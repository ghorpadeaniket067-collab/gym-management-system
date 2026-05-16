import { Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member.service';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html'
})
export class AttendanceComponent implements OnInit {

  members: any[] = [];

  constructor(private memberService: MemberService) {}

  ngOnInit() {
    this.loadMembers();
  }

  loadMembers() {
    this.memberService.getMembers().subscribe((data: any) => {
      this.members = data;
    });
  }

  markPresent(m: any) {

    const newAttendance = m.attendance + 1;

    this.memberService
      .updateAttendance(m._id, newAttendance)
      .subscribe(() => {

        
        m.attendance = newAttendance;

      });
  }
}
