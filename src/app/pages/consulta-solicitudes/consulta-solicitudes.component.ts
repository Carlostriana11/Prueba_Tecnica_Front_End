import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-consulta-solicitudes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgIf],
  templateUrl: './consulta-solicitudes.component.html',
  styleUrls: ['./consulta-solicitudes.component.css']

})
export class ConsultaSolicitudesComponent implements OnInit {

  solicitudes: any[] = [];
  filtro = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.obtenerSolicitudesProcesadas()
      .subscribe((data: any) => {
        this.solicitudes = data;
      });
  }

  get solicitudesFiltradas() {
    const f = this.filtro.toLowerCase();
    return this.solicitudes.filter(s => {
      // Aseguramos que los campos existan antes de llamar a .includes()
      const doc = (s.NumeroDocumento || '').toString().toLowerCase();
      const folio = (s.Folio || '').toString().toLowerCase();
      
      return doc.includes(f) || folio.includes(f);
    });
  }
}
