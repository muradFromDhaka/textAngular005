import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UserComponent } from './user.component';
import { UserHomeComponent } from './components/user-home/user-home.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { UserNavComponent } from './components/user-nav/user-nav.component';


@NgModule({
  declarations: [
    UserComponent,
    UserHomeComponent,
    UserDashboardComponent,
    UserNavComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule
  ]
})
export class UserModule { }
