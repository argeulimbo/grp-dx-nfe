import { Component } from '@angular/core';
import { lastValueFrom } from 'rxjs';

import { DxButtonComponent,
  DxDataGridComponent,
  DxTextBoxComponent,
  DxToastModule,
  DxDataGridModule
} from 'devextreme-angular';

import { CustomStore } from 'devextreme/common/data';
import { DxiColumnComponent } from 'devextreme-angular/ui/nested';
import { ClienteService } from '../../shared/services/cliente.service';

@Component({
  imports: [
    DxButtonComponent,
    DxDataGridComponent,
    DxTextBoxComponent,
    DxiColumnComponent,
    DxToastModule,
    DxDataGridModule
],
  selector: 'app-lista-cliente.component',
  styleUrl: './lista-cliente.component.scss',
  templateUrl: './lista-cliente.component.html',
})
export class ListaClienteComponent {

  clientesDataSource: CustomStore;

  constructor(
    private clienteService: ClienteService
  ) {
    this.clientesDataSource = new CustomStore({
      key: 'codigo',
      load: () => lastValueFrom(this.clienteService.listar()),
    });
  }

}
