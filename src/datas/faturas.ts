import type { TFaturaProforma } from "../components/FaturaProforma";
import { getPrecoComAcrescimoPorcentoDeErro } from "../uteis";

export  const itensFatura: TFaturaProforma[] = [
        {
            descricao: "Desenvolvimento de Website",
            detalhes: "Criação de website responsivo com design moderno, incluindo páginas: Home, Sobre, Serviços, Portfolio e Contacto. Inclui formulários de contacto, integração com redes sociais e otimização SEO básica.",
            quantidade: 1,
            valorUnitario: 148998.00
        },
        {
            descricao: "Hospedagem Web Premium - Hostinger",
            detalhes: "Plano Single de hospedagem partilhada por 12 meses. Inclui: 20 GB de armazenamento SSD, 3 websites, certificado SSL gratuito, painel de controle hPanel, suporte.",
            quantidade: 1,
            valorUnitario: getPrecoComAcrescimoPorcentoDeErro(43905.96) // 43905.96kz = 47.88 USD estou acrencer uma porcentagem de 5% para margen de erro
        },
        {
            descricao: "Registro do Domínio rcsramosdecarvalho.com",
            detalhes: "Registo de domínio comercial (.com) por 12 meses.",
            quantidade: 1,
            valorUnitario: getPrecoComAcrescimoPorcentoDeErro(11918.00) // 11918.00kz = 12.99 USD estou acrencer uma porcentagem de 5% para margen de erro
        },
        {
            descricao: "Contas de Email Profissional",
            detalhes: "5 contas de email personalizadas + 2 contas grátis (@rcsramosdecarvalho.com) com 10 GB de armazenamento cada, por 12 meses.",
            quantidade: 5,
            valorUnitario: getPrecoComAcrescimoPorcentoDeErro(4296.00) // 4296kz = 4.68 USD estou acrencer uma porcentagem de 5% para margen de erro
        },
        {
            descricao: "Manutenção, Suporte e Atualização mensal",
            detalhes: "Configuração de DNS, migração de conteúdos (se aplicável) e testes de funcionalidade.",
            quantidade: 1,
            valorUnitario: 15000.00
        },
       
    ];