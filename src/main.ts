import { bootstrapApplication } from '@angular/platform-browser';
import { Home } from './app/pages/home/home'; // caminho real do HomeComponent
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(Home, {
  providers: [provideRouter(routes)],
});
