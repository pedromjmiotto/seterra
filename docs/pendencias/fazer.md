# Ainda por fazer

**Pequeno, pode entrar num ciclo**
- Abrir o mundo ainda prende a tela por uns 100 ms (4x mais lento): criar as formas (45 ms) e medi-las (35 ms). Medir com `abertura.mjs`.
- Modo domínio: a primeira abertura da sessão no Domínio da Ásia ainda para uns 90 ms, e a lista de cidades da Índia também (4x mais lento, rodada 472).
- Modo estudo: abrir uma região ainda para de 26 a 48 ms (4x mais lento, rodada 506; eram 50 a 75). Na América Central, o que sobra vem nos quadros em que os cartões entram; a causa não foi medida.
- Mais quizzes: as fronteiras com Brasil, China, Índia e Rússia param de 56 a 74 ms ao abrir (4x mais lento, rodada 475), na montagem do mapa. Os 70 quizzes foram medidos; oceanos, rios e lagos ficam perto de 50.
- Tablet em pé, Digitar: ponta de Hokkaido, uma ilhota das Filipinas e 42% de uma província da Coreia do Norte sob os botões.
- Contorno dos rios: conferir se algum está incompleto.
- **Próximo:** as 100 coisas mais antigas, da 1ª à 100ª: [mais-antigas.md](mais-antigas.md).
- **Próximo:** placar on-line, desenho em `planos/PLACAR_ONLINE.md` (espera a conta da Cloudflare).
- **Próximo:** caixa de sugestões na Cloudflare: escrever o serviço e religar o ramo local `caixa-de-sugestoes`.
- Limpeza de memória: os contornos de todos os países ficam abertos (uns 350 mil objetos), mesmo no quiz de um país só. Abrir só ao usar, como rios e ilhas. Estudado na 489: no Mundo, todos são usados; nos quizzes de um país, a estimativa é de só uns 20% menos objetos, e `mesmaLista`, `mesmaPeca` e os `WeakMap` comparam a própria `geometry`. Só vale com medida que mostre pausa.


**Depende de sim, fonte ou aparelho**
- "Cordilheira Lesser Khingan" e outros lugares sem tradução na fonte.
- Reproduzir a demora de 2 a 3 segundos do celular do usuário.
- Testar em celular e tablet de verdade.

**Parado**
- 32 idiomas e escrita da direita para a esquerda.
- Capitais de Madagascar, mais perguntas em Estreitos, bandeiras das províncias da China (item 205).

- Nomes na língua local em khmer, laosiano, armênio, georgiano, cingalês e taana usam a fonte do aparelho, porque o jogo não traz fonte para essas escritas. Precisa baixar os pacotes Noto (pede um sim do usuário).

- Quizzes de estados com algo ainda 20% ou mais escondido ao abrir (rodada 521): Dinamarca (Bornholm fica fora da tela, nos dois tamanhos) e, só em 320 x 568, Guiné Equatorial (40% de uma província sob os botões), Reino Unido e EUA (20% de um estado sob a régua).
