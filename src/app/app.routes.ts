import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutComponent} from './components/about/about';
import { Contact } from './pages/contact/contact';
import { Product} from './pages/product/product';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'sobre', component: AboutComponent },
  { path: 'contato', component: Contact },
  { path: 'produtos', component: Product },

];
