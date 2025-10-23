import { Injectable } from '@angular/core';
import { Projeto } from '../models/projeto';

@Injectable({ providedIn: 'root' })
export class ProjetosService {
  private projetos: Projeto[] = [
    {
      id: 1, descricao: 'SolarLink é um serviço desenvolvido que visa fazer a mediação entre fornecedores de energia solar e clientes interessados em adquirir o produto',
      dataInicio: new Date(2025, 2, 1), dataFim: new Date(2025, 6, 31 )
    },
    {
      id: 2, descricao: 'AcquaMonitor serve como um app que monitora o consumo de água em uma residência com finalidade de demonstrar padrões e ajudar na economia familiar',
      dataInicio: new Date(2024, 8, 1), dataFim: new Date(2024, 12, 20)
    },
    {
      id: 3, descricao: 'O site Vias e Vozes permite a participação da comunidade na criação de tickets que são postados no portal com pedidos de melhorias urbanísticas estruturais, entre outros problemas. Funciona como o Reclame Aqui de um município para chamar a atenção do poder público para reclamações dos munícipes.',
      dataInicio: new Date(2024, 2, 1), dataFim: new Date(2024, 6, 31)
    }
  ];

  listar(): Projeto[] {
    return [...this.projetos];
  }

  inserir(projeto: Omit<Projeto, 'id'>): Projeto {
    const id = this.proximaId();
    const novo: Projeto = { id, ...projeto };
    this.projetos.push(novo);
    return novo;
  }

  private proximaId(): number {
    return this.projetos.length ? Math.max(...this.projetos.map(p => p.id)) + 1 : 1;
  }
}

export type { Projeto };
