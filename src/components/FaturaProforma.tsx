import { useState } from "react";
import { calcularSubtotal, formatarMoeda, getSubtotal } from "../uteis";
import { itensFatura } from "../datas/faturas";

export type TFaturaProforma = {
    descricao: string,
    detalhes: string,
    quantidade: number,
    valorUnitario: number
}


export default function FaturaProforma() {
    const dataEmissao = new Date().toLocaleDateString('pt-PT');
    const [itens, setItens] = useState<TFaturaProforma[]>(itensFatura)
    const subTotal = getSubtotal(itens)
    const iva = 0; // Verificar regime fiscal
    const total = subTotal + iva;
    const handleAddItem = () => {
        setItens([...itens, {
            descricao: 'nome do item a adicionar',
            detalhes: 'Detalhes do item',
            quantidade: 1,
            valorUnitario: 0.00
        }])
    }
    return (
        <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg">
            {/* Cabeçalho */}
            <div className="border-b-4 border-blue-600 pb-6 mb-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-blue-600 mb-2">KUKINA TECH</h1>
                        <p className="text-sm text-black">Luanda, Angola</p>
                        <p className="text-sm text-black">(+244) 929 917 123 | (+244) 958 586 572</p>
                        <p className="text-sm text-black">amiroalfredo1742@gmail.com</p>
                        <p className="text-sm font-semibold text-gray-700 mt-1">NIF: 006835372KN040</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">FATURA PROFORMA</h2>
                        <p className="text-sm text-black">Nº: FP-2025-001</p>
                        <p className="text-sm text-black">Data: {dataEmissao}</p>
                        <p className="text-sm text-black">Validade: 30 dias</p>
                    </div>
                </div>
            </div>

            {/* Dados do Cliente */}
            <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-800 mb-3 border-b pb-2">FATURAR A:</h3>
                <div className="bg-gray-50 p-4 rounded">
                    <p className="font-bold text-gray-800">RCS RAMOS DE CARVALHO - CONSULTING</p>
                    <p className="text-sm text-gray-600 mt-1">Telefone: (+244) 939 952 665</p>
                    <p className="text-sm text-gray-600">NIF:  N/A</p>
                </div>
            </div>

            {/* Descrição do Serviço */}
            <div className="mb-0">
                <h3 className="text-lg font-bold text-gray-800 mb-0 border-b pb-10">LISTAS DOS SERVIÇOS</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-400 text-white">
                            <tr>
                                <th className="text-left text-black p-3 font-semibold">Descrição</th>
                                <th className="text-center text-black p-3 font-semibold w-20">Qtd</th>
                                <th className="text-right text-black p-3 font-semibold w-32">Valor Unit.</th>
                                <th className="text-right text-black p-3 font-semibold w-32">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {itens.map((item, index) => (
                                <tr key={index} className="border-b hover:bg-gray-50">
                                    <td className="p-3">
                                        <p className="font-semibold text-gray-800">{item.descricao}</p>
                                        <p className="text-xs text-gray-600 mt-1">{item.detalhes}</p>
                                    </td>
                                    <td className="text-center p-3 text-gray-700">{item.quantidade}</td>
                                    <td className="text-right p-3 text-gray-700">{formatarMoeda(item.valorUnitario)}</td>
                                    <td className="text-right p-3 font-semibold text-gray-800">
                                        {formatarMoeda(calcularSubtotal(item))}
                                    </td>

                                </tr>

                            ))}
                        </tbody>
                    </table>
                    <div onClick={handleAddItem} className="border border-dashed mt-2 cursor-pointer bg-gray-300 p-4 text-center hover:bg-gray-400 duration-300">Novo item</div>
                </div>
            </div>

            {/* Totais */}
            <div className="flex justify-end mb-2 mt-0">
                <div className="w-80">
                    <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-700">Subtotal:</span>
                        <span className="font-semibold text-gray-800">{formatarMoeda(subTotal)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                        <span className="text-gray-700">IVA (14%):</span>
                        <span className="font-semibold text-gray-800">{formatarMoeda(iva)}</span>
                    </div>
                    <div className="flex justify-between py-3 bg-gray-400 text-black px-4 mt-2 rounded">
                        <span className="text-lg font-bold">TOTAL:</span>
                        <span className="text-xl font-bold">{formatarMoeda(total)}</span>
                    </div>
                </div>
            </div>

            {/* Condições de Pagamento */}
            <div className="mb-2 -mt-2">
                <h3 className="text-lg font-bold text-gray-800 mb-0 border-b pb-2">CONDIÇÕES DE PAGAMENTO</h3>
                <div className="bg-gray-50 p-4 rounded text-sm space-y-2">
                    <p><strong>Forma de Pagamento:</strong> Transferência Bancária ou Depósito</p>
                    <p><strong>Condições:</strong> 50% no início do projeto e 50% na entrega final</p>
                    <p><strong>Prazo de Entrega:</strong> 25 dias úteis após aprovação do layout inicial</p>
                    {/* <p><strong>Garantia:</strong> 30 dias de suporte técnico gratuito após entrega</p> */}
                </div>
            </div>

            {/* Notas */}
            <div className="mb-2">
                <h3 className="text-lg font-bold text-gray-800 mb-3 border-b pb-2">NOTAS IMPORTANTES</h3>
                <div className="text-sm text-gray-700 space-y-1">
                    <p>• A hospedagem e domínio têm renovação anual com valores sujeitos a alteração pelo fornecedor</p>
                    <p>• Os conteúdos (textos, imagens, logotipos) devem ser fornecidos pelo cliente</p>
                    <p>• Alterações substanciais após aprovação do projeto poderão gerar custos adicionais</p>
                    <p>• Esta fatura proforma não é um documento fiscal, sendo substituída por fatura oficial após confirmação</p>
                </div>
            </div>

            {/* Rodapé */}
            <div className="border-t-2 pt-6 text-center text-sm text-gray-600">
                <p className="font-semibold">Obrigado pela sua preferência!</p>
                <p className="mt-2">Para mais informações, contacte-nos através dos meios indicados acima.</p>
            </div>
        </div>
    );
}
