import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _matSnackBAr : MatSnackBar
  ) { }
  open(msg : string){
   this._matSnackBAr.open(msg,'close',{
    duration:2500,
    horizontalPosition:'end',
    verticalPosition:'bottom'
   })
  }
}
