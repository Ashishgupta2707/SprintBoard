
import { HttpResponse, HttpInterceptorFn } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap , catchError, finalize} from 'rxjs/operators';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
// import { LoaderService } from '../service/loader.service';

export const authInterceptor: HttpInterceptorFn = (request, next) =>{
  const router = inject(Router);
  // const loader = inject(LoaderService);
  console.log('request', request);

  const token = localStorage.getItem('token');
  if (token) {
    request = request.clone({
      setHeaders: {
        // Authorization: `Bearer ${token}`
        auth : token
      }
    });
  }
  // loader.show();
  return next(request).pipe(
    tap((event) => {
      if(event instanceof HttpResponse) {
        console.log('Response received:', event.status);
      }
    })
    // ,
    // catchError((err: HttpErrorResponse) => {
    //   console.log(' Error', err);
    //   if(err.status === 401) {
    //     // localStorage.removeItem('token');
    //     // router.navigate(['/login']);
    //     console.log('Unauthorized');
    //   }
    //   return throwError(() => err);
    // }),
    // finalize(() => {
    //   // loader.hide();
    // })
  );
}
