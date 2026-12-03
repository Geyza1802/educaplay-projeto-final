import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Relatorio } from '../models/relatorio.model';

@Injectable({
  providedIn: 'root'
})
export class RelatorioService {
  private apiUrl = 'http://localhost:8080/api'; // Ajusta para a porta do teu backend se necessário

  constructor(private http: HttpClient) {}

  listarPerfis(idResponsavel: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/responsaveis/${idResponsavel}/perfis`);
  }

  buscarRelatorio(idPerfil: number): Observable<Relatorio> {
    return this.http.get<Relatorio>(`${this.apiUrl}/relatorios/${idPerfil}`);
  }
}