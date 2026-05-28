import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

api = 'https://gym-management-system-39g5.onrender.com/members';
  constructor(private http: HttpClient) {}

  getMembers() {
    return this.http.get(this.api);
  }

  addMember(member: any) {
    return this.http.post(this.api, member);
  }

  deleteMember(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }

  //  UPDATE ATTENDANCE
  updateAttendance(id: string, attendance: number) {
    return this.http.put(
      `${this.api}/attendance/${id}`,
      { attendance }
    );
  }
}
