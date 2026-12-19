// Gera src/data/disputas.json: territórios disputados por 2 ou mais países.
// Conhecimento do modelo, pedido do usuário em 2026-12-16 (sem arquivo de fonte). Para revisão.
// Formato: nome | países (ISO2, separados por vírgula) | nota
import { writeFileSync } from 'node:fs'
import { TRAD } from './disputas-traducoes.mjs'

const TABELA = `
Caxemira|IN,PK,CN|Em conflito. O território está dividido: a Índia controla a maior parte, o Paquistão a região oeste e a China o Aksai Chin.
Arunachal Pradesh|IN,CN|Em conflito. A Índia administra o estado, e a China o reivindica como parte do Tibete.
Essequibo|GY,VE|Em conflito. A Guiana administra a região, e a Venezuela a reivindica.
Malvinas, Geórgia do Sul e Sandwich do Sul|GB,AR|Em conflito. O Reino Unido administra os territórios, e a Argentina os reivindica.
Gibraltar|GB,ES|Em conflito. O Reino Unido administra o território, e a Espanha o reivindica.
Ilhas Kurilas|RU,JP|Em conflito. A Rússia administra as ilhas, e o Japão reivindica as do sul.
Dokdo (Takeshima)|KR,JP|Em conflito. A Coreia do Sul administra as ilhas, e o Japão as reivindica.
Ilhas Senkaku (Diaoyu)|JP,CN,TW|Em conflito. O Japão administra as ilhas; a China e Taiwan as reivindicam.
Taiwan|TW,CN|Em conflito. Taiwan se governa por conta própria, e a China o reivindica como parte do seu território.
Mar da China Meridional (Spratly, Paracel e Scarborough)|CN,VN,PH,MY,BN,TW|Em conflito. Vários países reivindicam ilhas e recifes; a China reivindica a maior parte do mar.
Colinas de Golã|IL,SY|Em conflito. Israel administra a maior parte do Golã, e a Síria o reivindica.
Cisjordânia e Faixa de Gaza|IL,PS|Em conflito. Israel controla a maior parte desses territórios, e a Palestina os reivindica.
Chipre do Norte|CY,TR|Em conflito. A Turquia controla o norte da ilha, e o Chipre reivindica todo o território.
Transnístria|MD|Em conflito. Região separatista de fato independente, sem reconhecimento de país membro da ONU; a Moldávia a reivindica.
Abecásia e Ossétia do Sul|GE,RU|Em conflito. A Geórgia as reivindica; a Rússia as reconhece como países independentes.
Nagorno-Karabakh|AZ,AM|Em conflito. O Azerbaijão reivindica a região, que era controlada por separatistas armênios até 2023.
Kosovo|XK,RS|Em conflito. O Kosovo declarou independência em 2008, e a Sérvia não reconhece.
Saara Ocidental|MA,EH|Em conflito. Marrocos controla a maior parte; a Frente Polisário reivindica a independência.
Ceuta e Melilha|ES,MA|Em conflito. A Espanha administra as cidades, e Marrocos as reivindica.
Triângulo de Halaib|EG,SD|Em conflito. Egito e Sudão reivindicam a região.
Abyei|SS,SD|Em conflito. Região disputada entre o Sudão do Sul e o Sudão.
Ilha Navassa|US,HT|Em conflito. Os Estados Unidos administram a ilha, e o Haiti a reivindica.
Belize e Guatemala|BZ,GT|Em conflito. A Guatemala reivindica parte do território de Belize.
Ilhas Abu Musa e Tunbs|IR,AE|Em conflito. O Irã controla as ilhas, e os Emirados Árabes Unidos as reivindicam.
Ilhotas Imia (Kardak)|GR,TR|Em conflito. As ilhotas do mar Egeu são reivindicadas pelos dois países.
Antártida (reivindicações sobrepostas)|AR,CL,GB,NZ,AU,NO,FR|Reivindicações sobrepostas. O Tratado da Antártida (1959) suspende essas reivindicações.
Somalilândia|SO|Em conflito. Região que se declarou independente em 1991, sem reconhecimento de nenhum país; a Somália a reivindica.
Crimeia e Sebastopol|RU,UA|Em conflito. A Rússia controla o território desde 2014, e a Ucrânia o reivindica.
Donetsk, Lugansk, Zaporíjia e Quérson|RU,UA|Em conflito. Parte do território é controlada pela Rússia desde 2022, e a Ucrânia o reivindica.
`
// Cada idioma novo ganha nomeXx e notaXx (mesmo padrão de nomeEn/notaEn); a ordem segue a TABELA.
const saida = TABELA.trim().split('\n').map((linha, i) => {
  const [nome, paises, nota] = linha.split('|')
  const extra = {}
  for (const [code, lista] of Object.entries(TRAD)) {
    const sufixo = code.charAt(0).toUpperCase() + code.slice(1)
    extra['nome' + sufixo] = lista[i][0]
    extra['nota' + sufixo] = lista[i][1]
  }
  return { nome, paises: paises.split(','), nota, ...extra }
})
writeFileSync('src/data/disputas.json', JSON.stringify(saida, null, 2) + '\n')
console.log('disputas:', saida.length)
