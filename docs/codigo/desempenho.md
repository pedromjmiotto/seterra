# Desempenho

Meça antes e depois, com o processador 6 vezes mais lento. O computador esconde o problema.

- **Tela primeiro, mapa depois:** `usePintou` segura o que é pesado até a tela aparecer.
- **Mapa em WebGL (rodada 439):** `mapaGl.ts` desenha a cada quadro; `malha.ts` faz os triângulos fora da linha principal. O limite é 16 ms por quadro no celular: na simulação, a placa deve ficar perto de 1 ms (`quadros.mjs`).
- **Durante o gesto, não mexa no SVG das regiões:** são até 800 formas, e mudar uma medida CSS ou `pointer-events` nelas custa 15 a 35 ms. O toque usa `regiaoEm`. Elas ficam em `formasRef`, meio segundo atrasadas: quem precisa da posição na hora usa a malha.
- **Nada de `clientWidth` ou `getBoundingClientRect` a cada quadro (rodada 440):** meça uma vez por gesto. Confira com `CPU=8 node ferramentas/quadros.mjs`: nenhum quadro perdido.
- **Nada de criar listas em código que roda por país a cada quadro, ou por ponto de fronteira (rodada 441):** nem `const [a, b] = [x, y]`. O lixo se acumula, e a limpeza do navegador trava o mapa por até 0,1 s, segundos depois.
- **Nada de medir fronteira na hora do toque (rodada 442):** `lugarDoNome` mede nas folgas e guarda.
- **Formas invisíveis numa camada que se move custam até 10 ms por quadro (rodada 444):** sem mouse, somem com `display: none` durante o gesto e voltam em `acertarFormas`. `visibility` não serve: refaz o estilo de cada uma no primeiro quadro.
- **`touch-action` do mapa só muda com o dedo fora da tela (rodada 444):** trocar refaz o estilo de todas as formas.
- **Quadro perdido com o mapa parado não conta (rodada 443):** no limite do zoom nada muda, e o navegador pula o quadro.
- **Regra de fonte (`@font-face`) pesa na limpeza de memória (rodada 446):** 397 delas eram metade da pausa. O build só leva as que têm letra usada em `src/`; texto vindo de fora de `src/` cairia na fonte do aparelho. Meça com `limpeza.mjs`.
- **Conte objetos, não só MB (rodada 445):** pesa menos que as fontes, mas alivia o celular; veja com `memoria.mjs`. Dado grande vai em texto (`JSON.parse`), forma só vira objeto quando usada (`comForma`), texto longo se monta com lista e `join`, (`src/data/emTexto.ts`), e muitos números vão num `Float64Array`.
- **Memória fixa também trava (rodada 443):** quanto mais o jogo guarda, mais longa é a limpeza. O "Mais quizzes" só vem no Modo treino ou na Busca; da fonte de países, só `paisesFonte.json`.
- **`d` das regiões é calculado só quando lido:** espalhar (`{...r}`) ou filtrar por ele calcula todos os contornos detalhados de uma vez.
- **Preparar nas folgas:** `adiantarMapa` calcula o mapa enquanto a pessoa escolhe o modo.
- **Sem corte (rodada 397):** `semCorte` pula a procura do meridiano de corte do D3 em quem não o cruza. O desenho sai igual (`semCorte.test.ts`). Todo contorno ou medida nova deve passar por ele.
- **Contas fixas adiantadas (rodada 397):** `adiantarPaises` mede limites e centro de cada país nas folgas, logo depois de abrir o jogo.
- **Dedo na tela:** durante o gesto, contorno leve; o detalhado entra depois. Afastando, o leve entra no meio do gesto (rodada 395).
- **Já tentado (rodada 395):** forçar essa troca no mesmo quadro (`flushSync`). O ganho se confundiu com a variação da medida. Desfeito.
- Arrastar já roda a 60 quadros por segundo na simulação.

## Medidas de 2026-12-25 (rodada 375, 6 vezes mais lento)
| Toque | Responde em | Maior pausa depois |
|---|---|---|
| Menus | 24 a 190 ms | cerca de 20 ms |
| Domínio Europa ou América (rodada 384) | 31 a 67 ms | 83 a 128 ms |
| Domínio Ásia ou Oceania (rodada 384) | cerca de 30 ms | 259 a 387 ms |
| Mundo inteiro | cerca de 30 ms | 199 a 227 ms |
| Região do estudo (rodada 383) | 92 a 236 ms | 70 a 115 ms |

- **Buscar (rodada 396):** o mundo e os continentes ficam prontos em cerca de 6 s; o quiz abre em 0,05 a 0,07 s, contra 0,35 a 0,55 s. Aberto antes disso, demora como antes. O preparo causa uma pausa de 0,1 a 0,2 s, só depois de 0,6 s sem escrever.
- **Ainda lento:** "Ponto de vista do mapa", nos Ajustes (0,17 a 0,29 s: relê todos os países), e o Caribe no estudo, se aberto logo (até 0,3 s).
- **"Países com fronteira com a China" e "Membros da OPEP" (rodada 397):** pausa de 0,30 a 0,36 s, contra 0,48 s. Desde a rodada 398, os oito mapas de membros e fronteiras são preparados na lista, em cerca de 4 s: abrem em 0,06 s. Antes desse tempo, demoram como na 397.
- Letra no Digitar: 9 ms. "Mapa realista" (rodada 393): 1,5 a 2,2 s para o relevo aparecer, com pausa de até 90 ms. Ligado ou não, arrastar e aproximar são iguais.
- Responder, terminar e recomeçar um quiz (rodada 393): 16 a 78 ms.
- **Já tentado (rodada 380):** calcular o mapa do domínio em fatias antes de mostrá-lo. A travada cai para 265 ms, mas o mapa aparece até 0,4 s depois. Desfeito.
- Abrir o app (rodada 400, celular 6 vezes mais lento): "Começar" responde em 0,13 a 0,27 s (28 aberturas), contra 0,31 a 0,46 s na 398. A lista de mapas aparece em 0,11 s, contra 0,28 a 0,33 s.
  - Vem pronto no app, sem conta na abertura: o globo (`globo.json`) e os contornos leves dos países (`paisesLeves.json`).
  - As tabelas das outras escritas (337 KB) entram 1,5 s depois, em partes: `src/fontes/escritas.ts`. Não volte a importá-las no `main.tsx`.
