import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  @ViewChild('LogInForm') LogInForm !: NgForm;
  @ViewChild('LogInForm') signUpForm !: NgForm;
  constructor(
   private  _authService : AuthService ,
   private _snackBar : SnackbarService ,
   private _router : Router
  ) { }
  AllredyHasAccount : boolean = false
  ngOnInit(): void {
  }
 onLogIn(){
   if(this.LogInForm.valid){
     let userDetails = this.LogInForm.value
   // api call to login which is present in auth service
     this._authService.login(userDetails).subscribe({
      next:data=>{
         this._snackBar.open(data.messege);
         this._authService.saveToken(data.token);
         this._authService.saveUserRole(data.userRole);
         this._router.navigate(['home'])
      },
      error:err=>{
        this._snackBar.open(err.error.messege || err.error.error)
      }
    })
    }

 }
 onSignUp(){
   if(this.LogInForm.valid){
     let userDetails = this.signUpForm.value
     // api call to signup  
     this._authService.register(userDetails).subscribe({
      next:data=>{
         this._snackBar.open(data.messege)

      },
      error:err=>{
        this._snackBar.open(err.error.messege || err.error.error)
      }
    })
   }
  
   
 }
}
