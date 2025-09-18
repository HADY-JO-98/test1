import { Component,OnInit } from '@angular/core';
import { CommonModule } from'@angular/common';
import { ParentComponent } from './parent/parent';
import { Navbar } from './navbar/navbar';
import { Footer } from "./footer/footer";
import { ProductService } from './product';
import { HttpClientModule } from '@angular/common/http';
import { routes } from './app.routes';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [CommonModule,ParentComponent, Navbar, RouterOutlet ,Footer,HttpClientModule],

})
export class AppComponent implements OnInit {
  products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getAllProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error(err)
    });
  }
}
