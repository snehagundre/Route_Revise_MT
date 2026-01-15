import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor(
    private _router : Router
  ) { }

  ngOnInit(): void {
  }
goToProducts(){
 this._router.navigate(['prodDash'])
}
goToUsers(){
 this._router.navigate(['usersDash'])

}
goToFairs(){
 this._router.navigate(['fairsDash'])

}
}
