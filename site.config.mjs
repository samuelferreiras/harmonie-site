// Dados da clínica. Tudo que se repete no site (WhatsApp, endereço, horários, domínio) muda só aqui.

export const site = {
  url: 'https://harmonieclinic.com.br',
  nome: 'HARMONIE | Estética',
  responsavel: 'Gabriella Prestes',
  cnpj: '69.675.225/0001-44',
  publicadoEm: '2026-12-29',

  whatsapp: '5561995226767', // só números: país + DDD + número
  email: 'harmonieclinica7@gmail.com',
  instagram: 'https://www.instagram.com/gabiprestesestetica/',

  endereco: {
    rua: 'Quadra 100, Comércio Local, Conj. B1, Lote 02, Loja 02',
    cidade: 'Santa Maria',
    uf: 'DF',
    cep: '72500-404',
  },
  mapa: 'https://www.google.com/maps/dir/?api=1&destination=Quadra+100+Com%C3%A9rcio+Local+Conjunto+B1+Lote+02+Santa+Maria+DF+72500-404',

  // dias: 0 = domingo ... 6 = sábado. Sem abre/fecha = fechado.
  horarios: [
    { rotulo: 'Segunda a sexta', dias: [1, 2, 3, 4, 5], abre: '09:00', fecha: '19:00' },
    { rotulo: 'Sábado', dias: [6], abre: '13:00', fecha: '16:00' },
    { rotulo: 'Domingo', dias: [0] },
  ],

  // false = tira do site tudo sobre toxina botulínica (card, artigo, dúvida, certificado, opção do formulário).
  mostrarToxina: true,
};
