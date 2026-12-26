-- Banco D1 do PeTerra. Rodar de novo não apaga nada.
-- Placar: só o melhor de cada aparelho por quiz. dono: SHA-256 do código sorteado no aparelho.
CREATE TABLE IF NOT EXISTS placar (
  quiz TEXT NOT NULL,
  dono TEXT NOT NULL,
  apelido TEXT NOT NULL,
  fracao REAL NOT NULL,
  tempo INTEGER NOT NULL,
  dia TEXT NOT NULL,
  PRIMARY KEY (quiz, dono)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS placar_ordem ON placar (quiz, fracao DESC, tempo);
CREATE INDEX IF NOT EXISTS placar_dono ON placar (dono);

-- Sugestões trancadas no aparelho: o servidor não consegue ler.
CREATE TABLE IF NOT EXISTS sugestoes (id INTEGER PRIMARY KEY, hora INTEGER NOT NULL, texto TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS sugestoes_hora ON sugestoes (hora);

-- Progresso de quem entrou com o Google. conta: SHA-256 do número da conta, sem nome nem e-mail.
CREATE TABLE IF NOT EXISTS progresso (conta TEXT PRIMARY KEY, versao INTEGER NOT NULL, dados TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS sessoes (sessao TEXT PRIMARY KEY, conta TEXT NOT NULL, vence INTEGER NOT NULL) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS sessoes_conta ON sessoes (conta);
