import { Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member.service';

@Component({
  selector: 'app-member-list',
  templateUrl: './member-list.component.html'
})
export class MemberListComponent implements OnInit {

  members: any[] = [];

  constructor(private memberService: MemberService) {}

  ngOnInit() {
    this.memberService.getMembers().subscribe((data: any) => {
      this.members = data;
    });
  }

  markPresent(m: any) {
    m.attendance++;
    // future: backend update
  }

  delete(id: string) {
    this.memberService.deleteMember(id).subscribe(() => {
      this.members = this.members.filter(m => m._id !== id);
    });
  }
}
