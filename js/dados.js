// Edite este arquivo para atualizar o site.
// Campo vazio ("") simplesmente não aparece na página.
// Atenção: tudo que estiver aqui fica público depois de publicado.

const DADOS = {
  formacao: {
    analise: {
      instituicao: "UNISUAM",
      periodo: "2022 a 2025" // exemplo: "2021 a 2023" ou "em andamento"
    }
  },

  contatos: {
    email: "leonidascoutinho@gmail.com",    // exemplo: "voce@exemplo.com"
    github: "https://github.com/LeonidasCSNT",   // exemplo: "https://github.com/seu-usuario"
    linkedin: ""  // exemplo: "https://www.linkedin.com/in/seu-perfil"
  },

  // Para adicionar um projeto, copie um bloco { ... }, e cole abaixo dele.
  projetos: [
    {
      nome: "iClima",
      descricao: "Aplicativo de clima que mostra o tempo de agora e a previsão de 7 dias, pelo nome da cidade ou pela localização do aparelho. Os dados vêm da API Open-Meteo. Quem cria uma conta de demonstração reencontra a última cidade que abriu.",
      tecnologias: ["Ionic", "Angular", "TypeScript"],
      codigo: "https://github.com/LeonidasCSNT/iclima",
      site: "https://leonidascsnt.github.io/iclima/"
    },
    {
      nome: "Cardápio Digital",
      descricao: "Cardápio de um restaurante fictício que abre pelo QR Code da mesa. A pessoa busca, monta o pedido com total e mostra o resumo ao garçom. Outra página gera e imprime as placas das mesas, com um gerador de QR Code escrito sem bibliotecas.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      codigo: "https://github.com/LeonidasCSNT/cardapio-digital",
      site: "https://leonidascsnt.github.io/cardapio-digital/?mesa=5"
    },
    {
      nome: "Organizador de Gastos",
      descricao: "Programa para Windows em que a pessoa anota os gastos por categoria e vê os gráficos por mês no navegador. Também lê planilhas do Excel e CSV. Os dados ficam só no computador de quem usa. O site mostra um relatório de exemplo.",
      tecnologias: ["Python", "Tkinter", "HTML", "CSS"],
      codigo: "https://github.com/LeonidasCSNT/organizador-gastos",
      site: "https://leonidascsnt.github.io/organizador-gastos/"
    },
    {
      nome: "Analisador de Faturas",
      descricao: "Explica a fatura do cartão de crédito para quem não entende do assunto. A pessoa escolhe o PDF ou uma foto e vê os gastos por categoria, quanto do limite está preso em parcelas, quantas faltam e quanto do limite volta a cada mês. A fatura é lida no próprio aparelho e não é enviada a nenhum servidor.",
      tecnologias: ["React", "TypeScript", "pdf.js", "Tesseract.js"],
      codigo: "https://github.com/LeonidasCSNT/analisador-faturas",
      site: "https://leonidascsnt.github.io/analisador-faturas/"
    },
    {
      nome: "Site Telecall",
      descricao: "Projeto da faculdade: site de uma empresa de telefonia, com páginas de serviços, login e uma tabela para gerenciar usuários. O cadastro confere os campos enquanto a pessoa digita. Uma conta de demonstração mostra tudo sem precisar se cadastrar.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      codigo: "https://github.com/LeonidasCSNT/site-telecall",
      site: "https://leonidascsnt.github.io/site-telecall/"
    },
    {
      nome: "Este portfólio",
      descricao: "Site estático, sem frameworks. O exemplo da conta calcula tudo em centavos inteiros, para que a divisão nunca perca nem crie dinheiro.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      codigo: "https://github.com/LeonidasCSNT/LeonidasCSNT.github.io", // link do repositório
      site: ""    // link do projeto no ar
    }
  ]
};
