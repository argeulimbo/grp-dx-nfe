import { Component } from '@angular/core';

import { DxButtonComponent,
         DxDataGridComponent,
         DxTextBoxComponent,
         DxToastModule,
         DxDataGridModule } from 'devextreme-angular';

import { CustomStore } from 'devextreme/common/data';
import { ProdutoService } from '../../shared/services/produto.service';
import { DxiColumnComponent } from 'devextreme-angular/ui/nested';
import { lastValueFrom } from 'rxjs';

@Component({
  imports: [
    DxButtonComponent,
    DxDataGridComponent,
    DxTextBoxComponent,
    DxiColumnComponent,
    DxToastModule,
    DxDataGridModule
],
  selector: 'app-lista-produto.component',
  styleUrl: './lista-produto.component.scss',
  templateUrl: './lista-produto.component.html',
})
export class ListaProdutoComponent {

  produtosDataSource: CustomStore;

  constructor(
    private produtoService: ProdutoService,
  ) {
    this.produtosDataSource = new CustomStore({
      key: 'codigo',
      load: () => lastValueFrom(this.produtoService.listar()),
    });
  }
}
