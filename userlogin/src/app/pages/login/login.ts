import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  name = ''
  pass = ''
  error = ''

  constructor(private auth : Auth,private router:Router){}

  login()
  {
    this.auth.login(this.name,this.pass).subscribe(user=>{
      if(user)
      {
        this.router.navigate(['dashboard']);
      }
      else{
        this.error = "WRONG USERNAME AND PASSWORD"
      }
    })
  }
}
