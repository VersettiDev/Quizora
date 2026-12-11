import type { CategoryId, DifficultyId, Question } from "../types/quiz.ts";

type Entry = readonly [string, readonly [string, string, string, string], number, string];

function group(
  category: CategoryId,
  difficulty: DifficultyId,
  entries: readonly Entry[],
): Question[] {
  return entries.map(([prompt, answers, correctIndex, explanation], index) => ({
    id: `${category}-${difficulty}-${index + 1}`,
    category,
    difficulty,
    prompt,
    answers,
    correctIndex,
    explanation,
  }));
}

export const questions: readonly Question[] = [
  ...group("gerais", "facil", [
    [
      "Quantos lados tem um triângulo?",
      ["Dois", "Três", "Quatro", "Cinco"],
      1,
      "Um triângulo é um polígono com três lados e três ângulos.",
    ],
    [
      "Quantos minutos há em uma hora?",
      ["30", "45", "60", "100"],
      2,
      "Uma hora é dividida em 60 minutos; cada minuto tem 60 segundos.",
    ],
    [
      "Qual é a moeda oficial do Brasil?",
      ["Peso", "Euro", "Dólar", "Real"],
      3,
      "O real é a moeda brasileira desde 1994.",
    ],
    [
      "Qual destes objetos mede a temperatura?",
      ["Termômetro", "Balança", "Régua", "Bússola"],
      0,
      "O termômetro mede a temperatura. Balanças medem massa e bússolas indicam direções.",
    ],
    [
      "Qual destes alimentos é produzido pelas abelhas?",
      ["Leite", "Mel", "Azeite", "Farinha"],
      1,
      "As abelhas produzem mel a partir do néctar e de outras substâncias açucaradas que coletam.",
    ],
  ]),
  ...group("gerais", "medio", [
    [
      "Qual é o menor número primo?",
      ["0", "1", "2", "3"],
      2,
      "O número 2 tem exatamente dois divisores positivos: 1 e 2. O número 1 não é primo.",
    ],
    [
      "Quem escreveu Dom Casmurro?",
      ["Machado de Assis", "José de Alencar", "Jorge Amado", "Graciliano Ramos"],
      0,
      "Dom Casmurro, de Machado de Assis, foi publicado em 1899.",
    ],
    [
      "O que um barômetro mede?",
      ["Velocidade do vento", "Umidade do ar", "Temperatura", "Pressão atmosférica"],
      3,
      "O barômetro mede a pressão atmosférica, uma grandeza importante para a previsão do tempo.",
    ],
    [
      "Qual é a soma dos ângulos internos de um triângulo na geometria plana?",
      ["90°", "180°", "270°", "360°"],
      1,
      "Na geometria euclidiana plana, os três ângulos internos de um triângulo somam 180 graus.",
    ],
    [
      "Qual unidade equivale a mil metros?",
      ["Centímetro", "Milímetro", "Quilômetro", "Decímetro"],
      2,
      "O prefixo quilo indica mil. Um quilômetro corresponde a 1.000 metros.",
    ],
  ]),
  ...group("gerais", "dificil", [
    [
      "Qual é o valor do número romano XLIX?",
      ["39", "49", "59", "69"],
      1,
      "XL representa 40 e IX representa 9. Juntos, formam 49.",
    ],
    [
      "De quantas maneiras podemos ordenar três livros diferentes em uma prateleira?",
      ["3", "9", "6", "12"],
      2,
      "São 3 escolhas para a primeira posição, 2 para a segunda e 1 para a última: 3 × 2 × 1 = 6.",
    ],
    [
      "Qual é o próximo número da sequência 1, 1, 2, 3, 5, 8?",
      ["10", "11", "12", "13"],
      3,
      "Na sequência de Fibonacci, cada termo é a soma dos dois anteriores: 5 + 8 = 13.",
    ],
    [
      "Qual palavra é um palíndromo?",
      ["Arara", "Janela", "Caderno", "Planeta"],
      0,
      "Arara pode ser lida da esquerda para a direita e da direita para a esquerda da mesma forma.",
    ],
    [
      "Se dois dados comuns forem lançados, qual é a probabilidade de ambos mostrarem 6?",
      ["1/6", "1/12", "1/36", "1/18"],
      2,
      "Os lançamentos são independentes: 1/6 × 1/6 = 1/36.",
    ],
  ]),
  ...group("ciencia", "facil", [
    [
      "Qual planeta é conhecido como o Planeta Vermelho?",
      ["Vênus", "Marte", "Júpiter", "Saturno"],
      1,
      "Marte tem uma aparência avermelhada devido à presença de óxidos de ferro em sua superfície.",
    ],
    [
      "Qual órgão humano bombeia o sangue?",
      ["Pulmão", "Rim", "Coração", "Estômago"],
      2,
      "O coração bombeia sangue, mantendo a circulação pelo corpo.",
    ],
    [
      "Como se chama a passagem da água líquida para o estado sólido?",
      ["Fusão", "Evaporação", "Condensação", "Solidificação"],
      3,
      "A solidificação transforma um líquido em sólido. No caso da água, forma-se gelo.",
    ],
    [
      "Qual estrela está no centro do Sistema Solar?",
      ["Sol", "Sirius", "Vega", "Betelgeuse"],
      0,
      "O Sol é a estrela em torno da qual orbitam os planetas do Sistema Solar.",
    ],
    [
      "Qual processo permite às plantas produzir açúcares usando luz?",
      ["Digestão", "Fotossíntese", "Fermentação", "Evaporação"],
      1,
      "Na fotossíntese, plantas usam energia luminosa para produzir açúcares a partir de água e dióxido de carbono.",
    ],
  ]),
  ...group("ciencia", "medio", [
    [
      "Qual elemento químico tem o símbolo O?",
      ["Ouro", "Ósmio", "Oxigênio", "Hidrogênio"],
      2,
      "O símbolo O representa o oxigênio. O ouro, por exemplo, é representado por Au.",
    ],
    [
      "Qual organela está associada à maior parte da produção de ATP na respiração celular aeróbica?",
      ["Mitocôndria", "Ribossomo", "Lisossomo", "Complexo golgiense"],
      0,
      "A mitocôndria realiza etapas da respiração celular que produzem grande parte do ATP nas células eucarióticas aeróbicas.",
    ],
    [
      "Qual gás é mais abundante na atmosfera terrestre?",
      ["Oxigênio", "Dióxido de carbono", "Hélio", "Nitrogênio"],
      3,
      "O nitrogênio corresponde a cerca de 78% do volume do ar seco da atmosfera terrestre.",
    ],
    [
      "Qual é a unidade de força no Sistema Internacional?",
      ["Joule", "Newton", "Watt", "Pascal"],
      1,
      "O newton é a unidade de força. Joule mede energia; watt, potência; pascal, pressão.",
    ],
    [
      "Qual partícula do átomo possui carga elétrica negativa?",
      ["Próton", "Nêutron", "Elétron", "Núcleo"],
      2,
      "O elétron tem carga negativa; o próton, positiva; e o nêutron não possui carga elétrica líquida.",
    ],
  ]),
  ...group("ciencia", "dificil", [
    [
      "Qual é o número atômico do carbono?",
      ["4", "6", "8", "12"],
      1,
      "O número atômico indica a quantidade de prótons no núcleo. Todo átomo de carbono possui seis prótons.",
    ],
    [
      "Na escala de pH, uma solução com pH 3 é classificada como quê?",
      ["Básica", "Neutra", "Ácida", "Sempre saturada"],
      2,
      "Em condições usuais, pH abaixo de 7 indica acidez; acima de 7, basicidade.",
    ],
    [
      "Qual lei relaciona corrente, tensão e resistência pela expressão V = R × I?",
      ["Lei de Hooke", "Lei de Boyle", "Lei de Faraday", "Lei de Ohm"],
      3,
      "A lei de Ohm relaciona tensão, resistência e corrente em condutores ôhmicos.",
    ],
    [
      "Qual base nitrogenada do RNA ocupa o lugar da timina presente no DNA?",
      ["Uracila", "Guanina", "Citosina", "Adenina"],
      0,
      "O RNA utiliza uracila, enquanto o DNA utiliza timina.",
    ],
    [
      "Como se chama a mudança de direção de uma onda ao passar entre meios com velocidades de propagação diferentes?",
      ["Reflexão", "Difração", "Refração", "Interferência"],
      2,
      "A refração ocorre na passagem entre meios e pode mudar a direção de propagação, exceto em incidência normal.",
    ],
  ]),
  ...group("historia", "facil", [
    [
      "Em que ano foi proclamada a Independência do Brasil?",
      ["1500", "1822", "1889", "1930"],
      1,
      "A Independência do Brasil foi proclamada em 7 de setembro de 1822.",
    ],
    [
      "Qual civilização construiu as pirâmides de Gizé?",
      ["Romana", "Inca", "Egípcia", "Viking"],
      2,
      "As pirâmides de Gizé foram construídas no Egito Antigo como monumentos funerários reais.",
    ],
    [
      "Qual destes povos viveu na América antes da chegada dos europeus?",
      ["Romanos", "Fenícios", "Vikings da Escandinávia", "Maias"],
      3,
      "Os maias desenvolveram sua civilização na Mesoamérica muito antes da colonização europeia.",
    ],
    [
      "Quem foi o primeiro imperador do Brasil?",
      ["Dom Pedro I", "Dom Pedro II", "Dom João VI", "Deodoro da Fonseca"],
      0,
      "Dom Pedro I tornou-se o primeiro imperador do Brasil em 1822.",
    ],
    [
      "Qual cidade foi a primeira capital do Brasil colonial?",
      ["Rio de Janeiro", "Salvador", "Brasília", "São Paulo"],
      1,
      "Salvador foi fundada em 1549 e tornou-se a primeira capital do Brasil colonial.",
    ],
  ]),
  ...group("historia", "medio", [
    [
      "Em que ano a família real portuguesa chegou ao Brasil?",
      ["1750", "1822", "1808", "1889"],
      2,
      "A corte portuguesa chegou ao Brasil em 1808, após deixar Portugal durante as guerras napoleônicas.",
    ],
    [
      "Qual lei aboliu a escravidão no Brasil em 1888?",
      ["Lei Áurea", "Lei do Ventre Livre", "Lei Eusébio de Queirós", "Lei dos Sexagenários"],
      0,
      "A Lei Áurea, assinada em 13 de maio de 1888, aboliu legalmente a escravidão no Brasil.",
    ],
    [
      "Em qual país começou a Revolução Industrial?",
      ["França", "Brasil", "Japão", "Grã-Bretanha"],
      3,
      "A Revolução Industrial começou na Grã-Bretanha no século XVIII, com destaque para a mecanização da produção.",
    ],
    [
      "A queda da Bastilha é um marco de qual processo histórico?",
      ["Revolução Russa", "Revolução Francesa", "Reforma Protestante", "Unificação Italiana"],
      1,
      "A tomada da Bastilha, em 14 de julho de 1789, é um dos principais símbolos da Revolução Francesa.",
    ],
    [
      "Em que ano foi proclamada a República no Brasil?",
      ["1822", "1888", "1889", "1891"],
      2,
      "A República foi proclamada em 15 de novembro de 1889, encerrando a monarquia brasileira.",
    ],
  ]),
  ...group("historia", "dificil", [
    [
      "Qual tratado de 1494 dividiu áreas de exploração entre Portugal e Castela?",
      ["Tratado de Madri", "Tratado de Tordesilhas", "Tratado de Versalhes", "Tratado de Utrecht"],
      1,
      "O Tratado de Tordesilhas estabeleceu uma linha divisória entre as áreas reivindicadas por Portugal e Castela.",
    ],
    [
      "Qual civilização antiga desenvolveu a escrita cuneiforme?",
      ["Asteca", "Romana", "Suméria", "Inca"],
      2,
      "A escrita cuneiforme surgiu na Mesopotâmia entre os sumérios, com sinais impressos em argila.",
    ],
    [
      "Qual acordo de 1648 é associado ao fim da Guerra dos Trinta Anos?",
      ["Congresso de Viena", "Tratado de Paris", "Paz de Augsburgo", "Paz de Vestfália"],
      3,
      "Os acordos da Paz de Vestfália, em 1648, encerraram a Guerra dos Trinta Anos na Europa.",
    ],
    [
      "A Revolução dos Cravos ocorreu em qual país, em 1974?",
      ["Portugal", "Espanha", "Itália", "Grécia"],
      0,
      "A Revolução dos Cravos, em 25 de abril de 1974, encerrou a ditadura portuguesa.",
    ],
    [
      "Qual movimento de 1789 em Minas Gerais defendia a ruptura com a Coroa portuguesa?",
      [
        "Guerra dos Emboabas",
        "Revolta da Vacina",
        "Inconfidência Mineira",
        "Revolução Farroupilha",
      ],
      2,
      "A Inconfidência Mineira foi uma conspiração separatista de 1789, reprimida antes de sua execução.",
    ],
  ]),
  ...group("geografia", "facil", [
    [
      "Qual é a capital do Brasil?",
      ["Salvador", "Brasília", "Rio de Janeiro", "São Paulo"],
      1,
      "Brasília é a capital federal do Brasil desde sua inauguração, em 1960.",
    ],
    [
      "Qual é o maior oceano em extensão?",
      ["Atlântico", "Índico", "Pacífico", "Ártico"],
      2,
      "O Pacífico é o maior e mais profundo oceano do planeta.",
    ],
    [
      "Em qual continente fica o Brasil?",
      ["Europa", "Ásia", "África", "América do Sul"],
      3,
      "O Brasil fica na América do Sul e faz fronteira com a maioria dos países desse continente.",
    ],
    [
      "Qual linha imaginária divide a Terra em hemisférios Norte e Sul?",
      ["Linha do Equador", "Meridiano de Greenwich", "Trópico de Câncer", "Círculo Polar Ártico"],
      0,
      "A Linha do Equador corresponde à latitude zero e divide os hemisférios Norte e Sul.",
    ],
    [
      "Qual destes países faz fronteira terrestre com o Brasil?",
      ["Chile", "Argentina", "México", "Portugal"],
      1,
      "A Argentina faz fronteira com o Brasil. Chile e Equador não compartilham fronteira com o território brasileiro.",
    ],
  ]),
  ...group("geografia", "medio", [
    [
      "Qual bioma brasileiro é caracterizado por vegetação de savana?",
      ["Pampa", "Caatinga", "Cerrado", "Mata Atlântica"],
      2,
      "O Cerrado é uma savana tropical com gramíneas, arbustos e árvores frequentemente de troncos retorcidos.",
    ],
    [
      "Qual cadeia montanhosa percorre a porção oeste da América do Sul?",
      ["Andes", "Alpes", "Himalaia", "Atlas"],
      0,
      "A Cordilheira dos Andes se estende pela borda ocidental da América do Sul.",
    ],
    [
      "Qual país tem Tóquio como capital?",
      ["China", "Coreia do Sul", "Tailândia", "Japão"],
      3,
      "Tóquio é a capital do Japão e está localizada na ilha de Honshu.",
    ],
    [
      "Qual instrumento indica os pontos cardeais usando o campo magnético terrestre?",
      ["Barômetro", "Bússola", "Pluviômetro", "Sismógrafo"],
      1,
      "A agulha de uma bússola se orienta pelo campo magnético da Terra.",
    ],
    [
      "Qual destes países é atravessado pelo deserto do Saara?",
      ["Índia", "Austrália", "Argélia", "Canadá"],
      2,
      "O Saara ocupa grande parte do norte da África, incluindo uma extensa área da Argélia.",
    ],
  ]),
  ...group("geografia", "dificil", [
    [
      "Qual meridiano é a referência de longitude zero?",
      ["Meridiano de Paris", "Meridiano de Greenwich", "Meridiano de Roma", "Meridiano de Lisboa"],
      1,
      "O meridiano de Greenwich é a referência convencional de longitude zero.",
    ],
    [
      "Qual estreito separa a Ásia da América do Norte?",
      ["Gibraltar", "Magalhães", "Bering", "Bósforo"],
      2,
      "O Estreito de Bering separa o extremo leste da Ásia do Alasca, na América do Norte.",
    ],
    [
      "Como se chama o encontro em que uma placa tectônica mergulha sob outra?",
      ["Erosão", "Sedimentação", "Intemperismo", "Subducção"],
      3,
      "A subducção ocorre em limites convergentes, quando uma placa mergulha sob outra em direção ao manto.",
    ],
    [
      "Qual projeção cartográfica preserva ângulos locais, mas aumenta áreas próximas aos polos?",
      ["Mercator", "Peters", "Azimutal equidistante", "Mollweide"],
      0,
      "A projeção de Mercator é conforme: preserva ângulos locais, mas distorce fortemente áreas em altas latitudes.",
    ],
    [
      "Qual é a capital da Nova Zelândia?",
      ["Auckland", "Christchurch", "Wellington", "Hamilton"],
      2,
      "Wellington é a capital da Nova Zelândia. Auckland é a maior cidade do país.",
    ],
  ]),
  ...group("tecnologia", "facil", [
    [
      "Qual dispositivo é usado principalmente para digitar em um computador?",
      ["Monitor", "Teclado", "Impressora", "Caixa de som"],
      1,
      "O teclado é um dispositivo de entrada usado para inserir letras, números e comandos.",
    ],
    [
      "Qual destes programas é um navegador web?",
      ["Excel", "Photoshop", "Firefox", "Calculadora"],
      2,
      "O Firefox é um navegador usado para acessar páginas na web.",
    ],
    [
      "O que significa a sigla CPU?",
      [
        "Central de Programas do Usuário",
        "Controle de Portas USB",
        "Código Padrão Universal",
        "Unidade Central de Processamento",
      ],
      3,
      "CPU significa Unidade Central de Processamento, responsável por executar instruções do computador.",
    ],
    [
      "Qual destes dispositivos armazena arquivos?",
      ["SSD", "Monitor", "Mouse", "Microfone"],
      0,
      "Um SSD é uma unidade de armazenamento que utiliza memória flash.",
    ],
    [
      "Qual destas ações cria uma cópia de segurança dos arquivos?",
      ["Formatar", "Fazer backup", "Excluir", "Renomear"],
      1,
      "Um backup é uma cópia que permite recuperar dados em caso de perda ou falha.",
    ],
  ]),
  ...group("tecnologia", "medio", [
    [
      "Qual linguagem descreve a estrutura de páginas web?",
      ["CSS", "SQL", "HTML", "Bash"],
      2,
      "HTML é uma linguagem de marcação que organiza a estrutura e o conteúdo das páginas web.",
    ],
    [
      "Qual é a principal função do CSS em uma página web?",
      [
        "Definir a apresentação visual",
        "Armazenar tabelas de dados",
        "Resolver nomes de domínio",
        "Executar o sistema operacional",
      ],
      0,
      "CSS controla a apresentação, como cores, fontes, espaçamentos e disposição dos elementos.",
    ],
    [
      "Qual protocolo adiciona criptografia TLS à comunicação HTTP?",
      ["FTP", "SMTP", "DNS", "HTTPS"],
      3,
      "HTTPS utiliza TLS para proteger a comunicação HTTP em trânsito.",
    ],
    [
      "Qual sistema de controle de versão permite registrar alterações no código?",
      ["JPEG", "Git", "HDMI", "PDF"],
      1,
      "Git mantém um histórico de alterações e oferece recursos como branches e commits.",
    ],
    [
      "Qual número decimal corresponde ao binário 1010?",
      ["8", "9", "10", "12"],
      2,
      "No sistema binário, 1010 corresponde a 8 + 2 = 10.",
    ],
  ]),
  ...group("tecnologia", "dificil", [
    [
      "Qual é a complexidade de busca binária em uma coleção ordenada?",
      ["O(n²)", "O(log n)", "O(n)", "O(2ⁿ)"],
      1,
      "A busca binária reduz o intervalo de busca aproximadamente pela metade a cada etapa.",
    ],
    [
      "Qual estrutura de dados segue o princípio LIFO?",
      ["Fila", "Árvore", "Pilha", "Grafo"],
      2,
      "LIFO significa último a entrar, primeiro a sair; esse é o comportamento de uma pilha.",
    ],
    [
      "Qual serviço traduz nomes de domínio para endereços IP?",
      ["TLS", "CSS", "USB", "DNS"],
      3,
      "O DNS permite consultar registros que associam nomes de domínio a endereços IP e outras informações.",
    ],
    [
      "Qual operação booleana só resulta em verdadeiro quando ambas as entradas são verdadeiras?",
      ["AND", "OR", "XOR", "NOT"],
      0,
      "A operação AND exige que as duas entradas sejam verdadeiras para produzir verdadeiro.",
    ],
    [
      "Qual propriedade descreve uma função que devolve a mesma saída para a mesma entrada e não causa efeitos externos?",
      ["Mutável", "Assíncrona", "Pura", "Recursiva"],
      2,
      "Uma função pura depende apenas de suas entradas e não modifica estado externo.",
    ],
  ]),
  ...group("entretenimento", "facil", [
    [
      "Qual instrumento costuma ter 88 teclas?",
      ["Violino", "Piano", "Flauta", "Violão"],
      1,
      "Um piano moderno padrão tem 88 teclas: 52 brancas e 36 pretas.",
    ],
    [
      "Em qual jogo o objetivo é dar xeque-mate?",
      ["Dominó", "Damas", "Xadrez", "Ludo"],
      2,
      "No xadrez, o xeque-mate acontece quando o rei está ameaçado e não há jogada legal que elimine a ameaça.",
    ],
    [
      "Qual destes personagens é um encanador dos videogames?",
      ["Sonic", "Kirby", "Link", "Mario"],
      3,
      "Mario é o personagem da Nintendo tradicionalmente apresentado como encanador.",
    ],
    [
      "Qual destes instrumentos pertence à família das cordas?",
      ["Violino", "Trompete", "Clarinete", "Tambor"],
      0,
      "O violino produz som pela vibração de cordas, geralmente friccionadas por um arco.",
    ],
    [
      "Qual arte é apresentada em uma sala de cinema?",
      ["Escultura", "Cinema", "Arquitetura", "Cerâmica"],
      1,
      "O cinema conta histórias e apresenta ideias por meio de imagens em movimento, frequentemente acompanhadas de som.",
    ],
  ]),
  ...group("entretenimento", "medio", [
    [
      "Quem escreveu a série literária O Senhor dos Anéis?",
      ["C. S. Lewis", "Jules Verne", "J. R. R. Tolkien", "George Orwell"],
      2,
      "J. R. R. Tolkien criou a Terra-média e escreveu O Senhor dos Anéis.",
    ],
    [
      "Qual compositor escreveu a Nona Sinfonia, conhecida pelo tema da Ode à Alegria?",
      ["Beethoven", "Mozart", "Vivaldi", "Chopin"],
      0,
      "Ludwig van Beethoven incluiu o tema da Ode à Alegria no último movimento de sua Nona Sinfonia.",
    ],
    [
      "Em qual franquia aparece o personagem Darth Vader?",
      ["Star Trek", "Matrix", "Duna", "Star Wars"],
      3,
      "Darth Vader é um dos personagens centrais da saga Star Wars.",
    ],
    [
      "Qual peça do xadrez se move em formato de L?",
      ["Bispo", "Cavalo", "Torre", "Rainha"],
      1,
      "O cavalo se move duas casas em um eixo e uma no outro, formando um L, e pode saltar sobre peças.",
    ],
    [
      "Qual gênero musical brasileiro está associado à batida de João Gilberto?",
      ["Frevo", "Maracatu", "Bossa nova", "Forró"],
      2,
      "A bossa nova ganhou destaque no fim dos anos 1950, com a batida de violão de João Gilberto.",
    ],
  ]),
  ...group("entretenimento", "dificil", [
    [
      "Qual diretor realizou o filme A Viagem de Chihiro?",
      ["Akira Kurosawa", "Hayao Miyazaki", "Isao Takahata", "Satoshi Kon"],
      1,
      "A Viagem de Chihiro foi dirigido por Hayao Miyazaki no Studio Ghibli.",
    ],
    [
      "Quem pintou Guernica?",
      ["Salvador Dalí", "Claude Monet", "Pablo Picasso", "Vincent van Gogh"],
      2,
      "Pablo Picasso pintou Guernica em 1937, em resposta ao bombardeio da cidade durante a Guerra Civil Espanhola.",
    ],
    [
      "Qual termo musical indica aumento gradual de intensidade sonora?",
      ["Adagio", "Staccato", "Diminuendo", "Crescendo"],
      3,
      "Crescendo indica que a intensidade deve aumentar gradualmente; diminuendo indica o contrário.",
    ],
    [
      "Qual escritor criou o detetive Sherlock Holmes?",
      ["Arthur Conan Doyle", "Agatha Christie", "Edgar Allan Poe", "Charles Dickens"],
      0,
      "Arthur Conan Doyle apresentou Sherlock Holmes em Um Estudo em Vermelho, publicado em 1887.",
    ],
    [
      "No teatro, como se chama um texto falado por um único personagem de forma prolongada?",
      ["Coro", "Rubrica", "Monólogo", "Cenografia"],
      2,
      "Um monólogo é uma fala prolongada de um único personagem, que pode expor pensamentos ou se dirigir ao público.",
    ],
  ]),
];

export const questionById = new Map(questions.map((question) => [question.id, question]));
