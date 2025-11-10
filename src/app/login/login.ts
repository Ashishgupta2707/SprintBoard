import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../Services/auth';
import { AuthResponse } from '../Model/AuthResponse';
import { Loader } from '../utility/loader/loader';
import { Snackbar } from '../utility/snackbar/snackbar';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Loader, Snackbar],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  auth_Srv: Auth = inject(Auth);

  isLogin: boolean = true;
  isLoading: boolean = false;
  errorMessage: string = '';

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  submit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      if(this.loginForm.get('email').errors){
        this.errorMessage = 'Invalid email';
        setTimeout(()=>{
          this.errorMessage = '';
        },3000);
      }else{
        this.errorMessage = 'Invalid password';
        setTimeout(()=>{
          this.errorMessage = '';
        },3000);
      }
      return;
    }

    if (this.isLogin) {
      //login logic
      console.log('login data', this.loginForm.value);
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      console.log(email,password);
      this.isLoading = true;
      this.auth_Srv.login(email,password).subscribe({
        next: (res:AuthResponse)=>{
          console.log('login response', res);
          this.isLoading = false;
        },
        error: (err: Error)=>{
          console.log(err);
          this.isLoading = false;
        }
      })
    } else {
      //registration logic
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      console.log(email,password);
      this.isLoading = true;
      this.auth_Srv.register(email, password).subscribe({
        next: (res: AuthResponse) => {
          console.log('register response', res);
          this.isLoading = false;
        },
        error: (errMsg) => {
          console.log(errMsg);
          this.errorMessage = errMsg;
          this.hideSnackbar();
          this.isLoading = false;
        },
      });
    }
  }

  hideSnackbar(){
    setTimeout(()=>{
      this.errorMessage = null;
    },3000);
  }
}
