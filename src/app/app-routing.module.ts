import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { UsersDashComponent } from './shared/components/users-dash/users-dash.component';
import { FairsCardComponent } from './shared/components/fairs-card/fairs-card.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { ProductDashComponent } from './shared/components/product-dash/product-dash.component';
import { AuthComponent } from './shared/components/auth/auth.component';

const routes: Routes = [

  // {
  //  path: '',
  //  redirectTo : 'home',
  //  pathMatch : 'full'
  // },
  {
    path : '',
    component:AuthComponent
  },
  {
    path : 'home',
    component: DashboardComponent
  },
  {
    path : 'usersDash',
    component : UsersDashComponent
  },
  {
    path : 'prodDash',
    component: ProductDashComponent
  },
  {
    path : 'fairsDash',
    component : FairsCardComponent
  },
  {
    path : 'page-not-found',
    component : PageNotFoundComponent
  }, 
  {
    path : '**',
    component : PageNotFoundComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
