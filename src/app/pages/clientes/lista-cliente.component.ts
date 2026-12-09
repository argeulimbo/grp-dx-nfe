import { Component, OnInit } from '@angular/core';
import { DxButtonComponent, DxDataGridComponent, DxTextBoxComponent, DxTemplateDirective, DxToastModule, DxDataGridModule } from 'devextreme-angular';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../shared/services/cliente.service';
import { DxiColumnComponent } from 'devextreme-angular/ui/nested';
import notify from 'devextreme/ui/notify';
import { confirm } from 'devextreme/ui/dialog';
import { HttpErrorResponse } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { CustomStore } from 'devextreme/common/data';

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
  clientes: any[] = [];

  constructor(
    private clienteService: ClienteService
  ) {
    this.clientesDataSource = new CustomStore({
      key: 'codigo',
      load: () => lastValueFrom(this.clienteService.listar()),
    });
  }

}
