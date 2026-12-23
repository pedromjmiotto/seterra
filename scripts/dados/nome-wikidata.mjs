const outroAlfabeto = (n) => /[\u0370-\u1dff\u2c00-\uffff]/.test(n ?? '')
// Nome de um lugar no idioma l, pelos rótulos do Wikidata. Sem rótulo próprio, usa o "mul" (nome internacional),
// menos quando ele vem em outro alfabeto (Санкт-Петербург, 富士山): todos os idiomas do app usam o latino.
export const nomeWikidata = (rotulos, l) => [rotulos?.[l], rotulos?.mul].find((n) => n && !outroAlfabeto(n))
