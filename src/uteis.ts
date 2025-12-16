import type { TFaturaProforma } from "./components/FaturaProforma";

export const getPrecoComAcrescimoPorcentoDeErro = (valor: number, porcentagem: number = 8) => (
    (valor + (valor * (porcentagem / 100)))//acrencer uma porcentagem de 6% para margen de erro
)


export const calcularSubtotal = (item: TFaturaProforma) => item.quantidade * item.valorUnitario;
export const getSubtotal = (itens: TFaturaProforma[]) => itens.reduce((acc, item) => acc + calcularSubtotal(item), 0);


export const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-AO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor) + ' Kz';
};