import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { HeroComponent } from '../../components/hero/hero';
import { AboutComponent } from '../../components/about/about';
import { ProductComponent } from '../product/product';
import { ServicesComponent } from '../services/services';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    ProductComponent,
    ServicesComponent
  ]
})
export class HomeComponent {}
