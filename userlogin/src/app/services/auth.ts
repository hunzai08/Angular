import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private api = 'https://dummyjson.com/users';

  constructor(private http : HttpClient){}

  login(username:string,password:string)
  {
      return this.http.get<any>(this.api).pipe(
        map(res=> res.users.find((u:any)=>(
          u.username == username && u.password == password
        )),tap(user => {
          if(user)
            localStorage.setItem('user',JSON.stringify(user))
        })
      ));
  }
  logout()
  {
    localStorage.removeItem('user');
  }

  islogined()
  {
    return !!localStorage.getItem('user');
  }
}
