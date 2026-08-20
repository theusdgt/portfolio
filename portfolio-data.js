/**
 * PORTFOLIO CONFIGURATION & DATA FILE - MATHEUS
 */

// Gerador de +100 Avaliações Estilo Google focadas 100% no FinanceFlow
const generateGoogleFinanceFlowReviews = () => {
  const names = [
    "Tiago Ribeiro", "Sofia Martins", "Diogo Ferreira", "Beatriz Lima", "Gonçalo Neves",
    "Mariana Carvalho", "Lucas Mendes", "Camila Rocha", "Rui Pedro", "Inês Sousa",
    "Afonso Rodrigues", "Carolina Alves", "Bernardo Costa", "Alice Teixeira", "Rodrigo Correia",
    "Leonor Lourenço", "Gabriel Fernandes", "Matilde Gomes", "Martim Marques", "Francisca Ramos",
    "Tomás Reis", "Lara Pinto", "Guilherme Azevedo", "Joana Coelho", "Dinis Henriques",
    "Madalena Simões", "Pedro Fonseca", "Clara Faria", "Duarte Bastos", "Catarina Lopes",
    "Vasco Nogueira", "Margarida Vieira", "Henrique Dinis", "Diana Mota", "Gustavo Silva",
    "Érica Santos", "André Oliveira", "Rita Pereira", "Bruno Teixeira", "Patrícia Costa",
    "Miguel Fernandes", "Helena Gomes", "Daniel Marques", "Vanessa Ramos", "Hugo Reis",
    "Teresa Pinto", "Ricardo Azevedo", "Sara Coelho", "Nuno Henriques", "Vânia Simões",
    "Alexandre Fonseca", "Raquel Faria", "Jorge Bastos", "Filipa Lopes", "Felipe Nogueira",
    "Renata Vieira", "Carlos Dinis", "Isabel Mota", "José Ribeiro", "Margarida Martins",
    "Eduardo Ferreira", "Sandra Lima", "Marcos Neves", "Paula Carvalho", "Leonardo Mendes",
    "Sílvia Rocha", "Caio Pedro", "Luísa Sousa", "Arthur Rodrigues", "Bárbara Alves",
    "Samuel Costa", "Fernanda Teixeira", "Victor Correia", "Amanda Lourenço", "Rafael Gomes",
    "Jéssica Marques", "Vinícius Ramos", "Juliana Reis", "Matheus Pinto", "Camila Azevedo",
    "Diego Coelho", "Nathália Henriques", "Fernando Simões", "Bruna Fonseca", "Marcelo Faria",
    "Letícia Bastos", "Thiago Lopes", "Gabriela Nogueira", "Felipe Vieira", "Vanessa Dinis",
    "Guilherme Mota", "Carla Ribeiro", "Renan Martins", "Aline Ferreira", "Fábio Lima",
    "Débora Neves", "Luciano Carvalho", "Flávia Mendes", "Adriano Rocha", "Mônica Pedro",
    "Leandro Sousa", "Priscila Rodrigues", "Wellington Alves", "Tatiana Costa", "Douglas Teixeira"
  ];

  const feedbackTemplatesPt = [
    "O FinanceFlow mudou totalmente a forma como controlo o meu orçamento. A visão geral das receitas e despesas é incrivelmente clara e fácil de usar!",
    "Aplicação excelente! O gráfico de evolução mensal dá uma noção exata de onde posso economizar. Nota 10 para o design e rapidez.",
    "Muito fácil de registar as transações diárias. A categorização automática de gastos economiza imenso tempo no fim do mês.",
    "Simplesmente o melhor microSaaS de gestão financeira que já utilizei. A interface é super limpa, moderna e funciona às mil maravilhas no telemóvel.",
    "Adorei as metas de economia! Acompanhar o progresso mês a mês motiva-me a guardar mais dinheiro. Recomendo a todos.",
    "O assistente inteligente do FinanceFlow ajuda a identificar despesas desnecessárias de forma automática. Excelente trabalho no desenvolvimento!",
    "Interface rápida, intuitiva e sem complicações. Finalmente uma ferramenta financeira que não é confusa e cumpre o que promete.",
    "O painel de saldo e despesas por categoria é muito prático. Consigo ver a minha situação financeira completa em menos de 5 segundos.",
    "Utilizo o FinanceFlow diariamente para gerir as finanças pessoais. A navegação é fluida e o modo escuro fica espetacular.",
    "Aplicação espetacular! Muito estável, carrega instantaneamente e ajudou-me a organizar as contas da casa sem estresse.",
    "A precisão dos gráficos e o controle de metas de economia tornaram o FinanceFlow indispensável na minha rotina diária.",
    "Design moderno, muito bem pensado e extremamente funcional. É visível o cuidado colocado em cada detalhe do FinanceFlow."
  ];

  const feedbackTemplatesEn = [
    "FinanceFlow completely transformed how I track my budget. The income and expense overview is incredibly clear and easy to use!",
    "Excellent app! The monthly evolution chart gives an exact view of where I can save money. 10/10 for speed and design.",
    "Super easy to log daily transactions. Automatic expense categorization saves so much time at the end of the month.",
    "Simply the best financial management microSaaS I have used. Clean, modern interface that works flawlessly on mobile.",
    "Loved the savings goals feature! Tracking progress month by month motivates me to save more money. Highly recommended.",
    "FinanceFlow's smart assistant helps identify unnecessary expenses automatically. Excellent development work!",
    "Fast, intuitive, hassle-free interface. Finally a financial tool that isn't confusing and delivers on its promises.",
    "The balance and category expense panel is extremely practical. I can see my full financial status in under 5 seconds.",
    "I use FinanceFlow daily for personal finances. Navigation is smooth and the dark mode looks stunning.",
    "Spectacular app! Very stable, loads instantly and helped me organize household bills effortlessly.",
    "Chart precision and savings goal tracking made FinanceFlow indispensable in my daily routine.",
    "Modern, thoughtful, and highly functional design. Great attention to detail in every part of FinanceFlow."
  ];

  const reviews = [];
  for (let i = 0; i < names.length; i++) {
    const tplIdx = i % feedbackTemplatesPt.length;
    const rating = (i % 4 === 0) ? 4 : 5;

    reviews.push({
      id: `rev-${i + 1}`,
      author: names[i],
      quotePt: feedbackTemplatesPt[tplIdx],
      quoteEn: feedbackTemplatesEn[tplIdx],
      rating: rating
    });
  }
  return reviews;
};

