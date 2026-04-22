import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './services/product';
import { CommonModule } from '@angular/common';
import { Users } from './services/users';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('shop');

  Products:any[] = [];
  Users:any[] = [];

  constructor(private productService:ProductService,private user:Users){}

  ngOnInit() {
    this.productService.getProducts().subscribe(res=>{
      this.Products = res.products;
      console.log(this.Products);
    })

    this.user.getUsers().subscribe(res=>{
        this.Users = res.users;
        console.log(this.Users);
    })
  }
}
