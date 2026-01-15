import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isLoggedIn:boolean = false
  constructor(
    private _router : Router
  ) { }

  ngOnInit(): void {
  }
onLogOut(){
localStorage.removeItem('token')
localStorage.removeItem('userRol')
this._router.navigate([''])
}

}
