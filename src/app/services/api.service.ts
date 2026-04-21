import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 🧠 Interfaces (IMPORTANTE para evitar errores TS)
export interface Beneficiario {
  IdBeneficiario: number;
  NombreCompleto: string;
  NumeroDocumento: string;
  FechaNacimiento: string;
  Estrato: number;
  IngresosMensuales: number;
  NucleoFamiliar: number;
}

export interface Solicitud {
  IdSolicitud: number;
  IdBeneficiario: number;
  TipoBeneficio: string;
  Estado: string;
  ScoreElegibilidad: number;
  Folio: string;
  FechaRespuesta: string;
  Procesado: boolean;
  MotivoDecision: string;
  NumeroDocumento?: string;
  NombreCompleto?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // buscar beneficiario
  buscarBeneficiario(documento: string): Observable<Beneficiario> {
    return this.http.get<Beneficiario>(
      `${this.baseUrl}/beneficiarios/${documento}`
    );
  }

  // crear solicitud 
  crearSolicitud(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/solicitudes`, data);
  }

  // evaluar solicitud
  evaluarSolicitud(solicitudId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/beneficio/evaluar`, {
      solicitudId
    });
  }

  // solicitudes procesadas 
  obtenerSolicitudesProcesadas(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(
      `${this.baseUrl}/solicitudes/procesadas`
    );
  }

  // todas las solicitudes
  obtenerSolicitudes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(
      `${this.baseUrl}/solicitudes`
    );
  }
}
