window.JOSY = {
  demo: false,
  // Foto da secao A educadora (vazio = mostra o monograma)
  educatorPhoto: '/assets/josy-foto.webp',
  educator: 'Josylene Santos',
  experienceYears: 27,
  contact: {
    whatsapp: '5565993378198',                 // número com DDI+DDD, só dígitos
    whatsappDisplay: '65 9337-8198',          // como o número aparece escrito no site
    whatsappLabel: 'Falar no WhatsApp',       // texto do botão do topo e do botão flutuante
    whatsappMessage: 'Olá, Josy! Quero mais informações sobre as formações.', // mensagem que já aparece escrita na conversa
    instagram: 'josylenesantos.manicuremoderna',
    email: 'josylene.cn@gmail.com'
  },
  experience: [
    { id: 'inicio',  label: 'Ainda não comecei',                        level: 'iniciante' },
    { id: 'basico',  label: 'Já tenho conhecimentos básicos',           level: 'iniciante' },
    { id: 'atuo',    label: 'Já atuo profissionalmente',                level: 'aperfeicoamento' },
    { id: 'tecnica', label: 'Quero aperfeiçoar uma técnica específica', level: 'especializacao' }
  ],
  areas: [
    { id: 'fundamentos', label: 'Fundamentos da profissão de manicure' },
    { id: 'extensao',    label: 'Extensão' },
    { id: 'nailart',     label: 'Nail art' },
    { id: 'técnica',  label: 'Acabamento impecável.' }
  ],
  modalities: [
    { id: 'presencial', label: 'Presencial' },
    { id: 'online',     label: 'Online' },
    { id: 'hibrida',    label: 'Híbrida' },
    { id: 'conhecer',   label: 'Quero conhecer as opções' }
  ],
  levels: { iniciante: 'Iniciante', aperfeicoamento: 'Aperfeiçoamento', especializacao: 'Especialização', mentoria: 'Mentoria' },
  // Preencha modality/workload/nextClass/seats/price/certificate quando a Josy definir; campos null não aparecem.
  courses: [
    { id: 'f-iniciante', level: 'iniciante', title: 'Curso Iniciante – Manicure Profissional 💅',
      blurb: 'Aprenda do zero as técnicas essenciais para se tornar uma manicure profissional! Domine cuticulagem, esmaltação, decorações básicas, biossegurança e postura profissional.',
      bonus: ['Precificação', 'Spa dos pés', 'Ficha de anamnese'],
      cta: 'Invista em você, desenvolva habilidades e dê o primeiro passo rumo à sua independência financeira!',
      button: 'Matricule-se já',
      areas: ['fundamentos'], modality: null, workload: null, nextClass: null, seats: null, price: null, certificate: null, checkoutUrl: null },
    { id: 'f-aperfeicoamento', level: 'aperfeicoamento', title: 'Curso de Aperfeiçoamento – Extensão de Unhas 💅',
      blurb: 'Evolua sua técnica na extensão de unhas! Domine a preparação da unha natural, a construção e estrutura, a cuticulagem, a esmaltação em gel e um acabamento com resistência e naturalidade.',
      bonus: ['Nail art francesinha', 'Blindagem de diamante 💎'],
      cta: 'Aprimore suas habilidades, eleve a qualidade dos seus serviços e fortaleça seu posicionamento profissional!',
      button: 'Matricule-se já',
      areas: ['extensao', 'acabamento', 'nailart'], modality: null, workload: null, nextClass: null, seats: null, price: null, certificate: null, checkoutUrl: null },
    { id: 'f-especializacao', level: 'especializacao', title: 'Curso de Especialização – Formação Avançada 💅',
      blurb: 'Vá além na extensão de unhas! Aprofunde o domínio dos produtos, ferramentas e técnicas, com esmaltação em gel, manutenção, remoção segura e um acabamento de excelência.',
      bonus: ['Nail art encapsulada', 'Banho de gel', 'Blindagem de diamante 💎'],
      cta: 'Amplie suas habilidades técnicas, conquiste um acabamento de excelência e se destaque no universo da beleza!',
      button: 'Matricule-se já',
      areas: ['extensao', 'nailart', 'acabamento'], modality: null, workload: null, nextClass: null, seats: null, price: null, certificate: null, checkoutUrl: null },
    { id: 'f-mentoria', level: 'mentoria', title: 'Mentoria – Manicure Moderna 💅',
      blurb: 'Uma formação completa, do básico ao avançado, com acompanhamento individual, desenvolvimento técnico e treinamento para atuar profissionalmente.',
      bonus: ['Acompanhamento individual', 'Desenvolvimento técnico', 'Treinamento para atuar profissionalmente'],
      cta: 'Não importa em qual etapa você está: existe uma formação para te levar ao próximo nível!',
      button: 'Matricule-se já',
      areas: [], modality: null, workload: null, nextClass: null, seats: null, price: null, certificate: null, checkoutUrl: null }
  ],
  videos: [
    { id:'t03', cat:'depoimento', caption:'Depoimento. Mentorada — Mentoria Manicure Moderna', dur:'2:41' },
    { id:'t08', cat:'extensao',   caption:'Extensão de unhas no molde F1', dur:'0:04' },
    { id:'t18', cat:'spa',        caption:'Spa dos pés', dur:'0:07' },
    { id:'t21', cat:'alunas',     caption:'Alunas praticando', dur:'0:18' },
    { id:'t22', cat:'alunas',     caption:'Alunas praticando', dur:'0:08' },
    { id:'t19', cat:'gel',        caption:'Curso VIP — Manicure combinada com esmaltação em gel', dur:'0:04' },
    { id:'t20', cat:'alunas',     caption:'Aluna no curso de iniciante', dur:'0:15' },
    { id:'t23', cat:'gel',        caption:'Treino prático de esmaltação em gel', dur:'0:13' },
    { id:'t02', cat:'extensao',   caption:'Técnica de molde F1 sanduíche', dur:'0:10' },
    { id:'t15', cat:'gel',        caption:'Esmaltação em gel efeito magnético', dur:'0:11' },
    { id:'t13', cat:'decoracao',  caption:'Técnica de manicure combinada', dur:'0:03' },
    { id:'t10', cat:'decoracao',  caption:'Francesinha efeito magnético', dur:'0:07' },
    { id:'t06', cat:'gel',        caption:'Esmaltação em gel', dur:'0:16' },
    { id:'t01', cat:'gel',        caption:'Extensão molde F1  ', dur:'0:47' },
    { id:'t09', cat:'gel',        caption:null, dur:'0:16' },
    { id:'t17', cat:'gel',        caption:null, dur:'0:04' },
    { id:'t16', cat:'gel',        caption:null, dur:'0:03' },
    { id:'t11', cat:'gel',        caption:null, dur:'0:19' },
    { id:'t05', cat:'decoracao',  caption:null, dur:'0:04' },
    { id:'t04', cat:'gel',        caption:null, dur:'0:04' },
    { id:'t14', cat:'gel',        caption:null, dur:'0:04' }
  ],
  videoCats: { todos:'Todos', extensao:'Extensão', gel:'Esmaltação em gel', decoracao:'Decoração', spa:'Spa dos pés', alunas:'Alunas', depoimento:'Depoimento' },
  testimonials: [],
  /* ============================ TEXTOS DA PÁGINA ============================
     Troque só o que estiver entre aspas. Use *palavra* para o destaque em letra
     artística e **palavra** para negrito. \n quebra a linha. */
  meta: {
    title: 'JOSY SANTOS EDUCADORA NAIL — Formações profissionais para Manicures e Nail Designers',
    description: 'Conheça a mentoria e formações profissionalizantes de Josy Santos educadora nail. São 27 anos de experiência trabalhando como manicure, sendo 08 anos educadora nail com certificação reconhecida pelo MEC, Especialista em formação profissional.'
  },
  texts: {
    'hero.eyebrow': 'A arte de transformar unhas em expressão de beleza, técnica e confiança',
    'hero.sub': 'Conheça as formações e técnicas ensinadas por Josy Santos, educadora nail com uma trajetória construída ao longo de 27 anos de experiência na área.',
    'proximo-passo.eyebrow': 'Para quem são as formações',
    'proximo-passo.title': 'Qual é o seu *próximo passo?*',
    'proximo-passo.lead': 'Cada caminho leva às formações compatíveis com o seu momento. Escolha o que mais se parece com você.',
    'trilha.eyebrow': 'Ferramenta exclusiva',
    'trilha.title': 'Descubra sua *trilha Nail*',
    'trilha.lead': 'Três perguntas rápidas para encontrar por onde começar. Sem cadastro, sem compromisso — o resultado aparece na hora.',
    'trilha.fine': 'Um guia de orientação, não um diagnóstico de habilidades.',
    'educadora.eyebrow': 'Conheça Josy Santos',
    'educadora.title': 'Mais que ensinar técnicas. *Compartilhar experiência.*',
    'educadora.lead': 'Josylene Santos é mentora de manicure e especialista em extensão de unhas com naturalidade. Seu trabalho reúne **27 anos de experiência na área de manicure** e uma atuação que também inclui aulas e cursos profissionalizantes, **do básico ao avançado**.',
    'evolucao.eyebrow': 'A jornada de aprendizagem',
    'evolucao.title': 'Sua evolução *começa aqui.*',
    'evolucao.lead': 'Três momentos possíveis de uma jornada educacional: dos fundamentos à especialização.',
    'evolucao.fine': 'Representa uma possibilidade de jornada de aprendizagem, não uma promessa de resultados.',
    'tecnica.eyebrow': 'A arte por trás da técnica',
    'tecnica.title': 'A excelência está *nos detalhes.*',
    'tecnica.lead': 'Mais do que aprender procedimentos, desenvolva um olhar profissional. Domine cada etapa, aperfeiçoe sua técnica e conquiste resultados com segurança, precisão e acabamento impecável.',
    'aulas.eyebrow': 'Na prática',
    'aulas.title': 'Técnicas *em vídeo.*',
    'aulas.lead': 'Registros de atendimentos e aulas: veja o preparo, a aplicação e o acabamento de cada técnica.',
    'formacoes.eyebrow': 'Formações',
    'formacoes.title': 'Escolha sua *formação*',
    'formacoes.lead': 'Escolha o nível que combina com o seu momento e fale direto com a Josy Santos para informações, datas e condições especiais.',
    'como.eyebrow': 'Como funciona',
    'como.title': 'Da dúvida à *matrícula.*',
    'como.lead': 'Um caminho claro e sem pressão. Os detalhes comerciais são combinados diretamente com a educadora.',
    'depoimentos.eyebrow': 'Alunas',
    'depoimentos.title': 'Quem aprende, *conta.*',
    'faq.eyebrow': 'Dúvidas frequentes',
    'faq.title': 'Antes de *decidir.*',
    'inscricao.eyebrow': 'Pronta para começar?',
    'inscricao.title': 'Seu próximo passo *começa aqui.*',
    'inscricao.lead': 'Deixe seu contato e receba informações sobre as formações e as próximas turmas. Você escolhe como seguir — sem compromisso.',
    'inscricao.fine': 'Seus dados são usados apenas para retornar este contato.',
    'hero.title1': 'Domine a arte',
    'hero.title2': 'das unhas.',
    'hero.title3': 'Eleve sua trajetória profissional.',
    'hero.btn1': 'Conhecer os cursos',
    'hero.btn2': 'Falar com a Josy',
    'educadora.btn': 'Conhecer as formações',
    'tecnica.btn': 'Ver formações',
    'hero.tag': 'Técnica em vídeo',
    'form.name': 'Seu nome',
    'form.whats': 'WhatsApp',
    'form.interest': 'Formação de interesse',
    'form.submit': 'Quero receber informações',
    'form.wa': 'Ou chame direto no WhatsApp',
    'footer.copy': '© 2026 Josy Santos Educadora Nail. Todos os direitos reservados.',
    'footer.tag': 'Josy Santos · Educadora Nail',
  },

  // Vídeo do topo (arquivo dentro de assets/video/)
  heroVideo: '/assets/video/hero-preparacao.mp4',

  // Menu do topo (o rodapé usa os itens marcados com footer:true)
  nav: [
    { href: '#proximo-passo', label: 'Seu caminho', footer: true },
    { href: '#trilha',        label: 'Trilha Nail', footer: true },
    { href: '#educadora',     label: 'A educadora', footer: true },
    { href: '#tecnica',       label: 'Técnica' },
    { href: '#aulas',         label: 'Vídeos' },
    { href: '#formacoes',     label: 'Formações', footer: true },
    { href: '#faq',           label: 'Dúvidas', footer: true }
  ],

  // Faixa que corre abaixo do topo
  marquee: ['A arte de dominar as unhas', 'Josy Santos', 'Educadora Nail', 'Mentoria e Cursos'],

  // Três destaques do topo. count = número que "sobe" na animação (opcional)
  facts: [
    { big: '27', count: 27, small: 'anos de experiência no\nuniverso das unhas e\n 8 anos como educadora nail.' },
    { big: 'Formação', small: 'Nível iniciante ao avançado,\ncursos' },
    { big: 'Mentoria', small: 'Manicure Moderna\nAcompanhamento individual' }
  ],

  // Três destaques da seção "Conheça Josy Santos"
  stats: [
    { big: '27', count: 27, small: 'anos de experiência\nna profissão de manicure' },
    { big: 'Básico → avançado', small: 'Mentoria e cursos\nprofissionalizantes' },
    { big: 'Naturalidade', small: 'especialidade em\nextensão de unhas' }
  ],

  // Cartões "Qual é o seu próximo passo?" (level: iniciante | aperfeicoamento | especializacao)
  // img: número do vídeo (ex.: 't04') ou caminho de uma imagem (ex.: '/assets/img/foto.jpg')
  paths: [
    { level: 'iniciante', img: '/assets/cuticulagem.webp', alt: 'Unhas naturais após a cuticulagem', title: 'Cuticulagem', text: 'Para quem deseja conhecer os fundamentos e iniciar sua aprendizagem.', cta: 'Ver formações' },
    { level: 'aperfeicoamento', img: 't15', alt: 'Esmaltação em gel com efeito magnético', title: 'Já trabalho com unhas', text: 'Para profissionais que procuram aperfeiçoamento, atualização ou novas técnicas.', cta: 'Ver formações' },
    { level: 'especializacao', img: '/assets/especializacao.webp', alt: 'Unhas alongadas com acabamento natural', title: 'Quero me especializar', text: 'Para profissionais interessadas em formações avançadas.', cta: 'Ver formações' }
  ],

  // Perguntas e título do resultado da "Trilha Nail"
  quiz: {
    q1: 'Qual sua experiência atual?',
    q2: 'O que você deseja aprender?',
    q3: 'Qual sua preferência de formação?',
    result: 'Seu próximo nível começa por aqui.',
    btnGo: 'Conhecer minha formação',
    btnTalk: 'Falar com a educadora',
    back: '← Voltar',
    reset: 'Refazer trilha'
  },

  // Passos "A técnica por trás de uma profissional de excelência. " (lista) e cartões da galeria horizontal
  steps: ['Profissão de manicure, fundamentos, postura profissional, biossegurança, cuticulagem, esmaltação e decorações;', 'Aperfeiçoamento e técnicas. Manicure combinada, extensão de unhas no sistema gel, aplicação, esmaltação em gel, manutenção e remoção segura;', 'Especialização em extensão de unhas no sistema gel. Formatos de salão com extensores fibra, molde F¹ e gel soft, aplicação, manutenção, acabamento e remoção segura;', 'Mentoria Manicure Moderna. Uma formação completa, do básicco ao avançado, com desenvolvimento técnico e treinamento para atuar profissionalmente. Não importa em qual etapa você está. Existe uma formação para te levar ao próximo nível. '],
  gallery: [
    { video: '/assets/video/tecnica-01.mp4', img: '/assets/video/tecnica-01.jpg', caption: 'Técnica baby boomer', alt: 'Técnica baby boomer' },
    { img: 't15', caption: 'Esmalte em gel efeito magnético', alt: 'Esmaltação em gel efeito magnético' },
    { img: 't10', caption: 'Esmaltação efeito magnético', alt: 'Esmaltação efeito magnético' },
    { img: 't02', caption: 'Molde F1 sanduíche', alt: 'Técnica de molde F1 sanduíche' }
  ],

  // As 3 etapas de "Sua evolução começa aqui" (level liga ao curso do mesmo nível)
  evolution: [
    { n: '01', title: 'Fundamentos', text: 'Conhecer princípios e técnicas fundamentais.', level: 'iniciante', img: 't04' },
    { n: '02', title: 'Aperfeiçoamento', text: 'Desenvolver precisão, acabamento e domínio técnico.', level: 'aperfeicoamento', img: 't13' },
    { n: '03', title: 'Especialização', text: 'Explorar técnicas avançadas e aprofundar conhecimentos.', level: 'especializacao', img: 't08' }
  ],

  // "Como funciona"
  flow: [
    { title: 'Escolha a formação', text: 'Use a trilha ou os caminhos acima para ver o que combina com você.' },
    { title: 'Fale com a equipe', text: 'Envie seu contato e tire dúvidas sobre conteúdo, turmas e condições.' },
    { title: 'Confirme sua vaga', text: 'Formas de pagamento, materiais e certificação são informados antes da inscrição.' },
    { title: 'Comece a aprender', text: 'Receba as orientações da turma e dê o primeiro passo para construir sua carreira profissional.' }
  ],

  // Dúvidas frequentes
  faq: [
    { q: 'Para quem são as formações?', a: 'Para quem está iniciando e também para profissionais que desejam atualizar técnicas — Os cursos vão do nível iniciante ao avançado com treinamento assistido pela educadora e a mentoria é uma formação completa. Use a trilha Nail para ver o caminho mais compatível.' },
    { q: 'Preciso ter experiência?', a: 'Não. Nossos cursos são destinados tanto a iniciantes quanto a profissionais que desejam aperfeiçoar suas técnicas. Você pode começar do zero ou desenvolver ainda mais suas habilidades, com uma formação adequada ao seu nível técnico. Não precisa saber tudo para começar é preciso dar o primeiro passo. Faça sua matrícula. '},
    { q: 'As aulas são presenciais ou online?', a: 'Modalidade das Aulas. As aulas são oferecidas nas modalidades presencial e on-line. Escolha a opção que melhor se adapta a sua disponibilidade. Invista no seu futuro profissional.' },
    { q: 'Há certificado?', a: 'Ao finalizar o curso, a aluna receberá o certificado de conclusão com a carga horária correspondente. Os cursos são livres, oferecidos nas modalidades presenciais e on-line, conforme a ligislação vigente. O certificado comprova a participação e a conclusão do curso, podendo ser utilizado para fins de atualização e comprovação de atividade.' },
    { q: 'Quanto custa e como posso pagar?', a: 'Investimento nos cursos. Os valores variam de acordo com o curso, modalidade e a carga horária da formação escolhida.Para consultar preços, formas de pagamento e condições especiais, entre em contato conosco pelo WhatsApp.Invista no seu conhecimnto e transforme seu futuro profissional.' },
   { q: 'A formação garante renda ou resultados iguais para todas?', a: 'Garantia de Resultados. A formação oferece conhecimento, orientação e capacitação para o desenvolvimento profissional. No entanto, não garante renda, ganhos financeiros ou resultados iguais para todos. Os resultados dependem do aprendizado, dedicação, prática e do contexto de cada pessoa. Nosso compromisso é oferecer ensino de qualidade para que você esteja preparada para construir sua própria trajetória profissional.' }
  ],
};