const PORTFOLIO_DATA = {
  // Informações Pessoais de Matheus
  personal: {
    name: "Matheus Silva",
    brand1: "MATHEUS SILVA",
    brand2: "",
    rolePt: "Criador & Desenvolvedor de Aplicações Web",
    roleEn: "Creator & Web Application Developer",
    email: "matheuszx097@gmail.com",
    phone: "+351 924 254 016",
    whatsapp: "https://wa.me/351924254016",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    instagram: "https://instagram.com/",
    discord: "https://discord.gg/",
    avatarImage: "assets/images/matheus-silva.png"
  },

  // Tecnologias Solicitadas
  skills: [
    { 
      categoryPt: "Frontend", 
      categoryEn: "Frontend", 
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] 
    },
    { 
      categoryPt: "Backend", 
      categoryEn: "Backend", 
      items: ["Node.js", "APIs", "Prisma"] 
    },
    { 
      categoryPt: "Base de Dados", 
      categoryEn: "Database", 
      items: ["PostgreSQL", "Supabase"] 
    },
    { 
      categoryPt: "Design & UI", 
      categoryEn: "Design & UI", 
      items: ["Figma", "shadcn/ui", "Responsive Design"] 
    },
    { 
      categoryPt: "Ferramentas", 
      categoryEn: "Tools", 
      items: ["Git", "GitHub", "VS Code", "Vercel"] 
    }
  ],

  // 1 Único Projeto Principal (FinanceFlow)
  projects: [
    {
      id: "finance-flow",
      category: "saas",
      isFeatured: true,
      titlePt: "FinanceFlow",
      titleEn: "FinanceFlow",
      subtitlePt: "MicroSaaS de Gestão Financeira",
      subtitleEn: "Financial Management MicroSaaS",
      summaryPt: "Uma plataforma criada para ajudar utilizadores a acompanhar as suas finanças, gerir transações, definir objetivos e obter uma visão mais clara da sua situação financeira.",
      summaryEn: "A platform built to help users track their finances, manage transactions, set goals, and gain clear visibility into their financial situation.",
      descPt: "O FinanceFlow é o meu projeto principal — um microSaaS de gestão financeira inteligente que desenvolvo com o objetivo de transformar uma ideia num produto digital real e escalável. Inclui visão geral de saldo, receitas e despesas do mês, gráficos de evolução mensal, categorização de gastos, metas de economia em andamento, assistente de IA integrado e uma experiência de utilização fluida construída com Next.js, TypeScript, Prisma, Supabase e Tailwind CSS.",
      descEn: "FinanceFlow is my main project — an intelligent financial management microSaaS built to turn an idea into a scalable digital product. Includes balance overviews, monthly revenue/expense tracking, evolution charts, expense categorization, savings goals, AI assistant integration, and seamless UX engineered with Next.js, TypeScript, Prisma, Supabase, and Tailwind CSS.",
      tags: ["Next.js", "TypeScript", "Prisma", "Supabase", "Tailwind CSS"],
      image: "assets/images/financeflow.png",
      gallery: [
        "assets/images/financeflow.png",
        "assets/images/financeflow_dashboard.png",
        "assets/images/financeflow_transacoes.png",
        "assets/images/financeflow_categorias.png",
        "assets/images/financeflow_metas.png",
        "assets/images/financeflow_relatorios.png",
        "assets/images/financeflow_ia.png",
        "assets/images/financeflow_conquistas.png",
        "assets/images/financeflow_config.png"
      ],
      demoUrl: "#",
      githubUrl: "#",
      actionTextPt: "Ver projeto →",
      actionTextEn: "View project →"
    }
  ],

  // Avaliações Estilo Google
  testimonials: generateGoogleFinanceFlowReviews(),

  // Traduções do Site (Dicionário Completo PT / EN)
  translations: {
    pt: {
      pageTitle: "Matheus | Criador & Desenvolvedor de Aplicações Web",
      brandName1: "MATHEUS",
      brandNameSilva: "SILVA",
      brandName2: "",
      navHome: "Início",
      navAbout: "Sobre Mim",
      navProjects: "Meu Projeto",
      navFeedback: "Feedback",
      navContact: "Entre em Contato",
      
      heroGreeting: "Olá, eu sou o",
      heroRole: "Matheus Silva",
      heroSubRole: "Criador & Desenvolvedor de Aplicações Web",
      heroBio: "Focado na criação de produtos digitais modernos, funcionais e pensados para resolver problemas reais. Do conceito e design até ao desenvolvimento completo de SaaS e aplicações web.",
      heroBtnProjects: "Ver Projeto",
      heroBtnContact: "WhatsApp / Contato",
      
      aboutTitle: "Sobre Mim",
      aboutSubtitle: "Conheça a minha visão sobre criação de produtos digitais e o meu stack",
      aboutText1: "Sou o Matheus, criador e desenvolvedor de aplicações web focado na construção de produtos digitais modernos, funcionais e orientados a resolver problemas reais.",
      aboutText2: "Atuo no desenvolvimento de soluções completas — do conceito e design de interface até à implementação de arquiteturas escaláveis, sistemas de autenticação e bases de dados.",
      aboutHighlight: "Tenho especial foco no desenvolvimento de SaaS. O meu principal projeto é o FinanceFlow, um microSaaS de gestão financeira projetado para transformar uma ideia num produto digital real e escalável.",
      aboutSkillsTitle: "Tecnologias & Ferramentas",
      
      projectsTitle: "Meu Projeto",
      projectsSubtitle: "MicroSaaS de Gestão Financeira e produto digital desenvolvido",
      projectBtnWatch: "Ver Detalhes do Projeto",
      projectBtnDemo: "Ver projeto →",

      feedbackTitle: "Feedback",
      feedbackSubtitle: "Avaliações de utilizadores sobre a experiência com o FinanceFlow",

      contactTitle: "Entre em Contato",
      contactSubtitle: "Vamos conversar sobre o desenvolvimento de uma aplicação ou oportunidade",
      contactInfoTitle: "Entre em Contacto",
      contactEmailLabel: "E-mail",
      contactPhoneLabel: "WhatsApp",
      contactResponseLabel: "Disponibilidade",
      contactResponseValue: "Resposta em até 1 dia útil",
      contactFormTitle: "Envie uma Mensagem",
      formNameLabel: "Nome Completo *",
      formNamePlaceholder: "Digite o seu nome completo",
      formEmailLabel: "Seu E-mail *",
      formEmailPlaceholder: "exemplo@empresa.com",
      formPhoneLabel: "Telemóvel / WhatsApp *",
      formPhonePlaceholder: "+351 912 345 678",
      formSubjectLabel: "Assunto *",
      formSubjectPlaceholder: "Qual aplicação ou projeto gostaria de desenvolver?",
      formMessageLabel: "Mensagem *",
      formMessagePlaceholder: "Conte-me mais sobre a sua ideia ou projeto...",
      formSubmitBtn: "Enviar Mensagem",
      
      modalClose: "Fechar",
      footerRights: "Todos os direitos reservados."
    },
    en: {
      pageTitle: "Matheus Silva | Web Application Creator & Developer",
      brandName1: "MATHEUS",
      brandNameSilva: "SILVA",
      brandName2: "",
      navHome: "Home",
      navAbout: "About Me",
      navProjects: "My Project",
      navFeedback: "Feedback",
      navContact: "Get in Touch",
      
      heroGreeting: "Hello, I am",
      heroRole: "Matheus Silva",
      heroSubRole: "Web Application Developer & Creator",
      heroBio: "Focused on building modern, functional digital products designed to solve real-world problems. From UI design to full-stack SaaS and web app engineering.",
      heroBtnProjects: "View Project",
      heroBtnContact: "WhatsApp / Contact",
      
      aboutTitle: "About Me",
      aboutSubtitle: "Discover my philosophy on building digital products and tech stack",
      aboutText1: "I'm Matheus, a web application developer and creator focused on building modern, functional digital products engineered to solve real-world problems.",
      aboutText2: "I specialize in full-stack development — from product concept and UI design to scalable architecture, authentication systems, and databases.",
      aboutHighlight: "My main focus is on SaaS development. My primary project is FinanceFlow, a financial management microSaaS built to turn ideas into scalable digital products.",
      aboutSkillsTitle: "Technologies & Tools",
      
      projectsTitle: "My Project",
      projectsSubtitle: "Financial Management MicroSaaS and digital product engineered",
      projectBtnWatch: "View Project Details",
      projectBtnDemo: "View project →",

      feedbackTitle: "Feedback",
      feedbackSubtitle: "User reviews and ratings on the FinanceFlow experience",

      contactTitle: "Contact Me",
      contactSubtitle: "Let's discuss building an application or product opportunity",
      contactInfoTitle: "Get in Touch",
      contactEmailLabel: "Email",
      contactPhoneLabel: "WhatsApp",
      contactResponseLabel: "Availability",
      contactResponseValue: "Reply within 1 business day",
      contactFormTitle: "Send a Message",
      formNameLabel: "Full Name *",
      formNamePlaceholder: "Enter your full name",
      formEmailLabel: "Your Email *",
      formEmailPlaceholder: "example@company.com",
      formPhoneLabel: "Phone / WhatsApp *",
      formPhonePlaceholder: "+351 912 345 678",
      formSubjectLabel: "Subject *",
      formSubjectPlaceholder: "What kind of application would you like to build?",
      formMessageLabel: "Message *",
      formMessagePlaceholder: "Tell me more about your project or idea...",
      formSubmitBtn: "Send Message",
      
      modalClose: "Close",
      footerRights: "All rights reserved."
    }
  }
};
