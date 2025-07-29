import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 👈 importa isso

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule, // 👈 importa aqui também
  ],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class ContactComponent {
  nome = '';
  email = '';
  assunto = '';
  mensagem = '';

  enviarWhatsApp() {
    const numero = '5586994054954'; // <- coloca o número da confeitaria aqui
    const texto = `*Contato pelo site:*
Nome: ${this.nome}
Email: ${this.email}
Assunto: ${this.assunto}
Mensagem: ${this.mensagem}`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  }
}
