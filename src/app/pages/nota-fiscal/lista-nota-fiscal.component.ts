import { Component } from '@angular/core';

import { DxButtonComponent,
         DxTextBoxComponent,
         DxDataGridComponent,
         DxTemplateDirective,
         DxToastModule,
         DxDataGridModule
        } from 'devextreme-angular';

import { DxiColumnComponent } from 'devextreme-angular/ui/nested';
import { NotaFiscalService } from '../../shared/services/notaFiscal.service';
import { CustomStore } from 'devextreme/common/data';
import { lastValueFrom } from 'rxjs';

@Component({
  imports: [
    DxButtonComponent,
    DxTextBoxComponent,
    DxDataGridComponent,
    DxiColumnComponent,
    DxToastModule,
    DxTemplateDirective,
    DxDataGridModule
],
  selector: 'app-lista-nota-fiscal.component',
  styleUrl: './lista-nota-fiscal.component.scss',
  templateUrl: './lista-nota-fiscal.component.html',
})
export class ListaNotaFiscalComponent {

  notasDataSource: CustomStore;

  constructor(
    private notaFiscalService: NotaFiscalService,
  ) {
    this.notasDataSource = new CustomStore({
      key: 'numero',
      load: () => lastValueFrom(this.notaFiscalService.listar()),
    });
  }

}
