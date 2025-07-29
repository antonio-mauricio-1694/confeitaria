import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent} from './components/about/about';
import { ContactComponent } from './pages/contact/contact';
import { ProductComponent} from './pages/product/product';
import { ServicesComponent } from './pages/services/services';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sobre', component: AboutComponent },
  { path: 'contato', component: ContactComponent },
  { path: 'produtos', component: ProductComponent },
{ path: 'servicos', component: ServicesComponent }
];
