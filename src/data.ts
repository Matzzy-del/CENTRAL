import { Category, Guide } from './types';

export const categories: Category[] = [
  { id: 'mente-foco', name: 'Mente & Foco', icon: 'Brain', guidesCount: 5 },
  { id: 'emocoes-saude', name: 'Emoções & Saúde Mental', icon: 'Heart', guidesCount: 5 },
  { id: 'rotina-organizacao', name: 'Rotina & Organização', icon: 'Calendar', guidesCount: 4 },
  { id: 'relacionamentos', name: 'Relacionamentos', icon: 'Users', guidesCount: 3 },
  { id: 'sono-energia', name: 'Sono & Energia', icon: 'Zap', guidesCount: 3 },
  { id: 'vicios-impulsividade', name: 'Vícios & Impulsividade', icon: 'AlertCircle', guidesCount: 2 },
];

export const guides: Guide[] = [
  // CATEGORIA 1 — Mente & Foco
  {
    id: '1',
    categoryId: 'mente-foco',
    title: 'Como funciona o cérebro TDAH',
    timeToRead: '5 min',
    whatIs: [
      'O cérebro TDAH não é "estragado" ou "lento". Na verdade, ele funciona em uma frequência diferente. Imagine que a maioria das pessoas tem um rádio que sintoniza uma estação por vez com clareza. O seu rádio tenta sintonizar dez estações ao mesmo tempo, captando músicas, notícias e ruídos de forma simultânea.',
      'Essa característica faz com que você seja naturalmente mais curioso e capaz de fazer conexões que outros não veem. No entanto, o preço disso é uma dificuldade enorme em filtrar o que é importante do que é apenas barulho.',
      'Entender que seu cérebro busca estímulo constante é o primeiro passo para parar de lutar contra sua natureza e começar a trabalhar com ela. Você não precisa de mais disciplina "comum", você precisa de estratégias que alimentem essa busca por novidade de forma produtiva.'
    ],
    whyItHappens: 'Tudo se resume à dopamina e ao córtex pré-frontal. No TDAH, a dopamina (o neurotransmissor da recompensa) não circula de forma eficiente. Isso faz com que seu cérebro esteja sempre "com fome" de estímulo. O córtex pré-frontal, que deveria ser o "gerente" do cérebro, acaba ficando sobrecarregado tentando filtrar tantos estímulos com pouca energia.',
    whatToDo: [
      'Aceite que seu cérebro precisa de novidade para funcionar.',
      'Divida tarefas longas em pequenos "tiros" de 15 minutos.',
      'Use estímulos externos (música, movimento) para ajudar o foco.',
      'Pare de se comparar com cérebros neurotípicos.',
      'Crie recompensas imediatas para tarefas chatas.'
    ],
    exercise: {
      title: 'Mapeamento de Estímulos',
      steps: [
        'Feche os olhos e identifique 3 sons ao seu redor agora.',
        'Sinta o peso do seu corpo na cadeira ou no chão.',
        'Respire fundo e perceba qual pensamento está tentando "roubar" sua atenção.',
        'Apenas observe esse pensamento e deixe-o passar como uma nuvem.'
      ]
    }
  },
  {
    id: '2',
    categoryId: 'mente-foco',
    title: 'Por que você procrastina',
    timeToRead: '6 min',
    whatIs: [
      'Para quem tem TDAH, a procrastinação raramente é preguiça. É, na verdade, uma paralisia causada pelo medo da tarefa ser grande demais ou chata demais. O seu cérebro olha para uma louça suja ou um relatório e não vê apenas uma tarefa, ele vê uma montanha intransponível.',
      'Essa "paralisia de análise" acontece porque temos dificuldade em priorizar. Como tudo parece importante ao mesmo tempo, o cérebro entra em curto-circuito e decide fazer... nada. Ou melhor, decide fazer algo que dê dopamina rápida, como rolar o feed das redes sociais.',
      'A procrastinação é uma estratégia de defesa emocional. Você evita a tarefa para evitar o desconforto, a frustração ou o medo de falhar. O problema é que o alívio é temporário e a culpa que vem depois é devastadora.'
    ],
    whyItHappens: 'O cérebro TDAH tem uma "miopia temporal". Nós vivemos no "agora" ou no "não agora". Se uma tarefa não traz recompensa imediata, o cérebro a classifica como "não agora" e perde o interesse. Além disso, a amígdala (centro do medo) pode disparar diante de tarefas complexas, travando sua capacidade de agir.',
    whatToDo: [
      'Identifique o primeiro passo ridículo de tão pequeno (ex: abrir o arquivo).',
      'Use a regra dos 5 segundos: conte 5-4-3-2-1 e levante.',
      'Trabalhe com o cronômetro visual para ver o tempo passando.',
      'Perdoe-se pela procrastinação de ontem para não travar hoje.',
      'Elimine as distrações visuais antes de começar.'
    ],
    exercise: {
      title: 'A Técnica do Primeiro Passo',
      steps: [
        'Escolha uma tarefa que você está adiando agora.',
        'Escreva qual é o menor passo possível para começá-la (ex: pegar a caneta).',
        'Ligue o timer de 5 minutos.',
        'Faça apenas esse pequeno passo e nada mais.'
      ]
    }
  },
  {
    id: '3',
    categoryId: 'mente-foco',
    title: 'Guia Anti-Procrastinação',
    timeToRead: '7 min',
    whatIs: [
      'Este guia é o seu kit de sobrevivência para quando o cérebro trava. A procrastinação no TDAH é como um carro atolado: quanto mais você acelera sem tração, mais fundo ele afunda. Precisamos de "tábuas" para colocar embaixo dos pneus e ganhar movimento.',
      'As técnicas aqui não são sobre "força de vontade", mas sobre engenharia comportamental. O objetivo é diminuir a resistência inicial e aumentar a recompensa percebida pelo cérebro.',
      'Lembre-se: feito é melhor que perfeito, e "um pouco" é infinitamente melhor que "nada". Se você só conseguir lavar dois pratos, você já venceu a paralisia.'
    ],
    whyItHappens: 'A falta de regulação dopaminérgica faz com que tarefas de baixo estímulo sejam fisicamente dolorosas para o cérebro TDAH. Nós procrastinamos para buscar o "pico" de adrenalina do prazo final, que é o que finalmente nos faz mover.',
    whatToDo: [
      'Técnica Pomodoro adaptada (15 min foco / 5 min pausa).',
      'Body Doubling: trabalhe enquanto alguém está no ambiente (mesmo em silêncio).',
      'Gamificação: transforme a tarefa em um desafio contra o relógio.',
      'Use fones de ouvido com ruído marrom ou música lo-fi.',
      'Visualize o alívio de terminar a tarefa, não o peso de fazê-la.'
    ],
    exercise: {
      title: 'Explosão de 5 Minutos',
      steps: [
        'Escolha a tarefa mais "chata" da sua lista.',
        'Prometa a si mesmo que vai trabalhar nela por APENAS 5 minutos.',
        'Inicie o timer e vá com tudo.',
        'Quando o timer tocar, você tem permissão total para parar ou continuar.'
      ]
    }
  },
  {
    id: '4',
    categoryId: 'mente-foco',
    title: 'Como criar foco sem força de vontade',
    timeToRead: '5 min',
    whatIs: [
      'Força de vontade é um recurso finito, e para quem tem TDAH, ela acaba antes do café da manhã. Depender dela para focar é como tentar atravessar o oceano em um barquinho a remo. Precisamos construir um veleiro que use o vento a nosso favor.',
      'Criar foco é sobre design de ambiente. Se você tem que decidir focar, você já perdeu. O segredo é tornar o foco a única opção viável ou a mais interessante no momento.',
      'O foco no TDAH é como um feixe de luz rebelde: ele quer iluminar tudo, menos o que você precisa. Vamos aprender a colocar "antolhos" gentis para guiar essa luz.'
    ],
    whyItHappens: 'O sistema de busca de novidade do cérebro está sempre ligado. Qualquer notificação, movimento ou pensamento aleatório compete com a tarefa principal. O cérebro não consegue inibir esses distratores automaticamente como um cérebro neurotípico faria.',
    whatToDo: [
      'Limpe sua mesa: deixe apenas o necessário para a tarefa atual.',
      'Use bloqueadores de sites e aplicativos no celular.',
      'Crie um "ritual de entrada" para o trabalho (ex: um chá específico).',
      'Escreva sua única prioridade do dia em um post-it gigante.',
      'Mude de ambiente se sentir que travou em um lugar.'
    ],
    exercise: {
      title: 'Limpeza de Radar',
      steps: [
        'Olhe ao redor e identifique uma coisa que está te distraindo visualmente.',
        'Coloque essa coisa fora do seu campo de visão.',
        'Feche todas as abas do navegador que não são da tarefa atual.',
        'Respire fundo e diga em voz alta: "Agora eu vou fazer [tarefa]".'
      ]
    }
  },
  {
    id: '5',
    categoryId: 'mente-foco',
    title: 'Hiperfoco: seu superpoder',
    timeToRead: '6 min',
    whatIs: [
      'O hiperfoco é aquele estado onde o mundo desaparece e você se torna um com a tarefa. É intenso, produtivo e, muitas vezes, exaustivo. É o "lado B" da distração: se não conseguimos focar em nada, às vezes focamos demais em uma única coisa.',
      'Muitas das maiores invenções e obras de arte do mundo foram criadas em estados de hiperfoco TDAH. O desafio é que nem sempre hiperfocamos no que é útil. Podemos passar 6 horas pesquisando a história das colheres medievais em vez de pagar os boletos.',
      'Aprender a "surfar" a onda do hiperfoco sem se afogar nela é a habilidade definitiva. É sobre saber quando entrar e, principalmente, como sair desse estado.'
    ],
    whyItHappens: 'Quando encontramos algo que nos interessa profundamente, o cérebro TDAH libera uma enxurrada de dopamina. Isso desliga os filtros de cansaço, fome e tempo. É uma superestimulação do sistema de recompensa que nos mantém presos à atividade.',
    whatToDo: [
      'Aprenda a identificar os sinais de que você está entrando em hiperfoco.',
      'Coloque alarmes externos (longe do alcance) para te "puxar" de volta.',
      'Use o hiperfoco para tarefas complexas que exigem imersão.',
      'Certifique-se de ter água e comida por perto antes de começar.',
      'Planeje uma atividade de "descompressão" para depois do hiperfoco.'
    ],
    exercise: {
      title: 'Âncora de Realidade',
      steps: [
        'Defina um objetivo claro para o seu período de foco.',
        'Coloque um alarme para daqui a 30 minutos apenas para checar seu corpo.',
        'Quando o alarme tocar, beba um gole de água e estique as costas.',
        'Decida conscientemente se quer continuar por mais 30 minutos.'
      ]
    }
  },

  // CATEGORIA 2 — Emoções & Saúde Mental
  {
    id: '6',
    categoryId: 'emocoes-saude',
    title: 'Disregulação emocional no TDAH',
    timeToRead: '6 min',
    whatIs: [
      'Você já sentiu que suas emoções têm um volume que vai de 0 a 100 em segundos? Isso é a disregulação emocional. Enquanto outras pessoas sentem uma "chateação", você sente uma "catástrofe". Enquanto outros sentem "alegria", você sente uma "euforia incontrolável".',
      'Não é que você seja "dramático" ou "instável". É que o filtro que deveria suavizar o impacto das emoções no seu cérebro é mais fino. Você sente tudo com a pele viva.',
      'Entender isso ajuda a diminuir a vergonha. Suas reações intensas têm uma base biológica. O objetivo não é parar de sentir, mas aprender a não ser levado pela correnteza toda vez que chove.'
    ],
    whyItHappens: 'A conexão entre o sistema límbico (emoções) e o córtex pré-frontal (lógica) é mais fraca no TDAH. Quando uma emoção forte surge, ela assume o controle total do cérebro antes que a parte lógica consiga intervir para dizer "calma, não é tão grave assim".',
    whatToDo: [
      'Dê nome à emoção assim que ela surgir ("Isso é frustração").',
      'Use a técnica da temperatura: lave o rosto com água gelada.',
      'Afaste-se da situação por 5 minutos antes de reagir.',
      'Pratique a auto-observação sem julgamento.',
      'Lembre-se que a intensidade da emoção vai diminuir em breve.'
    ],
    exercise: {
      title: 'O Termômetro Emocional',
      steps: [
        'Feche os olhos e localize onde a emoção está no seu corpo (peito, garganta, estômago?).',
        'Dê uma nota de 1 a 10 para a intensidade agora.',
        'Respire fundo 3 vezes, expirando mais devagar do que inspirando.',
        'Observe se a nota baixou, mesmo que seja apenas um ponto.'
      ]
    }
  },
  {
    id: '7',
    categoryId: 'emocoes-saude',
    title: 'Lidando com frustração e impulsividade',
    timeToRead: '5 min',
    whatIs: [
      'A frustração para quem tem TDAH é como um fósforo em um barril de pólvora. Um pequeno erro, um objeto que cai ou uma crítica construtiva podem desencadear uma vontade enorme de desistir de tudo ou explodir.',
      'A impulsividade emocional nos faz dizer coisas de que nos arrependemos ou tomar decisões precipitadas para aliviar o desconforto do momento. É uma busca por alívio imediato, custe o que custar.',
      'Aprender a criar um "espaço" entre o estímulo e a resposta é o grande segredo. Esse espaço de poucos segundos é onde mora a sua liberdade.'
    ],
    whyItHappens: 'A baixa inibição de resposta é uma marca do TDAH. O cérebro tem dificuldade em "frear" o primeiro impulso. Além disso, a sensibilidade à rejeição (RSD) faz com que qualquer frustração pareça um ataque pessoal ou uma prova de incapacidade.',
    whatToDo: [
      'Crie uma "frase de segurança" para momentos de raiva (ex: "Agora não é hora de decidir").',
      'Use movimento físico para descarregar a energia da frustração.',
      'Escreva o que está sentindo em um papel e depois rasgue.',
      'Conte até dez (clássico, mas funciona se você realmente fizer).',
      'Peça um tempo em discussões: "Preciso de 10 minutos para me acalmar".'
    ],
    exercise: {
      title: 'Pausa de Impacto',
      steps: [
        'Sinta a tensão nos seus músculos agora.',
        'Contraia as mãos com força por 5 segundos e solte.',
        'Repita com os ombros e depois com os pés.',
        'Perceba como a descarga física ajuda a baixar a pressão emocional.'
      ]
    }
  },
  {
    id: '8',
    categoryId: 'emocoes-saude',
    title: 'TDAH e Ansiedade',
    timeToRead: '7 min',
    whatIs: [
      'TDAH e ansiedade são como dois vizinhos barulhentos que moram na sua cabeça. Muitas vezes, a ansiedade nasce do próprio TDAH: você fica ansioso porque sabe que esquece as coisas, porque teme perder prazos ou porque se sente sobrecarregado.',
      'É importante distinguir a ansiedade clínica da ansiedade "reativa" ao TDAH. Se você trata a ansiedade mas não as causas do TDAH, o ciclo nunca para. Você está sempre esperando o próximo erro acontecer.',
      'Acalmar a mente TDAH exige estratégias que tragam você de volta para o presente, diminuindo o ruído do "e se?" que a ansiedade adora criar.'
    ],
    whyItHappens: 'O cérebro TDAH está em constante estado de alerta devido às falhas frequentes na memória de trabalho e organização. Isso mantém o sistema nervoso simpático (luta ou fuga) ativado, gerando a sensação física de ansiedade constante.',
    whatToDo: [
      'Externalize tudo: tire as preocupações da cabeça e coloque no papel.',
      'Reduza o consumo de cafeína, que pode piorar a agitação.',
      'Pratique exercícios físicos regulares para queimar o excesso de cortisol.',
      'Use técnicas de aterramento (grounding) quando se sentir sobrecarregado.',
      'Aceite que você vai esquecer algumas coisas e crie sistemas para isso.'
    ],
    exercise: {
      title: 'Técnica 5-4-3-2-1',
      steps: [
        'Identifique 5 coisas que você pode ver agora.',
        '4 coisas que você pode tocar.',
        '3 coisas que você pode ouvir.',
        '2 coisas que você pode cheirar e 1 que pode sentir o gosto.',
        'Sinta como seus sentidos te trouxeram de volta para o agora.'
      ]
    }
  },
  {
    id: '9',
    categoryId: 'emocoes-saude',
    title: 'Autoestima e TDAH',
    timeToRead: '6 min',
    whatIs: [
      'Crescer com TDAH muitas vezes significa ouvir milhares de críticas negativas a mais do que outras pessoas. "Você é preguiçoso", "você não presta atenção", "você tem tanto potencial, mas...". Com o tempo, essas vozes externas viram sua voz interna.',
      'Sua autoestima foi ferida por tentar se encaixar em um molde que não foi feito para você. Você não é "menos", você é apenas diferente. Sua inteligência e valor não dependem da sua capacidade de organizar planilhas ou lembrar onde deixou a chave.',
      'Reconstruir a autoestima exige que você comece a celebrar suas vitórias "invisíveis" e pare de se punir por dificuldades que são biológicas.'
    ],
    whyItHappens: 'O acúmulo de experiências de fracasso percebido gera um viés cognitivo negativo. O cérebro TDAH tende a ignorar os sucessos (porque "era obrigação") e hiperfocar nos erros (porque "sou um desastre").',
    whatToDo: [
      'Faça uma lista das suas qualidades que não dependem de produtividade.',
      'Aprenda sobre TDAH para entender que seus erros não são falhas de caráter.',
      'Cerque-se de pessoas que entendem e apoiam seu funcionamento.',
      'Pratique a autocompaixão: fale consigo como falaria com um amigo.',
      'Celebre pequenas vitórias diárias, por menores que pareçam.'
    ],
    exercise: {
      title: 'Diário de Vitórias Invisíveis',
      steps: [
        'Pense em algo difícil que você fez hoje (mesmo que seja só levantar da cama).',
        'Escreva uma frase de agradecimento a si mesmo por ter tentado.',
        'Reconheça um talento seu que não tem nada a ver com trabalho.',
        'Sorria para si mesmo no espelho por 10 segundos.'
      ]
    }
  },
  {
    id: '10',
    categoryId: 'emocoes-saude',
    title: 'Como parar de se culpar',
    timeToRead: '5 min',
    whatIs: [
      'A culpa é o sentimento mais comum e mais inútil para quem tem TDAH. Nós nos culpamos por procrastinar, por esquecer aniversários, por perder objetos e por não sermos "normais". Mas a culpa não ajuda a focar, ela só drena a energia que você precisa para agir.',
      'Entenda a diferença entre responsabilidade e culpa. Responsabilidade é entender que você tem desafios e buscar ferramentas. Culpa é se chicotear por ter esses desafios. A culpa paralisa; a responsabilidade move.',
      'Você merece o mesmo perdão que daria a alguém com qualquer outra condição médica ou neurológica. Seu cérebro está fazendo o melhor que pode com a química que tem.'
    ],
    whyItHappens: 'A culpa é uma tentativa do cérebro de retomar o controle. "Se eu me sentir mal o suficiente, talvez eu não faça de novo". O problema é que no TDAH, o erro muitas vezes não é falta de vontade, então a punição da culpa só gera mais ansiedade e mais erros.',
    whatToDo: [
      'Substitua "eu deveria" por "eu gostaria".',
      'Quando errar, pergunte: "O que faltou no meu sistema?" em vez de "O que há de errado comigo?".',
      'Lembre-se que o TDAH é uma explicação, não uma desculpa, mas é uma explicação real.',
      'Pratique o desapego dos erros do passado.',
      'Foque no que você pode fazer nos próximos 5 minutos.'
    ],
    exercise: {
      title: 'Carta de Perdão Rápida',
      steps: [
        'Escreva em um papel o erro pelo qual você está se culpando agora.',
        'Diga em voz alta: "Eu me perdoo por isso. Meu cérebro é complexo e eu estou aprendendo".',
        'Respire fundo e imagine a culpa saindo com o ar.',
        'Foque em uma pequena ação positiva que você pode fazer agora.'
      ]
    }
  },

  // CATEGORIA 3 — Rotina & Organização
  {
    id: '11',
    categoryId: 'rotina-organizacao',
    title: 'Rotina que funciona para você',
    timeToRead: '7 min',
    whatIs: [
      'A maioria dos conselhos de rotina são feitos por pessoas organizadas para pessoas organizadas. Para o TDAH, uma rotina rígida é uma prisão. O que precisamos não é de uma agenda engessada, mas de um "esqueleto" flexível que nos dê suporte sem nos sufocar.',
      'Uma rotina TDAH deve ser baseada em ritmos, não em horários fixos. É sobre criar gatilhos que levem de uma atividade a outra de forma quase automática, diminuindo a carga de decisão do cérebro.',
      'Não tente mudar tudo de uma vez. Escolha um único hábito (como arrumar a cama ou checar a agenda) e foque nele até que não exija mais esforço.'
    ],
    whyItHappens: 'A dificuldade com funções executivas torna o planejamento e a manutenção de sequências de tarefas algo muito custoso. O cérebro prefere a novidade do caos à monotonia da rotina, mesmo que o caos seja doloroso.',
    whatToDo: [
      'Use a técnica do "empilhamento de hábitos" (habit stacking).',
      'Crie uma rotina matinal minimalista (máximo 3 passos).',
      'Prepare o seu "eu de amanhã" à noite (separe a roupa, a bolsa).',
      'Use lembretes visuais espalhados pela casa.',
      'Seja flexível: se quebrar a rotina um dia, volte no próximo sem drama.'
    ],
    exercise: {
      title: 'O Esqueleto da Manhã',
      steps: [
        'Escolha 3 coisas essenciais que você precisa fazer toda manhã.',
        'Defina um gatilho para a primeira (ex: ao desligar o alarme, bebo água).',
        'Escreva esses 3 passos em um papel e cole no espelho do banheiro.',
        'Visualize-se fazendo esses passos amanhã cedo.'
      ]
    }
  },
  {
    id: '12',
    categoryId: 'rotina-organizacao',
    title: 'Gestão de tempo e miopia temporal',
    timeToRead: '6 min',
    whatIs: [
      'Para o TDAH, o tempo é um conceito abstrato. Nós sofremos de "miopia temporal": o futuro parece muito longe e o presente é tudo o que existe. Por isso, 5 minutos podem parecer uma eternidade ou um segundo, dependendo do que estamos fazendo.',
      'Gerir o tempo não é sobre ter relógios, é sobre "ver" o tempo. Precisamos transformar o tempo invisível em algo visível e tátil.',
      'Aprender a estimar quanto tempo as tarefas realmente levam (e não quanto você gostaria que levassem) é a chave para parar de se atrasar e se sobrecarregar.'
    ],
    whyItHappens: 'A disfunção nos circuitos cerebrais que processam a passagem do tempo faz com que o TDAH tenha dificuldade em sequenciar eventos e prever durações. É uma falha no "relógio interno" do cérebro.',
    whatToDo: [
      'Use timers visuais (aqueles que mostram uma fatia vermelha diminuindo).',
      'Trabalhe com alarmes para tudo, inclusive para saber quando parar.',
      'Dobre sua estimativa inicial de tempo para qualquer tarefa.',
      'Use a técnica do "time boxing": reserve blocos de tempo para tarefas.',
      'Evite o "só mais uma coisinha" antes de sair de casa.'
    ],
    exercise: {
      title: 'Estimativa vs Realidade',
      steps: [
        'Escolha uma tarefa simples (ex: lavar a louça).',
        'Anote quanto tempo você acha que vai levar.',
        'Cronometre a execução real da tarefa.',
        'Compare os tempos e perceba como seu cérebro percebe o tempo.'
      ]
    }
  },
  {
    id: '13',
    categoryId: 'rotina-organizacao',
    title: 'Como não esquecer compromissos',
    timeToRead: '5 min',
    whatIs: [
      'Sua memória de trabalho é como um quadro branco pequeno demais: você escreve algo e logo precisa apagar para escrever outra coisa. Por isso, confiar na cabeça para lembrar de compromissos é uma receita para o desastre.',
      'A regra de ouro é: se não está no sistema externo, não existe. Você precisa de um "cérebro externo" confiável onde possa descarregar tudo sem medo.',
      'O segredo não é ter uma memória melhor, mas ter sistemas melhores que não dependam da sua memória.'
    ],
    whyItHappens: 'O TDAH afeta a memória de trabalho, que é a capacidade de manter informações na mente por curto prazo para usá-las. Além disso, a distração constante faz com que a informação nem chegue a ser gravada corretamente.',
    whatToDo: [
      'Anote TUDO imediatamente. Não confie no "depois eu anoto".',
      'Use um único calendário digital sincronizado em todos os dispositivos.',
      'Configure múltiplos alertas para compromissos importantes (1 dia antes, 1 hora antes, 10 min antes).',
      'Crie o hábito de checar sua agenda todas as manhãs e noites.',
      'Use notas autoadesivas em lugares óbvios (porta de saída, computador).'
    ],
    exercise: {
      title: 'Brain Dump (Descarrego)',
      steps: [
        'Pegue um papel e escreva todos os compromissos e tarefas que estão na sua cabeça agora.',
        'Não se preocupe com a ordem, apenas tire tudo da mente.',
        'Transfira o que tem data para o seu calendário.',
        'Sinta o alívio de não ter que "segurar" essas informações na cabeça.'
      ]
    }
  },
  {
    id: '14',
    categoryId: 'rotina-organizacao',
    title: 'Organização do ambiente físico',
    timeToRead: '6 min',
    whatIs: [
      'Para o cérebro TDAH, "fora da vista, fora da mente". Se você guarda algo em uma gaveta profunda, é provável que nunca mais veja. Ao mesmo tempo, o excesso de objetos visíveis gera um ruído que impede o foco.',
      'Organizar não é sobre deixar tudo bonito, é sobre diminuir o atrito. Se você perde 10 minutos procurando a chave todo dia, sua rotina já começa com um pico de cortisol e frustração.',
      'Crie "estações" para suas atividades e dê um endereço fixo para os objetos essenciais. Se a chave sempre mora no ganchinho ao lado da porta, você não precisa de memória para achá-la.'
    ],
    whyItHappens: 'Dificuldades com categorização e tomada de decisão tornam o ato de organizar algo exaustivo. O cérebro TDAH se sente sobrecarregado com muitas opções e acaba deixando tudo espalhado para não ter que decidir onde guardar.',
    whatToDo: [
      'Use caixas transparentes para ver o que tem dentro.',
      'Crie um "ponto de lançamento" perto da porta para chaves, carteira e celular.',
      'Regra do "um entra, um sai" para evitar acúmulo.',
      'Organize por frequência de uso, não por categoria estética.',
      'Dedique 5 minutos por dia para uma "limpeza de superfície".'
    ],
    exercise: {
      title: 'Missão de 5 Minutos: O Ponto de Lançamento',
      steps: [
        'Escolha um lugar fixo perto da porta para suas coisas essenciais.',
        'Limpe esse espaço agora.',
        'Coloque suas chaves e carteira lá.',
        'Prometa a si mesmo que esse será o "endereço oficial" desses objetos.'
      ]
    }
  },

  // CATEGORIA 4 — Relacionamentos
  {
    id: '15',
    categoryId: 'relacionamentos',
    title: 'TDAH nos relacionamentos amorosos',
    timeToRead: '7 min',
    whatIs: [
      'O TDAH pode trazer muita paixão e criatividade para um relacionamento, mas também muitos desafios. Esquecer datas, não ouvir com atenção ou ser impulsivo nas palavras pode ser interpretado pelo parceiro como falta de interesse ou desleixo.',
      'É comum cair no ciclo "pai/mãe e filho", onde um parceiro fica sobrecarregado com as tarefas e o outro se sente constantemente criticado. Quebrar esse padrão exige comunicação honesta e sistemas que funcionem para ambos.',
      'Entender que o TDAH é um terceiro elemento na relação ajuda a tirar a culpa das pessoas e focar na solução dos problemas práticos.'
    ],
    whyItHappens: 'A desatenção e a impulsividade afetam a reciprocidade emocional e a divisão de tarefas. A cegueira temporal pode fazer com que o parceiro TDAH pareça não valorizar o tempo do outro.',
    whatToDo: [
      'Explique como seu TDAH funciona para seu parceiro, sem usar como desculpa.',
      'Use calendários compartilhados para compromissos do casal.',
      'Crie momentos de "foco total" no parceiro, sem telas por perto.',
      'Peça desculpas sinceras quando o TDAH causar problemas, mas foque em como evitar na próxima.',
      'Valorize as qualidades que o TDAH traz, como a espontaneidade.'
    ],
    exercise: {
      title: 'Check-in de Conexão',
      steps: [
        'Mande uma mensagem carinhosa para seu parceiro agora.',
        'Pense em uma coisa que ele(a) fez por você recentemente e agradeça.',
        'Reserve 10 minutos hoje para ouvir como foi o dia dele(a) sem interrupções.',
        'Respire fundo e sinta a gratidão por essa conexão.'
      ]
    }
  },
  {
    id: '16',
    categoryId: 'relacionamentos',
    title: 'Como explicar seu TDAH',
    timeToRead: '5 min',
    whatIs: [
      'Muitas pessoas ainda acham que TDAH é "falta de educação" ou "frescura". Explicar sua condição pode ser intimidador, mas é essencial para criar limites saudáveis e pedir o suporte que você precisa.',
      'O segredo é focar no funcionamento do cérebro e nas soluções, não apenas nos problemas. Em vez de dizer "eu sou esquecido", tente "meu cérebro processa muita informação ao mesmo tempo, por isso anoto tudo para não perder nada".',
      'Você não deve explicações a todo mundo, mas para as pessoas próximas, isso pode transformar a convivência.'
    ],
    whyItHappens: 'O estigma social e a falta de informação geram preconceitos. Como o TDAH é um "transtorno invisível", as pessoas tendem a julgar o comportamento como intencional.',
    whatToDo: [
      'Use analogias simples (como a do rádio ou do carro sem freio).',
      'Foque em necessidades específicas (ex: "eu funciono melhor se você me mandar as tarefas por escrito").',
      'Seja direto e calmo, sem se colocar em posição de vítima.',
      'Indique livros ou vídeos curtos para quem quiser entender mais.',
      'Saiba que nem todo mundo vai entender, e tudo bem.'
    ],
    exercise: {
      title: 'O Meu Pitch de TDAH',
      steps: [
        'Escreva em uma frase como você explicaria seu TDAH para um colega.',
        'Escreva como explicaria para um familiar próximo.',
        'Pratique falar essas frases na frente do espelho.',
        'Sinta-se mais confiante para ter essa conversa quando necessário.'
      ]
    }
  },
  {
    id: '17',
    categoryId: 'relacionamentos',
    title: 'TDAH no trabalho',
    timeToRead: '7 min',
    whatIs: [
      'O ambiente de trabalho tradicional pode ser um pesadelo para o TDAH: reuniões longas, prazos rígidos e tarefas repetitivas. No entanto, sua capacidade de resolver problemas complexos e seu pensamento "fora da caixa" são ativos valiosos.',
      'Aprender a adaptar seu fluxo de trabalho é essencial para não se esgotar. Isso pode envolver desde o uso de fones de ouvido para cancelar ruído até a negociação de horários mais flexíveis.',
      'Não é necessário sair contando para todos sobre o diagnóstico, mas é fundamental conhecer seus direitos e as ferramentas que aumentam sua produtividade.'
    ],
    whyItHappens: 'A estrutura corporativa geralmente privilegia a atenção sustentada e a organização linear, áreas onde o TDAH tem mais dificuldade biológica.',
    whatToDo: [
      'Quebre grandes projetos em entregas diárias pequenas.',
      'Use ferramentas de gestão de tarefas (Trello, Notion, etc).',
      'Peça feedbacks frequentes para não se perder no caminho.',
      'Identifique seus horários de pico de energia e foque neles.',
      'Crie um ambiente de trabalho que minimize distrações visuais e sonoras.'
    ],
    exercise: {
      title: 'Priorização 1-3-5',
      steps: [
        'Escolha 1 tarefa grande para fazer hoje.',
        'Escolha 3 tarefas médias.',
        'Escolha 5 tarefas pequenas.',
        'Foque apenas na tarefa grande primeiro e sinta o progresso.'
      ]
    }
  },

  // CATEGORIA 5 — Sono & Energia
  {
    id: '18',
    categoryId: 'sono-energia',
    title: 'Por que seu sono é caótico',
    timeToRead: '6 min',
    whatIs: [
      'Muitas pessoas com TDAH são "corujas" por natureza. À noite, o mundo silencia, as distrações diminuem e o cérebro finalmente parece ligar. Isso leva à "procrastinação do sono por vingança": você fica acordado até tarde para sentir que tem controle sobre seu tempo.',
      'O problema é que a falta de sono destrói qualquer chance de foco no dia seguinte. É um ciclo vicioso onde o cansaço piora os sintomas do TDAH, e os sintomas impedem você de dormir cedo.',
      'Regular o sono não é sobre ter "disciplina", é sobre criar um ritual de desligamento que convença seu cérebro de que o dia acabou.'
    ],
    whyItHappens: 'Há uma prevalência maior de atraso na fase do sono no TDAH. Além disso, a mente agitada tem dificuldade em "desligar" os pensamentos, e a luz azul das telas inibe a produção de melatonina mais intensamente em cérebros sensíveis.',
    whatToDo: [
      'Crie um ritual de "desligamento" 1 hora antes de deitar.',
      'Evite telas (celular, TV) na cama.',
      'Use luzes quentes e baixas na casa à noite.',
      'Tente acordar no mesmo horário todos os dias, inclusive fins de semana.',
      'Use ruído branco ou meditações guiadas para acalmar os pensamentos.'
    ],
    exercise: {
      title: 'Ritual de Desligamento',
      steps: [
        'Coloque o celular para carregar longe da cama agora.',
        'Apague as luzes principais e deixe apenas um abajur.',
        'Faça 5 respirações profundas, focando apenas no ar entrando e saindo.',
        'Escreva uma coisa que você quer fazer amanhã para tirar da cabeça.'
      ]
    }
  },
  {
    id: '19',
    categoryId: 'sono-energia',
    title: 'Alimentação e TDAH',
    timeToRead: '5 min',
    whatIs: [
      'O que você come afeta diretamente como seu cérebro funciona. Picos de açúcar seguidos de quedas bruscas podem causar irritabilidade e névoa mental (brain fog), piorando muito a desatenção.',
      'Muitas vezes, quem tem TDAH esquece de comer ou busca alimentos ultraprocessados para ter dopamina rápida. Aprender a manter o açúcar no sangue estável é uma das ferramentas mais poderosas de manejo de sintomas.',
      'Não se trata de dietas restritivas, mas de nutrir o cérebro com o que ele precisa para produzir neurotransmissores de forma mais equilibrada.'
    ],
    whyItHappens: 'O cérebro consome muita energia, e o cérebro TDAH, que está sempre em alta rotação, precisa de combustível constante e de qualidade. A falta de proteínas e gorduras boas pode prejudicar a síntese de dopamina e noradrenalina.',
    whatToDo: [
      'Inclua proteína em todas as refeições, especialmente no café da manhã.',
      'Tenha lanches saudáveis e fáceis sempre à mão (castanhas, frutas).',
      'Mantenha-se hidratado: a desidratação piora muito a concentração.',
      'Evite excesso de açúcar e corantes artificiais se notar que eles te agitam.',
      'Não pule refeições importantes para evitar a "fome de lobo" e a impulsividade alimentar.'
    ],
    exercise: {
      title: 'Check-in de Combustível',
      steps: [
        'Beba um copo de água agora.',
        'Pense na sua última refeição: ela tinha proteína?',
        'Planeje um lanche saudável para daqui a pouco.',
        'Perceba se você está sentindo fome ou apenas sede.'
      ]
    }
  },
  {
    id: '20',
    categoryId: 'sono-energia',
    title: 'Gerenciando sua energia',
    timeToRead: '6 min',
    whatIs: [
      'Sua energia não é constante ao longo do dia. Você provavelmente tem picos de criatividade e vales de exaustão total. Tentar forçar produtividade durante um vale de energia é como tentar dirigir um carro sem gasolina.',
      'Aprender a mapear seus níveis de energia ajuda a colocar as tarefas certas nos momentos certos. Tarefas chatas exigem energia alta; tarefas criativas podem fluir melhor em momentos de relaxamento.',
      'Gerenciar energia é mais importante do que gerenciar tempo. Se você está exausto, 1 hora de trabalho não rende nada.'
    ],
    whyItHappens: 'O esforço mental constante para focar e filtrar estímulos consome muito mais energia no cérebro TDAH. Isso leva à "fadiga de decisão" e ao esgotamento mental mais rápido do que em pessoas neurotípicas.',
    whatToDo: [
      'Identifique seus horários de "gênio" e de "zumbi".',
      'Faça pausas reais (sem telas) ao longo do dia.',
      'Use a técnica de "descanso ativo" (caminhada curta, alongamento).',
      'Aprenda a dizer não para não se sobrecarregar.',
      'Respeite seus limites: se o cérebro travou, às vezes o melhor é parar.'
    ],
    exercise: {
      title: 'Mapa de Energia Rápido',
      steps: [
        'De 1 a 10, quanta energia mental você tem agora?',
        'Qual é a tarefa mais importante que você pode fazer com essa energia?',
        'Se a energia estiver baixa, faça um alongamento de 1 minuto.',
        'Respire fundo e aceite seu nível atual de energia.'
      ]
    }
  },

  // CATEGORIA 6 — Vícios & Impulsividade
  {
    id: '21',
    categoryId: 'vicios-impulsividade',
    title: 'TDAH e comportamentos impulsivos',
    timeToRead: '6 min',
    whatIs: [
      'A impulsividade no TDAH pode se manifestar de muitas formas: compras por impulso, comer sem fome, falar sem pensar ou tomar decisões de vida repentinas. É a busca incessante por aquele "clique" de satisfação imediata.',
      'Muitas vezes, agimos antes que a parte lógica do cérebro consiga processar as consequências. É como se o pedal do freio estivesse frouxo.',
      'Desenvolver estratégias de "atraso deliberado" é a melhor forma de lidar com isso. Não se trata de proibir, mas de dar tempo para o cérebro pensar.'
    ],
    whyItHappens: 'A baixa atividade no córtex pré-frontal orbital está ligada à dificuldade em avaliar riscos e adiar gratificação. O cérebro prioriza a recompensa imediata sobre os benefícios de longo prazo.',
    whatToDo: [
      'Use a regra das 24 horas para compras online (deixe no carrinho).',
      'Crie barreiras físicas para seus impulsos (ex: deixe o cartão longe).',
      'Pratique a pausa antes de responder a mensagens provocativas.',
      'Identifique os gatilhos emocionais que disparam sua impulsividade.',
      'Perdoe-se pelos impulsos passados e foque no próximo freio.'
    ],
    exercise: {
      title: 'O Espaço do Respiro',
      steps: [
        'Pense em algo que você quer fazer por impulso agora.',
        'Respire fundo e conte até 30 devagar.',
        'Pergunte-se: "Eu preciso disso agora ou é apenas meu cérebro buscando dopamina?".',
        'Decida esperar apenas mais 5 minutos antes de agir.'
      ]
    }
  },
  {
    id: '22',
    categoryId: 'vicios-impulsividade',
    title: 'Identificando padrões viciantes',
    timeToRead: '7 min',
    whatIs: [
      'Pessoas com TDAH têm um risco maior de desenvolver vícios, sejam eles em substâncias, jogos, redes sociais ou até em trabalho. Isso acontece porque o cérebro está sempre tentando "se automedicar" para compensar a falta de dopamina.',
      'O vício muitas vezes começa como uma ferramenta de foco ou relaxamento que sai do controle. Identificar esses padrões cedo é fundamental para retomar as rédeas da sua vida.',
      'Substituir vícios destrutivos por "vícios saudáveis" (como exercícios ou hobbies criativos) é uma estratégia comum e eficaz.'
    ],
    whyItHappens: 'A deficiência crônica de dopamina cria uma vulnerabilidade biológica a qualquer coisa que promova um pico rápido desse neurotransmissor. O cérebro "aprende" o caminho mais curto para o prazer e tenta repeti-lo obsessivamente.',
    whatToDo: [
      'Monitore o tempo que você gasta em atividades "dopaminérgicas" (redes sociais, jogos).',
      'Busque ajuda profissional se sentir que perdeu o controle.',
      'Encontre fontes saudáveis de dopamina (exercícios, música, conexões reais).',
      'Evite situações de alto risco quando estiver cansado ou estressado.',
      'Seja honesto consigo mesmo sobre seus padrões de consumo.'
    ],
    exercise: {
      title: 'Substituição Consciente',
      steps: [
        'Identifique um hábito que você quer diminuir.',
        'Escolha uma atividade saudável para fazer no lugar (ex: ler 2 páginas).',
        'Quando sentir a vontade do hábito antigo, faça a nova atividade por 2 minutos.',
        'Reconheça seu esforço em mudar o padrão.'
      ]
    }
  }
];
