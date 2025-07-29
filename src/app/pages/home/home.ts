import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero'; 
import { AboutComponent } from '../../components/about/about'; 
import { ProductComponent } from '../product/product'; 

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [
    HeroComponent,
    AboutComponent,
    ProductComponent // <- Isso resolve o erro de "app-product"
  ]
})
export class HomeComponent {}
