import { Routes } from '@angular/router';

import { HomePageComponent } from './pages/home-page/home-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { SignupPageComponent } from './pages/signup-page/signup-page.component';
import { VendorRegisterPageComponent } from './pages/vendor-register-page/vendor-register-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'A2Z Shaadi | Wedding Vendors Marketplace'
  },
  {
    path: 'login',
    component: LoginPageComponent,
    title: 'Login | A2Z Shaadi'
  },
  {
    path: 'signup',
    component: SignupPageComponent,
    title: 'Create Account | A2Z Shaadi'
  },
  {
    path: 'vendor-register',
    component: VendorRegisterPageComponent,
    title: 'Vendor Registration | A2Z Shaadi'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
