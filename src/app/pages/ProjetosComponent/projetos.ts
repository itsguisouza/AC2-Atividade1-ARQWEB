import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-projetos',
  imports: [],
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class Projetos implements OnInit {
  projetos: Projetos[] = [];
  novaDescricao: string = '';
  mensagem: string = '';
  novadataInicio: any;
  novadataFim: any;

  constructor(private projetosService: Projetos) {}

  ngOnInit(): void {
    this.carregarProjetos();
  }

  carregarProjetos(): void {
    this.projetos = this.projetosService.listar();
  }
  listar(): Projetos[] {
    throw new Error('Method not implemented.');
  }

  inserirProjeto(): void {
    if (!this.novaDescricao.trim()) {
      this.mensagem = 'Descrição é obrigatória.';
      return;
    }

    const criado = this.projetosService.inserir({
      descricao: this.novaDescricao.trim(),
      dataInicio: this.novadataInicio.trim(),
      dataFim: this.novadataFim.trim()
    });

    this.mensagem = `Projeto "${criado.Descrição}" inserido com sucesso (ID ${criado.id}).`;
    this.novaDescricao = '';
    this.carregarProjetos();
  }
  inserir(arg0: { descricao: string; dataInicio: any; dataFim: any; }) {
    throw new Error('Method not implemented.');
  }
}
 {

}
