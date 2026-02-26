import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/models/users';
import { UsersService } from 'src/app/shared/service/users.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {

  userId !: string  //id
  users !: Iuser    // object(1)

  constructor(
    private _router : Router,
    private _routes : ActivatedRoute,
    private _userService : UsersService,
    private _dialog : MatDialog,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchSingleId()
  }

  fetchSingleId(){
    this.userId = this._routes.snapshot.params['userId']

    this._userService.fetchSingleUserId(this.userId).subscribe({
      next : data => {
        console.log(data);
        this.users = data
      }
    })
  }


  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this user's information?`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.afterClosed().pipe(
      filter(res => {
        return res === true
      }),
      switchMap(() => {
        return this._userService.removeUser(this.userId)
      })
    )
    .subscribe({
      next : data => {
        console.log(data);
        this._snackbar.opensnackbar('Added successfully!!!')
        this._router.navigate(['users'])
      },
      error : err => {
        console.log(err)
      }
    })
  }
  

}
