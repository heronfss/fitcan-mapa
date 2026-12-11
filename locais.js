// Dados de cada local/rua exibidos no painel "Informações gerais".
// Chave = nome da rua exatamente como aparece na lista. Todos os campos são opcionais.
// Rua com entrada aqui = local de participante: mostra os botões Instagram/WhatsApp
// (desativados enquanto o dado não existir) e o espaço de foto.
// Campos: nome, cat (Cultural | Esporte/Lazer | Gastronomia | Ponto Turístico),
//   instagram ("@perfil"), whatsapp ("21999999999"), fotos (["fotos/arquivo.jpg"]),
//   obs, trem, onibus, dica
// Participantes inscritos que ainda nao tem endereco no mapa (aparecem no topo da lista).
window.SEMLOCAL = [
  {
    nome: "Estúdio de Podcast Baixada Empreendedora",
    cat: "Cultural", bairro: "Centro", virtual: true,
    obs: "Estúdio de podcast (audiovisual). O primeiro podcast voltado à Economia Criativa: Baixada Empreendedora."
  }
];
window.LOCAIS = {
  "Estrada Nilo Peçanha": {
    nome: "Praça Mateus Vieira do Amaral",
    cat: "Cultural", bairro: "Olinda",
    lat: -22.814658, lon: -43.411088,
    end: "Estrada Nilo Peçanha, s/n · Olinda · Nilópolis - RJ (posição aproximada no mapa)",
    obs: "Praça bem situada, hoje ociosa, com potencial para ocupações e intervenções multiculturais."
  },
  "Rua Doutor Campos Salles": {
    nome: "Fórum de Economia Solidária de Nilópolis",
    curto: "Fórum de Economia Solidária",
    cat: "Cultural", bairro: "Centro",
    lat: -22.80139, lon: -43.415975,
    end: "Rua Doutor Campos Salles · Centro · Nilópolis - RJ (posição aproximada no mapa)",
    obs: "Ponto de Cultura fundado em 31 de julho de 2010 e formado majoritariamente por mulheres. Promove feiras, oficinas e formações com artesanato, gastronomia e saberes populares, também de forma itinerante em praças e espaços públicos."
  },
  "Rua Fernando Gonçalves de Almeida": {
    nome: "Ponto de Cultura Casa de Artes Irmãs Martins",
    curto: "Casa de Artes Irmãs Martins",
    cat: "Cultural",
    obs: "Ponto de Cultura Casa de Artes Irmãs Martins\nRua Fernando Gonçalves de Almeida, 1163 · Cabuís\n\nPonto de Cultura ativo desde 2014, com atividades gratuitas para todas as idades: rodas de conversa, cineclube, oficinas de produção cultural, artesanato, dança, teatro, contação de histórias e poesia. O espaço também é cedido a profissionais que queiram realizar seus projetos."
  },
  "Rua Doutor Manoel Reis": {
    nome: "O Clã Pub",
    curto: "O Clã Pub",
    cat: "Cultural",
    lat: -22.8154304, lon: -43.4179819, bairro: "Centro",
    end: "Rua Doutor Manoel Reis, 656 · Centro · Nilópolis - RJ · CEP 26515-402",
    obs: "O Clã Pub\n\nUm dos poucos lugares com rock de qualidade da cidade. Pub de proposta temática, ambiente descontraído e programação musical aos fins de semana."
  },
  "Estrada Marechal Castelo Branco": {
    nome: "Campeão Petiscos",
    lat: -22.8087487, lon: -43.4315926,
    end: "Estrada Marechal Castelo Branco, 1395 · Nilópolis - RJ",
    cat: "Gastronomia",
    obs: "Campeão Petiscos, gastronomia."
  }
};
