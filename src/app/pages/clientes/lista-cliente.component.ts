import { Component } from '@angular/core';
import { lastValueFrom } from 'rxjs';

import { DxButtonComponent,
  DxDataGridComponent,
  DxTextBoxComponent,
  DxToastModule,
  DxDataGridModule
} from 'devextreme-angular';

import { CustomStore } from 'devextreme/common/data';
import { ClienteService } from '../../shared/services/cliente.service';
import notify from 'devextreme/ui/notify';

@Component({
  imports: [
    DxButtonComponent,
    DxDataGridComponent,
    DxTextBoxComponent,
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

      insert: async (values) => {
        const msg = await lastValueFrom(this.clienteService.criar(values));
        notify(msg, 'success', 4000);
        return values;
      },

      update: async (key, values) => {
        const atual = await lastValueFrom(this.clienteService.buscarPorCodigo(key));
        const atualizado = { ...atual, ...values };
        const msg = await lastValueFrom(this.clienteService.editarCliente(key, atualizado));
        notify(msg, 'success', 4000);
        return atualizado;
      },

      remove: async (key) => {
        const msg = await lastValueFrom(this.clienteService.excluir(key));
        notify(msg, 'success', 4000);
      }

    });
  }

}
