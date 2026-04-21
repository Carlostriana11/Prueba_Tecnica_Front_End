import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registro-solicitud',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './registro-solicitud.component.html',
  styleUrls: ['./registro-solicitud.component.css']
})
export class RegistroSolicitudComponent {

  numeroDocumento = '';
  tipoBeneficio = '';
  beneficiario: any = null;
  mensaje = '';

  tipos = ['Alimentario', 'Educativo', 'Vivienda'];

  constructor(private api: ApiService) {}

  // 🔍 LOOKUP REAL (BACKEND)
  buscar() {
    this.api.buscarBeneficiario(this.numeroDocumento)
      .subscribe({
        next: (data) => {
          this.beneficiario = data;
          this.mensaje = '✅ Beneficiario encontrado';
        },
        error: () => {
          this.beneficiario = null;
          this.mensaje = '❌ Beneficiario no encontrado';
        }
      });
  }

  enviarSolicitud() {
      const contextoEnvio = {
        documentoValido: this.numeroDocumento.trim().length > 0,
        beneficiarioExiste: this.beneficiario !== null,
        tipoSeleccionado: this.tipoBeneficio !== ''
      };

      if (!contextoEnvio.documentoValido) {
        this.mensaje = '⚠️ El documento es obligatorio';
        return;
      }

      if (!contextoEnvio.beneficiarioExiste) {
        this.mensaje = '⚠️ Debe buscar y validar un beneficiario primero';
        return;
      }

      if (!contextoEnvio.tipoSeleccionado) {
        this.mensaje = '⚠️ Seleccione un tipo de beneficio';
        return;
      }

      const datosParaBackend = {
        NumeroDocumento: this.beneficiario.NumeroDocumento, 
        TipoBeneficio: this.tipoBeneficio
      };

      this.api.crearSolicitud(datosParaBackend).subscribe({
        next: (res: any) => {
          this.mensaje = `✅ Éxito: Solicitud ${res.folio} creada correctamente`;
          this.limpiarFormulario();
        },
        error: (err) => {
          this.mensaje = '❌ Falló el registro de la solicitud';
          console.error('Error en el servidor:', err);
        }
      });
  }

  private limpiarFormulario() {
    this.numeroDocumento = '';
    this.tipoBeneficio = '';
    this.beneficiario = null;
  }
}
