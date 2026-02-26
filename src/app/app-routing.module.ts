import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './shared/userComponent/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/userComponent/user-dashboard/user-form/user-form.component';
import { UserDetailsComponent } from './shared/userComponent/user-dashboard/user-details/user-details.component';

const routes: Routes = [
  {
    path : 'users',
    component : UserDashboardComponent
  },
  {
    path : '',
    redirectTo : 'users',
    pathMatch : 'full'
  },
  {
    path : 'users/addUser',
    component : UserFormComponent
  },
  {
    path : 'users/:userId',
    component : UserDetailsComponent
  },
  {
    path : 'users/:userId/edit',
    component : UserFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
