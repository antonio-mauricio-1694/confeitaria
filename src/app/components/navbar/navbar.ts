import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  private router = inject(Router);

  scrollTo(sectionId: string) {
    if (this.router.url !== '/') {
      // Navega até a home, espera carregar, depois scrolla
      this.router.navigateByUrl('/').then(() => {
        setTimeout(() => this.scrollToSection(sectionId), 200);
      });
    } else {
      this.scrollToSection(sectionId);
    }
  }

  private scrollToSection(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

