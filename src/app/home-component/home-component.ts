import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {CreditosComponent} from '../creditos-component/creditos-component';

@Component({
  imports: [FormsModule, CreditosComponent],
  selector: 'app-home-component',
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {
  protected dataReceita: string = '';
  protected resultado: string = '';

  private readonly prazoReceitaDias = 180;

  protected calcularValidadePopular(): void {
    if (!this.dataReceita) {
      this.resultado = 'Informe a data da receita.';
      return;
    }

    const [ano, mes, dia] = this.dataReceita.split('-').map(Number);
    const dataEmissao = new Date(ano, mes - 1, dia);

    const dataValidade = new Date(dataEmissao);
    dataValidade.setDate(dataValidade.getDate() + this.prazoReceitaDias);

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    dataValidade.setHours(0, 0, 0, 0);

    const validadeFormatada = dataValidade.toLocaleDateString('pt-BR');

    if (hoje <= dataValidade) {
      this.resultado = `Receita válida até ${validadeFormatada}.`;
    } else {
      this.resultado = `Receita vencida em ${validadeFormatada}. O paciente precisa de uma nova receita.`;
    }
  }
}
