import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { ProductComponent } from './pages/product/product';
import { ServicesComponent } from './pages/services/services';
import { ContactComponent } from './pages/contact/contact';
import { FooterComponent } from './components/footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    HeroComponent,
   ServicesComponent,
    AboutComponent,
    ProductComponent,
    ContactComponent ,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] 
})
export class App {
  protected readonly title = signal('confeitaria-app');
}
