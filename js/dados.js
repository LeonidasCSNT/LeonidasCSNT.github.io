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
      descricao: "Protótipo de aplicativo de clima para celular. O cadastro e o login guardam os dados no próprio aparelho. A tela de previsões tem o layout pronto e ainda não busca dados do tempo.",
      tecnologias: ["Ionic", "Angular", "TypeScript"],
      codigo: "",
      site: ""
    },
    {
      nome: "Site Telecall",
      descricao: "Projeto da faculdade: site de uma empresa de telefonia, com páginas de serviços, login e uma tabela para gerenciar usuários. O cadastro confere os campos enquanto a pessoa digita.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      codigo: "",
      site: ""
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
