import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { country } from 'src/app/shared/consts/user';
import { Iuser } from 'src/app/shared/models/users';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';
import { UsersService } from 'src/app/shared/service/users.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  couArr = country
  userForm !: FormGroup
  userId !: string
  isInEditMode : boolean = false

  constructor(
    private _userService : UsersService,
    private _router : Router,
    private _routes : ActivatedRoute,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.createUserForm()
    this.addressControl()
    this.patchData()
  }

  createUserForm(){
    this.userForm = new FormGroup({
      userName : new FormControl(null,[Validators.required]),
      userRole : new FormControl('Candidate'),
      profileDescription :  new FormControl(null,[Validators.required]),
      profileImage : new FormControl(null,[Validators.required]),
      experienceYears : new FormControl('3 to 5 Years'),
      isActive : new FormControl(null,[Validators.required]),
      skills : new FormArray([new FormControl(null,[Validators.required])]),
      address : new FormGroup({
        current : new FormGroup({
          city : new FormControl('India',[Validators.required]),
          state : new FormControl(null,[Validators.required]),
          country : new FormControl(null,[Validators.required]),
          zipcode : new FormControl(null,[Validators.required]),
        }),
        permanent : new FormGroup({
          city : new FormControl('India',[Validators.required]),
          state : new FormControl(null,[Validators.required]),
          country : new FormControl(null,[Validators.required]),
          zipcode : new FormControl(null,[Validators.required]),
        }),

      }),
      isAddressSame : new FormControl({value : null, disabled : true },[Validators.required])

     
    })
  }

  addressControl(){
    this.controls['address'].get('current')?.valueChanges.subscribe(res => {
      if(this.controls['address'].get('current')?.valid){
        this.controls['isAddressSame'].enable({emitEvent : false})
      }else{
        this.controls['isAddressSame'].disable({emitEvent : false})
        this.controls['isAddressSame'].reset()
      }
    })

    this.controls['isAddressSame'].valueChanges.subscribe(res => {
      if(res){
        let current  = this.controls['address'].get('current')?.value
        this.controls['address'].get('permanent')?.patchValue(current)
        this.controls['address'].get('permanent')?.disable({emitEvent : false})
        // this.controls['address'].get('permanent')?.reset()
      }else{
        this.controls['address'].get('permanent')?.enable({emitEvent : false})
        this.controls['address'].get('permanent')?.reset()
      }
    })
  } 

  addSkills(){
    let skillControl = new FormControl(null,[Validators.required])
    this.skillsArr.push(skillControl)
  }

  get controls() {
    return this.userForm.controls
  }

  get skillsArr(){
    return this.controls['skills'] as FormArray
  }

  onSkillsRemove(i : number){
    this.skillsArr.removeAt(i)
  }

  onUserAdd(){
    if(this.userForm.valid){
      let obj = this.userForm.getRawValue()

      this._userService.createUsers(obj).subscribe({
        next : data => {
          console.log(data);
        this._snackbar.opensnackbar('Added successfully!!!')
          this._router.navigate(['users'])
        }
      })
    }
  }


patchData() {
  this.userId = this._routes.snapshot.params['userId'];

  if (this.userId) {   // ✅ Only if ID exists
    this.isInEditMode = true;

    this._userService.fetchSingleUserId(this.userId).subscribe({
      next: data => {
        this.userForm.patchValue(data);
      }
    });
  } else {
    this.isInEditMode = false; // ✅ Add mode
  }
}

  onUpdate(){
      let obj : Iuser = {
        ...this.userForm.value,
        userId : this.userId
      }
      console.log(obj);
      
      this._userService.updateUser(obj).subscribe({
        next : data => {
          console.log(data);
          this.isInEditMode = false
          this._router.navigate(['users'])
          
          this.userForm.reset()
          this._snackbar.opensnackbar('Update successfully!!!')
        },
        error : err => {
          console.log(err);
          
        }
      })
    
  }





}













