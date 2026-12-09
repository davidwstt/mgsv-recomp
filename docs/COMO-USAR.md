# Como usar — RASCUNHO ⚠️

> **RASCUNHO interno.** Ainda não publicado no README. Os trechos marcados com «confirmar» dependem da ferramenta/instalador estarem prontos. Nada aqui distribui o jogo — cada pessoa usa a própria cópia.

## O que você precisa

- **Sua própria cópia** do *Metal Gear Solid V: The Phantom Pain* de **Xbox 360** (os ISOs do disco):
  - **DVD1** (disco de instalação) — contém o pacote de dados que o console instala.
  - **DVD2** (disco de jogo) — contém o executável e os dados `master/`.
- Um **PC com Windows** para gerar o pacote. «confirmar requisitos mínimos»
- Para rodar no console: um **Nintendo Switch com homebrew (hbmenu)**. «confirmar»
- Espaço em disco livre: «confirmar quanto» (o jogo é grande).

> ❗ A ferramenta **não** vem com o jogo. Se você não tem o disco/dump, não dá pra usar.

## Passo a passo

### 1. Pegue os arquivos do seu jogo
Tenha os dois ISOs (DVD1 e DVD2) numa pasta. «confirmar se precisa extrair antes ou se o instalador extrai»

### 2. Rode o instalador
- Abra a página do instalador: «confirmar — link/arquivo»
- Selecione (ou arraste) os arquivos do **seu** jogo.
- **Tudo é processado localmente** (no seu navegador/PC). Nenhum arquivo do jogo sai da sua máquina.

### 3. Gere o pacote
- O instalador extrai os dados e monta o pacote: a `renut.nro`, os arquivos de configuração (`.toml`) e os dados.
- Opcional: re-encodar vídeos/áudio pra ocupar menos espaço (fica ligado por padrão). «confirmar»

### 4. Copie pro seu aparelho
- **Switch:** copie a pasta gerada para `sdmc:/switch/mgsv-nx` no cartão SD. Abra pelo hbmenu. «confirmar nome do atalho/ícone»
- **PC:** «confirmar — como rodar a versão de PC, se for oferecida»

## Estado atual (alpha)

- Já **inicia e roda**, mas ainda **trava** em alguns momentos.
- O **áudio da abertura está mudo** de propósito (uma proteção contra um bug de som, pra não estourar o alto‑falante). As outras cenas têm som normal.
- A performance ainda está sendo trabalhada (ex.: a Mother Base cai de FPS).

Se travar ou bugar, **mande o log** — veja [COMO-MANDAR-LOGS.md](COMO-MANDAR-LOGS.md). É o que mais ajuda a consertar.
