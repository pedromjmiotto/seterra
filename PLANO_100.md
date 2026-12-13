# PeTerra: próximas 100 coisas

Análise da versão 0.22.0, feita pela leitura do código e pelo que apareceu nos testes e nas suas fotos.

- 🔴 corrigir · 🟡 revisar · 🟢 adicionar
- Esforço: P (até 1 hora) · M (algumas horas) · G (um dia ou mais)
- Todo conteúdo novo sai de fonte aberta guardada no projeto.

## Bloco 1. Bugs do mapa e do jogo
| # | | O que fazer | Esf. |
|---|---|---|---|
| 1 | 🔴 | A cidade que pisca pode estar fora da tela quando o mapa está aproximado (sua foto de Asheville). Levar o mapa até ela. | P |
| 2 | 🔴 | Cidades muito juntas se sobrepõem (cerca de 1 em 6 fica coberta). Abrir já aproximado na área densa ou separar as bolinhas. | M |
| 3 | 🔴 | Nomes de cidades acertadas se escrevem uns por cima dos outros. | M |
| 4 | 🔴 | Nome de cidade perto da borda direita sai da tela. | P |
| 5 | 🔴 | Se o país do Domínio América não carregar, fica "Carregando" sem botão de voltar. | P |
| 6 | 🔴 | Falha ao carregar o mapa mostra erro sem botão de tentar de novo. | P |
| 7 | 🔴 | A lista de estados do Domínio EUA é ordenada sempre em português, mesmo em inglês ou espanhol. | P |
| 8 | 🔴 | Modo digitar dos estados dos EUA não aceita siglas (CA, NY). | P |
| 9 | 🔴 | Ícone de bandeira dos EUA aparece como "US" no Windows. Usar a bandeira do projeto. | P |
| 10 | 🟡 | Conferir no celular os mapas perto da linha de data: Rússia, Fiji, Kiribati, ilhas Aleutas. | M |
| 11 | 🟡 | Conferir o modo digitar em todos os estados (só o clicar foi testado em todos). | M |
| 12 | 🟡 | Revisar o zoom inicial de estados compridos (Chile, Flórida, Califórnia). | M |
| 13 | 🟡 | Revisar as cidades do Havaí, que vêm do GeoNames e incluem localidades pequenas. | P |
| 14 | 🟡 | Corrigir os 2 avisos de lint que sobraram. | P |

## Bloco 2. Modo de domínio no mundo
Os estados e cidades podem sair da Natural Earth (admin-1) e do GeoNames, as mesmas fontes da América.

| # | | O que fazer | Esf. |
|---|---|---|---|
| 15 | 🟢 | Generalizar o Domínio América para qualquer continente. | G |
| 16 | 🟢 | Domínio Europa: Portugal, Espanha, França, Itália, Alemanha. | G |
| 17 | 🟢 | Domínio Europa: os demais países. | G |
| 18 | 🟢 | Domínio Ásia: China, Índia, Japão, Indonésia. | G |
| 19 | 🟢 | Domínio Ásia: os demais países. | G |
| 20 | 🟢 | Domínio África. | G |
| 21 | 🟢 | Domínio Oceania: Austrália e Nova Zelândia. | M |
| 22 | 🟢 | Domínio Caribe (hoje fora do Domínio América). | M |
| 23 | 🟢 | Países sem estados úteis (Mônaco etc.): domínio só de cidades. | M |
| 24 | 🟢 | Quiz das capitais dos estados e províncias. | M |
| 25 | 🟢 | Domínio de bandeiras de estados, onde houver fonte livre. | G |
| 26 | 🟢 | Porcentagem de domínio por continente e do mundo. | P |
| 27 | 🟢 | Mapa-múndi de domínio, pintado pelo progresso. | M |
| 28 | 🟡 | Rever a regra de desbloqueio das cidades (80% nos estados). | P |
| 29 | 🟢 | Carregar cada continente só quando aberto, para o app continuar leve. | M |

## Bloco 3. Telas e organização
| # | | O que fazer | Esf. |
|---|---|---|---|
| 30 | 🟢 | Cartões dos quizzes com número de países e seu progresso. | M |
| 31 | 🟢 | Lembrar o modo (treino ou domínio) ao fechar o app. | P |
| 32 | 🟢 | Mostrar no modo domínio os continentes "em breve". | P |
| 33 | 🟢 | Usar o mesmo seletor nas telas de bandeiras e capitais. | M |
| 34 | 🟢 | Busca de país ou estado nas listas longas. | P |
| 35 | 🟢 | Ordenar listas por nome ou por progresso. | P |
| 36 | 🟢 | Botão "continuar de onde parei" na tela inicial. | P |
| 37 | 🟢 | Favoritos no topo. | M |
| 38 | 🟢 | Trilha de navegação (Mundo › Europa › Europa Ocidental). | P |
| 39 | 🟢 | Escolher sub-região direto na tela do continente, com mapa. | M |
| 40 | 🟢 | Tela de configurações com interruptores, não botões que giram opções. | M |
| 41 | 🟢 | Apresentação curta na primeira abertura. | M |
| 42 | 🟢 | Explicação das cores do mapa, acessível durante o jogo. | P |
| 43 | 🟡 | Revisar o app em tablet e tela deitada. | M |
| 44 | 🟡 | Revisar o tema escuro tela por tela. | M |

