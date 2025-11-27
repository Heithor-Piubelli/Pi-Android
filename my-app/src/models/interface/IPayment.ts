export interface IPayment{
    id_tabela?:number;
    id_pagamentos: string;
    status?: string;
    valor: number;
    descricao?: string;
    data_registro?: string;
}