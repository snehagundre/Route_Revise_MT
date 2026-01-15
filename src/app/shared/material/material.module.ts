import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'
import {MatCardModule} from '@angular/material/card'
import {MatSnackBarModule} from '@angular/material/snack-bar'


const matArr = [MatButtonModule,MatIconModule,MatCardModule,MatSnackBarModule]
@NgModule({
  declarations: [],
  imports: [
     ...matArr
  ],
  exports:[...matArr]
})
export class MaterialModule { }