- Tocar em "Jogar" sem esperar nada (rodada 401): o mundo aparece em 0,32 a 0,41 s, contra 0,45 a 0,64 s; domínio da Ásia, pausa de cerca de 0,3 s, contra 0,43 s. No mundo e nos continentes, `projetarDireto` (`mapaGeometria.ts`) projeta ponto a ponto; o D3 só entra em trecho longo ou que cruza o corte. `semCorte.test.ts` exige o mesmo resultado do D3.
- **Já tentado (rodada 399):** gravar os dados grandes como texto (`json.stringify` no Vite). Não abriu mais rápido. Desfeito.
- **Cuidado com o medidor:** até a rodada 399, os robôs ligavam `Runtime.enable`, e o navegador lia o app inteiro de novo. A abertura parecia 0,3 a 0,4 s mais lenta. Medidas de abertura anteriores não se comparam com as novas.
- **Cuidado com o medidor:** `toques.mjs` às vezes conta o mapa que entra depois como se fosse a resposta. Na dúvida, repita e compare.

- **Centro dos lugares pronto em arquivo (rodada 513):** `centrosLugares.json`, de `scripts/dados/build-centros-lugares.mjs`. Medir todos os rios ou lagos ao abrir o quiz parava de 41 a 60 ms no próprio toque (4x mais lento). Um teste avisa se um lugar mudar sem refazer o arquivo.

- **Mapa de um país em fatias (rodada 514):** ler o arquivo, simplificar os contornos, achar a fronteira dos vizinhos e medir cada parte vão em pedaços de uns 8 a 15 ms (`emFatias`, em `folga.ts`; `medidasDoPaisAdiantadas`). De uma vez, a Rússia parava a tela por 203 a 251 ms (4x mais lento); agora, 39 a 42.
- **O que se guarda por país vai pela lista de coordenadas (rodada 514):** `partePrincipal` devolve um objeto novo a cada chamada, e guardar pela geometria não servia para nada.
- **Já tentado (rodada 514):** esconder as formas do SVG até a placa de vídeo assumir o mapa. A parada ficou igual, e o mapa apareceu até 0,07 s depois. Desfeito.
- **Ainda lento:** montar as formas do mapa ao abrir (40 a 50 ms no mundo e no domínio); metade é o navegador medindo as formas novas. A primeira abertura depois de ligar o navegador leva o dobro.

- **Fronteira só com quem pode encostar (rodada 515):** `podemSeTocar` compara as caixas antes de procurar ponto por ponto. No Canadá, a busca em todos os vizinhos parava a tela por 270 a 287 ms (4x mais lento).
- **Países com ilhas em quadros (rodada 515):** `enquadrarComQuadros` faz a conta do `fitExtent` com as medidas das folgas, e os vizinhos cortados pela borda também são medidos nelas.
- **Estados Unidos e ilhas em quadro (rodada 516):** `medidorDosEua` mede cada parte uma vez, nas folgas; a caixa das ilhas em quadro fica guardada.
- **Ainda lento:** a primeira abertura depois de ligar o navegador (até 91 ms).

- **Símbolo fora da fonte do jogo para a tela (rodada 517):** o "⟲" do mapa custava uns 20 ms na primeira abertura, porque o navegador procurava outra fonte no aparelho. Símbolo novo: use um desenho de `IconesInicio.tsx`. Ainda há um: 🔑, em Códigos.
- **Testado e sem ganho (rodada 517):** desenhar 300 formas escondidas antes, para aquecer o navegador (cerca de 10%).

- **Quadro isolado de 42 a 54 ms ao mexer no mapa (rodada 519):** é a limpeza de memória do navegador, sem código do jogo no quadro; a memória cai na mesma hora (71 para 47 MB). Diminui se os contornos ocuparem menos memória (ver "Limpeza de memória" em `docs/pendencias/fazer.md`).

- **Contornos da placa de vídeo em fatias (rodada 522):** `criarMapaGl` calculava o `dLeve` de todas as peças de uma vez antes de mandar ao trabalhador, uns 50 ms (4x mais lento) no país que ainda não tinha aberto. Agora são fatias de 6 ms, em `juntar`. O destaque do mini-mapa também saiu da montagem.

- **Medir abertura sem atrapalhar (rodada 523):** um laço de `requestAnimationFrame` ligado entre os toques acaba com as folgas, e o app não se adianta. Ligue-o só durante a medida (`primeiro-toque.mjs`). Tela com mapa montada direto precisa de `ComMapaPronto`: quem toca rápido chega antes de o adiantamento terminar.
