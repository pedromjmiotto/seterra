// Gera src/data/independencia.json. Dados do conhecimento do modelo (exceção do CLAUDE.md, 2026-12-16), para revisão.
// Formato: ISO2 | data (AAAA-MM-DD, AAAA ou vazio) | nota (vazia se não houver)
import { writeFileSync } from 'node:fs'

const TABELA = `
AL|1912-11-28|
DE|1871-01-18|Unificação alemã (Império)
AD|1278|Principado tradicional; Constituição de 1993
AT|1918-11-12|República; soberania plena em 1955
BE|1830-10-04|Reconhecida em 1839
BA|1992-03-03|
VA|1929-02-11|Tratado de Latrão
HR|1991-06-25|
DK|1849-06-05|Monarquia constitucional
SI|1991-06-25|
ES|1479|Unificação dos reinos
EE|1918-02-24|
FI|1917-12-06|
FR|987|Dinastia capetíngia
GR|1830-02-03|Reconhecida pelo Protocolo de Londres
NL|1648-01-30|Paz de Vestfália
IE|1922-12-06|
IS|1944-06-17|
IT|1861-03-17|Reino da Itália
XK|2008-02-17|Não reconhecido por todos
LV|1918-11-18|
LI|1719|Principado
LT|1918-02-16|
LU|1839-04-19|Tratado de Londres
MK|1991-09-08|
MT|1964-09-21|
MC|1297|Principado
ME|2006-06-03|
NO|1905-06-07|
PT|1143-10-05|Tratado de Zamora
GB|1707-05-01|União da Inglaterra e Escócia
SM|301|Tradição
RS|2006-06-05|
SE|1523-06-06|Gustavo Vasa
CH|1648-10-24|Vestfália; confederação desde 1291
BY|1991-08-25|
BG|1908-10-05|
SK|1993-01-01|
HU|1000|Reino; república em 1946
MD|1991-08-27|
PL|1918-11-11|
RO|1878-03-26|Reconhecida no Tratado de Berlim
RU|1991-12-25|
CZ|1993-01-01|
UA|1991-08-24|
AF|1919-08-19|
BD|1971-03-26|
BT|1907-12-17|Monarquia desde 1907
IN|1947-08-15|
IR|1979-04-01|República islâmica
MV|1965-07-26|
NP|2008-05-28|República; monarquia desde 1768
PK|1947-08-14|
LK|1948-02-04|
SA|1932-09-23|
AM|1991-09-21|
AZ|1991-08-30|
BH|1971-08-15|
QA|1971-09-03|
CY|1960-08-16|
AE|1971-12-02|
GE|1991-04-09|
YE|1990-05-22|Unificação
IQ|1932-10-03|
IL|1948-05-14|
JO|1946-05-25|
KW|1961-06-19|
LB|1943-11-22|
OM|1650|Dinastia Al Bu Said
PS||Sem data consensual; não reconhecida por todos
SY|1946-04-17|
TR|1923-10-29|
BN|1984-01-01|
KH|1953-11-09|
PH|1946-07-04|
ID|1945-08-17|
LA|1953-10-22|
MY|1957-08-31|
MM|1948-01-04|
SG|1965-08-09|
TH||Nunca colonizada
TL|2002-05-20|
VN|1945-09-02|Declaração de independência
CN|1949-10-01|República Popular; república desde 1912
KP|1948-09-09|
KR|1948-08-15|
TW||Status político disputado
JP||Estado antigo
MN|1911-12-29|Separação da China
KZ|1991-12-16|
KG|1991-08-31|
TJ|1991-09-09|
TM|1991-10-27|
UZ|1991-08-31|
AO|1975-11-11|
DZ|1962-07-05|
BJ|1960-08-01|
BF|1960-08-05|
CV|1975-07-05|
CM|1960-01-01|
TD|1960-08-11|
CG|1960-08-15|
CI|1960-08-07|
EG|1922-02-28|
GA|1960-08-17|
GM|1965-02-18|
GH|1957-03-06|
GN|1958-10-02|
GQ|1968-10-12|
GW|1974-09-10|
LR|1847-07-26|
LY|1951-12-24|
ML|1960-09-22|
MA|1956-03-02|
MR|1960-11-28|
NE|1960-08-03|
NG|1960-10-01|
CF|1960-08-13|
CD|1960-06-30|
EH||Território disputado
ST|1975-07-12|
SN|1960-04-04|
SL|1961-04-27|
SD|1956-01-01|
TG|1960-04-27|
TN|1956-03-20|
ZA|1910-05-31|União da África do Sul
BW|1966-09-30|
BI|1962-07-01|
KM|1975-07-06|
DJ|1977-06-27|
ER|1993-05-24|
SZ|1968-09-06|
ET||Nunca colonizada (ocupação italiana de 1936 a 1941)
LS|1966-10-04|
MG|1960-06-26|
MW|1964-07-06|
MU|1968-03-12|
MZ|1975-06-25|
NA|1990-03-21|
KE|1963-12-12|
RW|1962-07-01|
SC|1976-06-29|
SO|1960-07-01|
SS|2011-07-09|
TZ|1961-12-09|Tanganica
UG|1962-10-09|
ZM|1964-10-24|
ZW|1980-04-18|
AR|1816-07-09|
BO|1825-08-06|
BR|1822-09-07|
CL|1818-02-12|
CO|1810-07-20|Grito de independência
EC|1822-05-24|
GY|1966-05-26|
PY|1811-05-14|
PE|1821-07-28|
SR|1975-11-25|
UY|1825-08-25|
VE|1811-07-05|
AG|1981-11-01|
BS|1973-07-10|
BB|1966-11-30|
BZ|1981-09-21|
CR|1821-09-15|
CU|1902-05-20|
DM|1978-11-03|
SV|1821-09-15|
GD|1974-02-07|
GT|1821-09-15|
HT|1804-01-01|
HN|1821-09-15|
JM|1962-08-06|
MX|1821-09-27|
NI|1821-09-15|
PA|1903-11-03|
DO|1844-02-27|
LC|1979-02-22|
KN|1983-09-19|
VC|1979-10-27|
TT|1962-08-31|
CA|1867-07-01|Confederação
US|1776-07-04|
AU|1901-01-01|Federação
FJ|1970-10-10|
MH|1986-10-21|
SB|1978-07-07|
KI|1979-07-12|
FM|1986-11-03|
NR|1968-01-31|
NZ|1907-09-26|Domínio; soberania plena em 1947
PW|1994-10-01|
PG|1975-09-16|
WS|1962-01-01|
TO|1970-06-04|
TV|1978-10-01|
VU|1980-07-30|
`
const dados = {}
for (const linha of TABELA.trim().split('\n')) {
  const [iso, data, nota] = linha.split('|')
  dados[iso] = { data: data || null, nota: nota || '' }
}
writeFileSync('src/data/independencia.json', JSON.stringify(dados, null, 2) + '\n')
console.log('países:', Object.keys(dados).length)
