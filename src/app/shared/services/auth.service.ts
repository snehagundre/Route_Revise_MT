import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { IRegisterUser } from '../models/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  AUTH_URL : string = environment.AUTH_URL
  constructor(
    private _http : HttpClient
  ) { }

  register(user : IRegisterUser): Observable<any>{
    return this._http.post(`${this.AUTH_URL}/api/auth/register`, user)
  }
  login(user : IRegisterUser):Observable<any>{
   return this._http.post(`${this.AUTH_URL}/api/auth/login` , user)
  }
  saveToken(token : string){
   localStorage.setItem('token' ,  token)
  }
  saveUserRole(userRole : string){
   localStorage.setItem('userRole' ,  userRole)
   
  }
  getToken(){
    return localStorage.getItem('token')
  }
  getUserRole(){
    return localStorage.getItem('userRole')
  }
}
