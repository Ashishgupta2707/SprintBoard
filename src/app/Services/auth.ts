import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthResponse } from '../Model/AuthResponse';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  http : HttpClient = inject(HttpClient);

  register(email: string, password:string){
    const data = {
      email: email,
      password: password,
      returnSecureToken: true
    }
    return this.http.post<AuthResponse>('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAegUbgtx8GZVegoa-em5W-xIJnF-WTSdA',data).pipe(catchError( err=> {
      let errorMessage = 'An unknown error occured';
      if(!err.error || !err.error.error){
        return throwError(()=>
          errorMessage);
      }
      switch(err.error.error.message){
        case 'EMAIL_EXISTS': 
          errorMessage = "This email already exists";
          break;
        case 'OPERATION_NOT_ALLOWED':
          errorMessage = "This operation is not allowed";
          break;
      }
      return throwError(()=>
        errorMessage
      )
    }));
  }

  login(email: string, password:string){
    const data = {
      email: email,
      password: password,
      returnSecureToken: true
    }
    return this.http.post<AuthResponse>('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAegUbgtx8GZVegoa-em5W-xIJnF-WTSdA',data);
  }
}
