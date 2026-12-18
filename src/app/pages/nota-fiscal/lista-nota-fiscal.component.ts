import { Component, ViewChild } from '@angular/core';
import { DxButtonComponent,
         DxTextBoxComponent,
         DxDataGridComponent,
         DxTemplateDirective,
         DxToastModule,
         DxDataGridModule,
         DxPopupComponent,
         DxFormComponent,
         DxFormModule
} from 'devextreme-angular';

import { Produto } from '../documentos/documentos';
import { ClienteService } from './../../shared/services/cliente.service';
import { NotaFiscalService } from '../../shared/services/notaFiscal.service';
import { ProdutoService } from '../../shared/services/produto.service';
import { CustomStore } from 'devextreme/common/data';
import { HttpErrorResponse } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import notify from 'devextreme/ui/notify';


@Component({
  imports: [
    DxButtonComponent,
    DxTextBoxComponent,
    DxDataGridComponent,
    DxToastModule,
    DxTemplateDirective,
    DxDataGridModule,
    DxPopupComponent,
    DxFormComponent,
    DxFormModule
],
  selector: 'app-lista-nota-fiscal.component',
  styleUrl: './lista-nota-fiscal.component.scss',
  templateUrl: './lista-nota-fiscal.component.html',
})
export class ListaNotaFiscalComponent {

  // Notas
  notasDataSource: CustomStore;
  popupVisivel = false;
  numeroOriginal: string | null = null;
  nota = this.criarNotaVazia();

  //Clientes
  clientesDataSource: CustomStore;

  //Produtos
  produtos: Produto[] = [];

  @ViewChild('grid') grid!: DxDataGridComponent;
  @ViewChild('formNota') form!: DxFormComponent;
  @ViewChild('gridItens') gridItens!: DxDataGridComponent;

  constructor(
    private notaFiscalService: NotaFiscalService,
    private clienteService: ClienteService,
    private produtoService: ProdutoService
  ) {
    this.notasDataSource = new CustomStore({
      key: 'numero',
      load: () => lastValueFrom(this.notaFiscalService.listar()),

      remove: async (key) => {
        const msg = await lastValueFrom(this.notaFiscalService.excluir(key));
        notify(msg, 'success', 4000);
      }
    });
    this.clientesDataSource = new CustomStore({
      key: 'codigo',
      loadMode: 'raw',
      load: () => lastValueFrom(this.clienteService.listar()),
    });
    this.produtoService.listar().subscribe((lista) => (this.produtos = lista));
  }

  private criarNotaVazia() {
    return {
      numero: '',
      codigoCliente: null as string | null,
      itens: [] as any[]
    }
  }

  abrirNovaNota(): void {
    this.nota = this.criarNotaVazia();
    this.numeroOriginal = null;
    this.popupVisivel = true;
  }

  valorUnitario = (item: any): number =>
    this.produtos.find((p) => p.codigo === item.codigoProduto)?.valorUnitario ?? 0;

  valorTotalItem = (item: any): number =>
    this.valorUnitario(item) * (item.quantidade ?? 0);

  get totalNota(): number {
    return this.nota.itens.reduce((soma, item) => soma + this.valorTotalItem(item), 0);
  }

  async salvar(): Promise<void> {
    await this.gridItens.instance.saveEditData();
    if (!this.form.instance.validate().isValid) {
      return;
    }

    if (this.nota.itens.length === 0) {
      notify('Adicione ao menos um item', 'error', 4000);
      return;
    }

    const payload = {
      numero: this.nota.numero,
      codigoCliente: this.nota.codigoCliente,
      itens: this.nota.itens,
    };

    if (this.numeroOriginal === null) {
      this.notaFiscalService.criar(payload).subscribe({
        next: (mensagem) => this.aoSalvar(mensagem),
        error: (erro) => this.aoFalhar(erro),
      });
    }
  }

  private aoSalvar(mensagem: string): void {
    notify(mensagem, 'success', 4000);
    this.popupVisivel = false;
    this.grid.instance.refresh();
  }

  private aoFalhar(erro: HttpErrorResponse): void {
    const mensagem = typeof erro.error === 'string'
    ? erro.error
    : 'Erro inesperado ao salvar nota fiscal';
    notify(mensagem, 'error', 4000);
  }
}
