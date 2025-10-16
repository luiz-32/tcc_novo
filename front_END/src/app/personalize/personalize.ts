// src/app/personalize/personalize.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-personalize',
  standalone: true,
  imports: [CommonModule, HttpClientModule,FormsModule],
  templateUrl: './personalize.html',
  styleUrls: ['./personalize.css']
})
export class PersonalizeComponent {
  form = {
    intolerante_lactose: false,
    vegetariano: false,
    vegano: false,
    ovolactovegetariano: false
  };

  constructor(private http: HttpClient) {}

  enviarFormulario() {
    const usuarioId = localStorage.getItem('usuarioId'); // ou use o id salvo no login
    this.http.post(`http://localhost:3000/respostas/${usuarioId}`, this.form)
      .subscribe(() => alert("Respostas enviadas com sucesso!"));
  }
}
