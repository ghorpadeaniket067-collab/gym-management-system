import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';   
import { AddMemberComponent } from './members/add-member/add-member.component';
import { MemberListComponent } from './members/member-list/member-list.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AttendanceComponent } from './pages/attendance/attendance.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,        
    AddMemberComponent,
    MemberListComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    AttendanceComponent,
    PaymentComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
