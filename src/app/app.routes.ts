import { Routes } from '@angular/router';
import { RegistroSolicitudComponent } from './pages/registro-solicitud/registro-solicitud.component';
import { ConsultaSolicitudesComponent } from './pages/consulta-solicitudes/consulta-solicitudes.component';

export const routes: Routes = [
    { path: '', component: RegistroSolicitudComponent },
    { path: 'consulta', component: ConsultaSolicitudesComponent }
];