## Bloco 4. Jogo
| # | | O que fazer | Esf. |
|---|---|---|---|
| 45 | 🟢 | Pausar o cronômetro ao sair do app. | P |
| 46 | 🟢 | Continuar uma partida interrompida. | M |
| 47 | 🟢 | Pontuação por partida (acertos de primeira, tempo). | M |
| 48 | 🟢 | Sequência de acertos seguidos na tela. | P |
| 49 | 🟢 | Tela final com o mapa colorido e os erros marcados. | M |
| 50 | 🟢 | Modo "nomear": o app marca o lugar e você escolhe entre 4 nomes. | M |
| 51 | 🟢 | Modo sobrevivência: 3 vidas. | M |
| 52 | 🟢 | Modo vizinhos: dizer quem faz fronteira com o país. | M |
| 53 | 🟢 | Modo silhueta: reconhecer o país pelo formato. | M |
| 54 | 🟢 | Modo rota: ir de um país a outro por vizinhos. | G |
| 55 | 🟢 | Comparar: qual é maior, qual tem mais gente. | M |
| 56 | 🟢 | Escolher quantos itens jogar (10, 20, todos). | P |
| 57 | 🟢 | Quiz montado com os lugares que você escolher. | M |
| 58 | 🟢 | Dois jogadores no mesmo aparelho. | M |
| 59 | 🟢 | Sons diferentes para sequência e fim de partida. | P |
| 60 | 🟢 | Comemoração curta ao completar sem erros. | P |

## Bloco 5. Estudo
| # | | O que fazer | Esf. |
|---|---|---|---|
| 61 | 🟢 | Curiosidades da Europa, África, Ásia, Oceania e do resto da América (hoje só América do Sul). | G |
| 62 | 🟢 | Pistas visuais e mnemônicos (abas vazias). Precisa de texto seu. | G |
| 63 | 🟢 | Escrever e editar suas próprias anotações por país dentro do app. | M |
| 64 | 🟢 | Ficha de estado ou província com capital, população e área. | M |
| 65 | 🟢 | Ficha abre ao tocar no país no modo estudo. | P |
| 66 | 🟢 | Rios, montanhas e desertos (Natural Earth). | G |
| 67 | 🟢 | Oceanos e mares (Natural Earth). | M |
| 68 | 🟢 | Pontos turísticos e patrimônios (Wikidata). | G |
| 69 | 🟢 | Fotos livres por país, guardadas no app, com crédito. | G |
| 70 | 🟢 | Hinos ou idiomas falados em áudio, só com licença livre. | G |
| 71 | 🟢 | Revisão do dia com os lugares que você mais erra primeiro. | M |

## Bloco 6. Progresso e motivação
| # | | O que fazer | Esf. |
|---|---|---|---|
| 72 | 🟢 | Meta diária escolhida por você. | P |
| 73 | 🟢 | Gráfico da sua precisão ao longo do tempo. | M |
| 74 | 🟢 | Lista "meus piores países". | P |
| 75 | 🟢 | Mais conquistas, incluindo as de domínio por continente. | M |
| 76 | 🟢 | Níveis e experiência. | M |
| 77 | 🟢 | Histórico dos desafios diários. | P |
| 78 | 🟢 | Compartilhar resultado como imagem. | M |
| 79 | 🟢 | Desafiar um amigo por link com a mesma sequência. | M |
| 80 | 🟢 | Lembrete diário no celular. | M |
| 81 | 🟢 | Lembrete para exportar o progresso de vez em quando. | P |
| 82 | 🟡 | Placar online. Exige servidor e quebra o "tudo offline": decidir antes. | G |

## Bloco 7. Acessibilidade e idiomas
| # | | O que fazer | Esf. |
|---|---|---|---|
| 83 | 🟢 | Opção de texto maior. | P |
| 84 | 🟢 | Opção de bolinhas maiores. | P |
| 85 | 🟢 | Leitor de tela anunciando acerto e erro. | M |
| 86 | 🟡 | Conferir contraste das cores nos dois temas. | P |
| 87 | 🟢 | Francês. | M |
| 88 | 🟢 | Italiano e alemão. | M |
| 89 | 🟢 | Pronúncia em voz do nome do lugar, com a voz do aparelho. | P |
| 90 | 🟡 | Revisar capitais e estados que vieram do conhecimento do modelo. | M |

## Bloco 8. Publicação e manutenção
| # | | O que fazer | Esf. |
|---|---|---|---|
| 91 | 🟡 | Confirmar a licença da tabela de sub-regiões (M49) ou trocar a fonte. | P |
| 92 | 🟡 | Gerar o `.exe` da versão atual (o último é o 0.20.0). | P |
| 93 | 🟢 | Testar os mapas de verdade num navegador automatizado, além do mapa simulado. | G |
| 94 | 🟢 | Teste que joga todos os quizzes de cidades a cada versão. | M |
| 95 | 🟢 | Registro local de erros para você me enviar. | M |
| 96 | 🟡 | Medir o tempo de abertura num celular modesto. | P |
| 97 | 🟢 | Publicar na Play Store (exige sua conta e taxa). | G |
| 98 | 🟢 | Política de privacidade (exigida pela loja). | P |
| 99 | 🟢 | Guardar cópia da chave de assinatura em lugar seguro (tarefa sua). | P |
| 100 | 🟡 | Limpar arquivos antigos. Só com sua autorização. | P |

## Ordem sugerida
1. Bloco 1 (itens 1 a 4 primeiro).
2. Item 15 e depois 16.
3. O restante como você preferir.
