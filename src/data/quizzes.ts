// Quizzes do jogo. Ids: código ISO 3166-1 alpha-2 para países (XK para Kosovo, código de uso comum sem ISO oficial) e FIPS de 2 dígitos para estados.
// Listas geradas a partir de src/data/source/countries.json (mledoze/countries, ODbL) e de us-atlas; ver DATA_SOURCES.md.
export interface Quiz {
  id: string
  titulo: string
  itens: string[]
}

export const QUIZZES: Quiz[] = [
  {
    id: 'europa',
    titulo: 'Países da Europa',
    itens: [
    'AL', 'AD', 'AT', 'BE', 'BG', 'BA', 'BY', 'CH', 'CY', 'CZ', 'DE', 'DK', 'ES', 'EE', 'FI', 'FR',
    'GB', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MC', 'MD', 'MK', 'MT', 'ME',
    'NL', 'NO', 'PL', 'PT', 'RO', 'RU', 'SM', 'RS', 'SK', 'SI', 'SE', 'UA', 'VA', 'TR', 'XK',
    ],
  },
  {
    id: 'america',
    titulo: 'Países das Américas',
    itens: [
    'AR', 'AG', 'BS', 'BZ', 'BO', 'BR', 'BB', 'CA', 'CL', 'CO', 'CR', 'CU', 'DM', 'DO', 'EC', 'GD',
    'GT', 'GY', 'HN', 'HT', 'JM', 'KN', 'LC', 'MX', 'NI', 'PA', 'PE', 'PY', 'SV', 'SR', 'TT', 'UY',
    'US', 'VC', 'VE',
    ],
  },
  {
    id: 'estados-eua',
    titulo: 'Estados dos EUA',
    itens: [
    '01', '02', '04', '05', '06', '08', '09', '10', '12', '13', '15', '16', '17', '18', '19', '20',
    '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36',
    '37', '38', '39', '40', '41', '42', '44', '45', '46', '47', '48', '49', '50', '51', '53', '54',
    '55', '56',
    ],
  },
]
