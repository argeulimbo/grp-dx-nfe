import { Component } from '@angular/core';

import { DxButtonComponent,
         DxDataGridComponent,
         DxTextBoxComponent,
         DxToastModule,
         DxDataGridModule } from 'devextreme-angular';

import { CustomStore } from 'devextreme/common/data';
import { ProdutoService } from '../../shared/services/produto.service';
import { lastValueFrom } from 'rxjs';
import notify from 'devextreme/ui/notify';

@Component({
  imports: [
    DxButtonComponent,
    DxDataGridComponent,
    DxTextBoxComponent,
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

      insert: async (values) => {
        const msg = await lastValueFrom(this.produtoService.criar(values));
        notify(msg, 'success', 4000);
        return values;
      },

      update: async (key, values) => {
        const atual = await lastValueFrom(this.produtoService.buscarPorCodigo(key));
        const atualizado = { ...atual, ...values };
        const msg = await lastValueFrom(this.produtoService.editarProduto(key, atualizado));
        notify(msg, 'success', 4000);
        return atualizado;
      },

      remove: async (key) => {
        const msg = await lastValueFrom(this.produtoService.excluir(key));
        notify(msg, 'success', 4000);
      }

    });
  }
}
