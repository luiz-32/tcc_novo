import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor() {}

  login(response: any): void {
    console.log("Resposta do login:", response);

    if (response) {
      // Salva token, se existir
      if (response.token) {
        localStorage.setItem('token', response.token);
      }

      // Salva o nome do usuário (tentando várias chaves possíveis)
      const nome = response.nome_usuario || response.nome || response.usuario?.nome_usuario || response.user?.nome_usuario || response.user?.nome;
      if (nome) {
        localStorage.setItem('usuarioLogado', nome);
        console.log("Usuário salvo no localStorage:", nome);
      } else {
        console.warn("⚠️ Nenhum nome de usuário encontrado na resposta.");
      }

      // ✅ Novo: salva o ID do usuário (para usar no formulário)
      const id = response.id || response.usuario?.id || response.user?.id;
      if (id) {
        localStorage.setItem('usuarioId', id.toString());
        console.log("ID do usuário salvo no localStorage:", id);
      } else {
        console.warn("⚠️ Nenhum ID de usuário encontrado na resposta.");
      }
    }
  }

  estaLogado(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuarioLogado');
    localStorage.removeItem('usuarioId'); // ✅ remove o id também
  }


  }
