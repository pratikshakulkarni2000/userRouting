import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../service/users.service';
import { Iuser } from '../../models/users';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  usersArray : Array<Iuser> = []

  constructor(
    private _userService : UsersService,
    
  ) { }

  ngOnInit(): void {
    this.fetchData()
  }

  fetchData(){
    this._userService.fetchAllUsers().subscribe({
      next : data => {
        console.log(data);
        this.usersArray = data
      }
    })
  }

}
