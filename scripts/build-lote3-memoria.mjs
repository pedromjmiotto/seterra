// Itens 253 a 260 do lote 3: dados escritos a partir do conhecimento do modelo (exceção do usuário, 2026-12-14).
// Não vêm de arquivo de fonte. Todos estão marcados para revisão em DATA_SOURCES.md.
// Gera src/data/lote3Memoria.json.
import { writeFileSync } from 'node:fs'
const M = {
  esportes: [
    { iso: 'BR', valor: 'Futebol' }, { iso: 'JP', valor: 'Sumô' }, { iso: 'CA', valor: 'Hóquei no gelo' },
    { iso: 'US', valor: 'Beisebol' }, { iso: 'IN', valor: 'Hóquei sobre grama' }, { iso: 'NZ', valor: 'Rúgbi' },
    { iso: 'KR', valor: 'Taekwondo' }, { iso: 'FI', valor: 'Pesäpallo' }, { iso: 'PH', valor: 'Sepak takraw' },
    { iso: 'AF', valor: 'Buzkashi' }, { iso: 'TR', valor: 'Luta com óleo' }, { iso: 'MN', valor: 'Luta mongol (bökh)' },
  ],
  instrumentos: [
    { iso: 'GB', valor: 'Gaita de foles' }, { iso: 'JP', valor: 'Koto' }, { iso: 'IN', valor: 'Sitar' },
    { iso: 'IE', valor: 'Bodhrán' }, { iso: 'AR', valor: 'Bandoneón' }, { iso: 'MN', valor: 'Morin khuur' },
    { iso: 'ID', valor: 'Gamelão' }, { iso: 'EG', valor: 'Oud' }, { iso: 'PE', valor: 'Charango' },
    { iso: 'RU', valor: 'Balalaica' }, { iso: 'GR', valor: 'Bouzouki' }, { iso: 'UA', valor: 'Bandura' },
  ],
  dancas: [
    { iso: 'AR', valor: 'Tango' }, { iso: 'BR', valor: 'Samba' }, { iso: 'ES', valor: 'Flamenco' },
    { iso: 'IN', valor: 'Kathak' }, { iso: 'GR', valor: 'Syrtaki' }, { iso: 'US', valor: 'Hula' },
    { iso: 'IE', valor: 'Sapateado irlandês' }, { iso: 'MX', valor: 'Jarabe tapatío' },
  ],
  moedas: [
    { iso: 'ZW', valor: 'Dólar rodesiano' }, { iso: 'LK', valor: 'Rúpia do Ceilão' }, { iso: 'GH', valor: 'Libra da Costa do Ouro' },
  ],
  nomesAntigos: [
    { iso: 'LK', valor: 'Ceilão' }, { iso: 'ZW', valor: 'Rodésia do Sul' }, { iso: 'MM', valor: 'Birmânia' },
    { iso: 'TH', valor: 'Sião' }, { iso: 'IR', valor: 'Pérsia' }, { iso: 'GH', valor: 'Costa do Ouro' },
    { iso: 'ZM', valor: 'Rodésia do Norte' }, { iso: 'ET', valor: 'Abissínia' }, { iso: 'BF', valor: 'Alto Volta' },
  ],
  mudouNome: [
    { antigo: 'Rodésia do Sul', atual: 'Zimbábue' }, { antigo: 'Birmânia', atual: 'Mianmar' },
    { antigo: 'Suazilândia', atual: 'Eswatini' }, { antigo: 'Macedônia', atual: 'Macedônia do Norte' },
    { antigo: 'Alto Volta', atual: 'Burkina Faso' },
  ],
  fronteirasMudaram: [
    { novo: 'Eslováquia', origem: 'Tchecoslováquia' }, { novo: 'Tchéquia', origem: 'Tchecoslováquia' },
    { novo: 'Croácia', origem: 'Iugoslávia' }, { novo: 'Eslovênia', origem: 'Iugoslávia' },
    { novo: 'Ucrânia', origem: 'União Soviética' }, { novo: 'Cazaquistão', origem: 'União Soviética' },
    { novo: 'Eritreia', origem: 'Etiópia' }, { novo: 'Timor-Leste', origem: 'Indonésia' },
    { novo: 'Sudão do Sul', origem: 'Sudão' },
  ],
  extintos: [
    'União Soviética', 'Iugoslávia', 'Tchecoslováquia', 'Alemanha Oriental', 'Iêmen do Sul', 'Zaire', 'Império Austro-Húngaro',
  ],
}
writeFileSync('src/data/lote3Memoria.json', JSON.stringify(M) + '\n')
console.log(Object.fromEntries(Object.entries(M).map(([k, v]) => [k, v.length])))
