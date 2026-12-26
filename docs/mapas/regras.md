# Mapa: o que não pode quebrar

1. **Sem mar falso.** Nada além dos polos, em celular, tablet e computador, ao abrir, afastando e arrastando. É o defeito que mais voltou: confira toda vez que mexer em zoom, altura ou enquadramento (`ferramentas/mar-falso.mjs`).
2. **Países do quiz inteiros ao abrir**, fora de baixo da barra, da pergunta, dos botões de zoom, do mini-mapa e da caixa de escrever (`enquadramento.mjs`, `cobertura.mjs`, `tapado.mjs`). Nos quizzes de um país (Clicar), os botões de zoom e o mini-mapa trocam de canto sozinhos quando cobrem regiões (`escolherCanto`, em `MiniMapa.tsx`).
3. **Zoom inicial é o mínimo.** No fim do quiz de continente, o mapa se aproxima dos países (`noFim`, no `GeoMap`); afastar volta aos polos.
   Nos continentes, o mapa só anda para os lados até o país do quiz que ficou fora da tela (`alcanceLateral`).
   Mapa dentro de página (domínio, estudo): no tamanho inicial, o dedo na vertical rola a página (`rolaPagina`, no `GeoMap`).
4. **Vizinhos em verde escuro**, passados como `contexto`.
5. **Nome e seta da resposta** aparecem na cópia do mundo que está na tela, fora da régua, dos botões e do mini-mapa (`desviar`, em `rotulos.ts`; confira com `ferramentas/nomes.mjs`).
   A resposta revelada aparece inteira: o mapa afasta e anda só o que for preciso (rodada 432). Ilhas muito distantes, como Galápagos, ficam fora da conta.
6. **O lugar pedido vale** se estiver a até 4 pixels do dedo; ilhotas aceitam 16. Toque num amontoado aproxima, em vez de contar erro.
7. **Vizinhos juntos por quadrado do mapa** (`juntarPorArea`). Num desenho só, o mundo inteiro é repintado a cada movimento (era 95% da pintura e travava o celular); um por país, o quiz demora a abrir. Vale para qualquer desenho grande: os rios tinham o mesmo defeito. Confira com `ferramentas/placa.mjs`: tarefa acima de 40 ms é travada certa no celular. Medidas `--px`, `--k` e `--lupa` só nos grupos `.com-medidas`, nunca no mapa inteiro.
8. **Fronteiras de uma grossura só** (0,5 px): os dois países usam a mesma malha, e nenhum tem traço próprio. Confira de perto com `ferramentas/foto.mjs`.
9. **No realista, tudo tem relevo**, até as ilhotas (`.ilhota-chao`).
10. Quem conserta um mapa confere os outros: o mesmo código desenha todos.

## Aceitos ou ainda abertos
- Em 320 x 568, cerca de dez países têm uma divisão em parte sob um botão (rodada 378).
- Bornholm (Dinamarca) e um pedaço do Bahrein abrem fora da tela no celular; o resto da divisão aparece.
- Rússia passa da borda na Europa (combinado).
- Américas, Ásia e OPEP, no celular, mostram fundo liso abaixo da Antártida.
- No Digitar, países compridos (Suécia) abrem menores. No tablet em pé, a ponta de Hokkaido fica sob os botões.
- Em celular baixo, um pedaço da Grécia fica sob os botões na "fronteira com a Alemanha".
