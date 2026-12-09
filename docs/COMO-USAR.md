# Como usar — RASCUNHO ⚠️

> **RASCUNHO interno.** Ainda não publicado no README. O que depende da ferramenta/instalador estarem no ar está marcado com ⏳. Nada aqui distribui o jogo — cada pessoa usa a própria cópia.

## O que você precisa

- **Sua própria cópia** do *Metal Gear Solid V: The Phantom Pain* de **Xbox 360** (os ISOs do disco):
  - **DVD1** (disco de instalação) — contém o pacote de dados que o console instala.
  - **DVD2** (disco de jogo) — contém o executável e os dados `master/`.
- Um **PC com Windows** para gerar o pacote.
- Para rodar no console: um **Nintendo Switch com homebrew** (hbmenu / Atmosphère).
- **Vários GB de espaço livre** — o jogo é grande (dois DVDs).

> ❗ A ferramenta **não** vem com o jogo. Sem o disco/dump, não dá pra usar.

## Passo a passo

### 1. Pegue os arquivos do seu jogo
Tenha os dois ISOs (DVD1 e DVD2). Você **não precisa extrair** nada à mão — o instalador lê os ISOs direto.

### 2. Rode o instalador
- Abra o instalador: ⏳ *(o link/arquivo entra aqui quando a ferramenta for publicada).*
- Selecione (ou arraste) os dois ISOs do **seu** jogo.
- **Tudo é processado na sua própria máquina/navegador.** Nenhum arquivo do jogo sai do seu PC.

### 3. Gere o pacote
- O instalador extrai os dados e monta o pacote: a `renut.nro`, a configuração `mgsv.toml` e os dados do jogo (`game_root/`).
- Opcional: re-encodar vídeos e áudio pra ocupar menos espaço (vem ligado por padrão; dá pra desligar).

### 4. Copie pro Switch
- Copie a pasta gerada para **`sdmc:/switch/mgsv-nx`** no cartão SD, com a `renut.nro` e o `game_root/` do lado.
- Abra pelo **hbmenu** — vai aparecer como **“Metal Gear Solid V: The Phantom Pain”**.

### 5. (Opcional) Ajustar opções
As opções ficam no arquivo **`mgsv.toml`**, ao lado da NRO. Ex.: `msaa_level` (suavização de serrilhado), `frame_cap` (`"30"` ou `"Off"`), `user_language` (1 = inglês, 2 = japonês). Apague o arquivo e o jogo cria de novo no padrão.

> 💻 **PC:** a versão de PC existe (é usada no desenvolvimento e hoje é até mais estável que a do Switch). Instruções de uso no PC entram aqui mais pra frente.

## Estado atual (alpha)

- Já **inicia e roda**, mas ainda **trava** em alguns momentos.
- O **áudio da abertura está mudo** de propósito (proteção contra um bug de som, pra não estourar o alto‑falante). As outras cenas têm som normal.
- A performance ainda está sendo trabalhada (ex.: a Mother Base cai de FPS).

Se travar ou bugar, **mande o log** — veja [COMO-MANDAR-LOGS.md](COMO-MANDAR-LOGS.md). É o que mais ajuda a consertar.
