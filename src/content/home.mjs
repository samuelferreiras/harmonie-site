// Textos da página inicial. Edite aqui e rode `npm run build`.
// toxina: true = some do site quando mostrarToxina for false em site.config.mjs.

export const tratamentos = [
  // area: Rosto | Couro cabeludo | Corpo. queixa = o problema que a pessoa sente; nome = o procedimento indicado.
  { area: 'Rosto', queixa: 'Poros entupidos, cravos e oleosidade', nome: 'Limpeza de pele profunda', desc: 'Remove o acúmulo que deixa a pele opaca e oleosa.' },
  { area: 'Rosto', queixa: 'Linhas de expressão na testa e ao redor dos olhos', toxina: true, nome: 'Toxina botulínica (botox)', desc: 'Suaviza as linhas sem tirar a sua expressão.' },
  { area: 'Rosto', queixa: 'Marcas de acne e textura irregular', nome: 'Microagulhamento', desc: 'Estimula a renovação da pele para um aspecto mais uniforme.' },
  { area: 'Rosto', queixa: 'Pele áspera, sem viço e com penugem', nome: 'Dermaplaning', desc: 'Tira células mortas e penugem e deixa a pele lisa ao toque.' },
  { area: 'Couro cabeludo', queixa: 'Couro cabeludo oleoso e fios sem vigor', nome: 'Cuidado capilar', desc: 'Limpa resíduos e cuida da raiz para fios mais saudáveis.' },
  { area: 'Corpo', queixa: 'Corpo tenso e pesado no dia a dia', nome: 'Ventosaterapia', desc: 'Alivia a sensação de tensão acumulada na rotina.' },
];

// Fotos em public/img/casos (nome.webp e, se houver, nome.avif). w/h = tamanho real do arquivo.
export const casos = [
  { img: 'caso1', titulo: 'Cuidado facial · poros e viço', w: 721, h: 1280 },
  { img: 'caso2', titulo: 'Cuidado facial · textura da pele', w: 723, h: 1280 },
  { img: 'caso3', titulo: 'Cuidado capilar · couro cabeludo', w: 960, h: 1280 },
  { img: 'caso4', titulo: 'Cuidado facial · limpeza de pele', w: 723, h: 1280 },
];

// Depoimentos reais, com autorização das clientes.
export const depoimentos = [
  { texto: "Aproximadamente 3 meses de microagulhamento capilar e já estou muito feliz com a evolução! Já aparecem fiozinhos novos na parte da frente, e as falhas dentro do couro cabeludo também melhoraram muito. Ainda temos um caminho pela frente, mas ver esses resultados já é muito gratificante. É seguir com constância!", nome: "Cliente", trat: "Microagulhamento capilar" },
  { texto: "Nossa, minha pele nunca esteve tão boa!!! Fora a qualidade dos produtos e a leveza da sua mão, doeu nadaa. Obrigada!", nome: "Isabela", trat: "Tratamento facial" },
  { texto: "Eu amei o resultado. Mesmo na primeira sessão já teve uma melhora incrível: as manchas melhoraram e ela tá com um brilho de outro mundo!", nome: "Eduarda", trat: "Tratamento facial" },
  { texto: "Procurei o serviço porque queria melhorar a textura da pele. Depois de algumas semanas já comecei a perceber o rosto mais lisinho. As marquinhas de acne diminuíram ao longo das sessões, e gostei de sair sabendo como cuidar da pele em casa.", nome: "Ana Karla", trat: "Microagulhamento" },
  { texto: "Amei a limpeza de pele! Minha pele ficou super macia, limpinha e com um brilho que eu não via há tempos. Atendimento maravilhoso, super atenciosa e cuidadosa. Com certeza vou voltar!", nome: "Ana Beatriz", trat: "Limpeza de pele" },
];

// Certificações. status: 'ok' (concluída) ou 'andamento'.
export const certificacoes = [
  { titulo: 'Limpeza de Pele Premium', status: 'ok', icon: 'award' },
  { titulo: 'Microagulhamento', status: 'ok', icon: 'award' },
  { toxina: true, titulo: 'Toxina botulínica (botox)', status: 'ok', icon: 'award' },
  { titulo: '28º Congresso Vida Estética e 13º Vida Estética Inject', status: 'ok', icon: 'graduation-cap' },
];

export const duvidas = [
  { pergunta: 'Tenho medo de ficar artificial.',
    resposta: 'É um medo comum, e por isso nada começa sem avaliação. O plano respeita os traços de cada pessoa e não inclui sessão a mais. Se algo não for indicado para você, isso é dito com clareza.' },
  { toxina: true, pergunta: 'Botox deixa o rosto congelado?',
    resposta: 'Não precisa deixar. A dose e os pontos de aplicação são definidos na avaliação, observando o seu rosto em movimento. A ideia é suavizar as linhas, não tirar a expressão. O efeito dura em média de 4 a 6 meses e varia de pessoa para pessoa.' },
  { pergunta: 'Minha pele é sensível. Posso fazer?',
    resposta: 'Na avaliação, a pele é analisada de perto e o protocolo é escolhido para o seu tipo de pele. Se algum procedimento não for indicado agora, você fica sabendo na hora.' },
  { pergunta: 'Tenho cravos e acne que não melhoram. Limpeza resolve?',
    resposta: 'A limpeza desobstrui os poros e ajuda muito, mas a acne tem várias causas. Na avaliação, vemos o que faz sentido no seu caso e, quando necessário, indicamos o acompanhamento com um dermatologista.' },
  { pergunta: 'Quantas sessões vou precisar?',
    resposta: 'Depende do que você quer tratar e de como a sua pele responde. A estimativa vem na avaliação, antes de você decidir, sem sessão a mais.' },
  { pergunta: 'Dói?',
    resposta: 'Depende do procedimento. Na limpeza de pele, a extração pode causar um desconforto leve. Antes de cada atendimento, você sabe o que vai sentir, e a sessão pausa sempre que você pedir.' },
  { pergunta: 'Quais são as formas de pagamento?',
    resposta: 'Aceitamos cartão de débito, cartão de crédito, Pix e dinheiro.' },
];

// Opções do formulário: o que aparece no botão e o que vai na mensagem do WhatsApp.
export const queixas = [
  { botao: 'Poros e cravos', mensagem: 'Limpeza de pele' },
  { botao: 'Textura da pele', mensagem: 'Textura da pele' },
  { toxina: true, botao: 'Linhas de expressão', mensagem: 'Linhas de expressão' },
  { botao: 'Couro cabeludo', mensagem: 'Couro cabeludo' },
  { botao: 'Corpo', mensagem: 'Corpo / ventosaterapia' },
  { botao: 'Ainda não sei', mensagem: 'Ainda não sei' },
];
