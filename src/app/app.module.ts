import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UsersDashComponent } from './shared/components/users-dash/users-dash.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { UserCardComponent } from './shared/components/user-card/user-card.component';
import { FairsDashComponent } from './shared/components/fairs-dash/fairs-dash.component';
import { FairsCardComponent } from './shared/components/fairs-card/fairs-card.component';
import { FairDetailsComponent } from './shared/components/fair-details/fair-details.component';
import { ProductDashComponent } from './shared/components/product-dash/product-dash.component';
import { ProdCardComponent } from './shared/components/prod-card/prod-card.component';
import { ProdFormComponent } from './shared/components/prod-form/prod-form.component';
import { AuthComponent } from './shared/components/auth/auth.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/material/material.module';
import { FormsModule } from '@angular/forms';
import { FairsComponent } from './shared/services/fairs/fairs.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    UsersDashComponent,
    UserFormComponent,
    UserCardComponent,
    FairsDashComponent,
    FairsCardComponent,
    FairDetailsComponent,
    ProductDashComponent,
    ProdCardComponent,
    ProdFormComponent,
    AuthComponent,
    FairsComponent,
    NavbarComponent,
    DashboardComponent,
    PageNotFoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule, 
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
