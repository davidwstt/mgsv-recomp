```text
███╗   ███╗  ██████╗  ███████╗ ██╗   ██╗
████╗ ████║ ██╔════╝  ██╔════╝ ██║   ██║
██╔████╔██║ ██║  ███╗ ███████╗ ██║   ██║
██║╚██╔╝██║ ██║   ██║ ╚════██║ ╚██╗ ██╔╝
██║ ╚═╝ ██║ ╚██████╔╝ ███████║  ╚████╔╝
╚═╝     ╚═╝  ╚═════╝  ╚══════╝   ╚═══╝
        T H E   P H A N T O M   P A I N
              → Nintendo Switch / PC
```

# MGSV Recomp — alpha (v0.2)

[![YouTube @Davidwstt](https://img.shields.io/badge/YouTube-%40Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Davidwstt)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue?style=for-the-badge)](LICENSE)
![status: alpha](https://img.shields.io/badge/status-alpha-orange?style=for-the-badge)

**🇬🇧 English** · [🇧🇷 Português](#-português)

Tool to recompile and run **Metal Gear Solid V: The Phantom Pain** (Xbox 360 version) on **PC** and **Nintendo Switch**, from **your own** game. · Ferramenta para recompilar e rodar o MGSV (Xbox 360) no **PC** e no **Switch**, a partir do **seu próprio** jogo.

---

## 🇬🇧 English

> ⚠️ **Alpha (v0.2).** Playable from start to finish: many missions were tested on a real Switch and all of them worked. Expect some bugs — drop a ⭐ and follow along to watch it grow.

### 🆕 What's new in v0.2

- **Much faster on the Switch:** optimised build (PGO + LTO) and the 4th CPU core put to work.
- **540p:** 27–30 fps, most of the time 30. **720p** (Graphics menu): 25–30 fps, 25–28 in bases with enemies.
- **Graphics menu:** presets (Performance / Balanced / Quality) and options for grass, bushes, distant trees, shadows, small objects and motion blur.
- **Automatic clocks:** the CPU and GPU speed up only when the game needs it.
- **Known issues:** fps still drops a little in bases with a lot on screen; some rocks seen far away through the binoculars can look blotchy. Both are being worked on.
- **Already have v0.1?** On the [installer](https://davidwstt.github.io/mgsv-recomp/), use **"Already installed an older version? Just update"**: it downloads only the new files (about 240 MB, no discs needed). Extract to the SD root, replace the files and keep your `game_root` folder.
>
> **Bring your own legally‑owned game dump.** No game files are distributed here. Licensed under GPL‑3.0.

### ❗ You need the game

This repository **does not contain — and never will contain — the game**. No Konami files are distributed here.

To use it you need **your own legal copy** of MGSV for Xbox 360 (your disc / your dump). The tool builds the port **on your machine**, from your files. No game data is uploaded here.

### 🎮 How to use

> 👉 **Installer:** https://davidwstt.github.io/mgsv-recomp/
> *(Everything runs in your browser — nothing from your game is sent anywhere.)*

1. **Extract your 2 Xbox 360 discs** of MGSV (you must own the game).
2. Open the **[installer](https://davidwstt.github.io/mgsv-recomp/)**.
3. **Step 1 — Game:** pick the **DVD2** (the `.iso`, or the folder with `Default.xex` + `master/`).
4. **Step 2 — DLC:** pick the **4 install packages from DVD1** (in `content/0000000000000000/4B4E085E/00000002/`).
5. **Step 3 — Create:** click **Create `mgsv-nx.zip`**. It downloads the NRO + shaders and builds the package with your data.
6. **Extract `mgsv-nx.zip` to the root of the SD card** (`sdmc:/`) and launch it via Homebrew (with full RAM — applet mode doesn't have enough memory).

> Next: more **performance** (bases), a steadier **720p**, and picture fixes.

### 📺 Follow on the channel

**Updates drop on YouTube first.** Subscribe and hit the 🔔 so you don't miss a new version:

[![Subscribe to @Davidwstt](https://img.shields.io/badge/▶%20Subscribe-%40Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Davidwstt)

And here on the repo:

- Leave a **⭐ Star**.
- Click **Watch → All Activity** to be notified of new versions.

### 🩺 Error creating the package?

**Which game version works:** only the **Region Free (RF)** copy — the `Default.xex` must have the SHA-256 `8cc81ac9…0b41ee` (**36,884,480 bytes**). If yours is different, it's **another version/dump** and does not work here yet. The installer shows **your** game's SHA-256 — **copy it and send it to us**, so we can look at supporting more versions.

Most common errors:

- **"different version / not supported":** your dump is a different version/region (see above).
- **"missing file" / incomplete copy:** choose the **complete** extracted DVD2 folder (with `Default.xex` **and** the `master/` folder), not just the `Default.xex`.
- **Any other error (including "undefined"):** on the page, click **📋 Copy log to report** and paste it into an Issue — the installer now shows the detailed error.

### 🙏 Help by sending logs

The best way to help is to send **logs** of what happens on your machine/Switch — did it crash? glitched graphics? sound? With logs we find and fix problems **much faster**.

How to send:

1. **Installer error (in the browser):** click **📋 Copy log to report** on the page.
2. **In‑game bug (on the Switch):** grab the log the game writes to the SD card, in `switch/mgsv-nx/`.
3. Open an **Issue** using the **"Test report / log"** template, paste the log, and tell us what you were doing.

> Logs are diagnostic text. **Check before pasting and remove any personal data** (paths with your username, console IP, etc.).

### 📜 License & credits

Project by **[Davidwstt](https://www.youtube.com/@Davidwstt)** on YouTube. Made with lots of AI and faith. 🤖🙏

Licensed under **GPL‑3.0** — see the [LICENSE](LICENSE) file.

This project stands on the work of many people, with full credit:

- **Renut** (renderer) — reuse permitted by the author.
- The **ultimate base** (`renut_nx_ultimate_base`) and **renut‑nx**.
- The ports whose fixes the base carries, among them: **sa2‑nx**, **NetherSX2_nx**, **battd_nx** and the **bejeweled3‑nx / zuma** ports.

*Metal Gear Solid V: The Phantom Pain* and related marks belong to **Konami**. This is a fan‑made preservation/port project, **non‑profit**, **not affiliated with or endorsed by Konami**; it **does not distribute game data** — each person uses their own legal copy. **If any rights holder requests it, the project is removed immediately.** See the [full notice](docs/AVISO.md).

---

## 🇧🇷 Português

> ⚠️ **Alpha (v0.2).** Dá pra jogar do começo ao fim: várias missões foram testadas num Switch de verdade e todas funcionaram. Ainda pode ter erros — dê uma ⭐ e acompanhe pra ver evoluir.

### 🆕 Novidades da v0.2

- **Bem mais rápido no Switch:** versão otimizada (PGO + LTO) e o 4º núcleo do processador trabalhando.
- **540p:** 27–30 fps, na maior parte do tempo 30. **720p** (menu Gráficos): 25–30 fps, 25–28 nas bases com inimigos.
- **Menu Gráficos:** presets (Desempenho / Equilibrado / Qualidade) e opções de grama, arbustos, árvores distantes, sombras, objetos pequenos e desfoque de movimento.
- **Clock automático:** o processador e a placa de vídeo só aceleram quando o jogo precisa.
- **Problemas conhecidos:** o fps ainda cai um pouco nas bases com muita coisa na tela; algumas rochas vistas de longe pelo binóculo podem aparecer com manchas. Os dois estão sendo trabalhados.
- **Já tem a v0.1?** No [instalador](https://davidwstt.github.io/mgsv-recomp/), use o quadro **"Already installed an older version? Just update"**: ele baixa só os arquivos novos (uns 240 MB, sem precisar dos discos). Extraia na raiz do SD, substitua os arquivos e mantenha a pasta `game_root`.
>
> **Use a sua própria cópia legal do jogo.** Nenhum arquivo do jogo é distribuído aqui. Licenciado sob GPL‑3.0.

### ❗ Você precisa ter o jogo

Este repositório **não contém — e nunca vai conter — o jogo**. Nenhum arquivo da Konami é distribuído aqui.

Para usar, você precisa da **sua própria cópia legal** do MGSV de Xbox 360 (seu disco / seu dump). A ferramenta gera o port **na sua máquina**, a partir dos seus arquivos. Nada de jogo sobe pra cá.

### 🎮 Como usar

> 👉 **Instalador:** https://davidwstt.github.io/mgsv-recomp/
> *(Tudo roda no seu navegador — nada do seu jogo é enviado pra lugar nenhum.)*

1. **Extraia os seus 2 discos** de Xbox 360 do MGSV (você precisa ter o jogo).
2. Abra o **[instalador](https://davidwstt.github.io/mgsv-recomp/)**.
3. **Passo 1 — Jogo:** selecione o **DVD2** (o `.iso`, ou a pasta com `Default.xex` + `master/`).
4. **Passo 2 — DLC:** selecione os **4 pacotes de instalação do DVD1** (ficam em `content/0000000000000000/4B4E085E/00000002/`).
5. **Passo 3 — Criar:** clique em **Criar `mgsv-nx.zip`**. Ele baixa a NRO + shaders e monta o pacote com os seus dados.
6. **Extraia o `mgsv-nx.zip` na raiz do SD** do Switch (`sdmc:/`) e rode via Homebrew (com a RAM cheia — modo applet não tem memória suficiente).

> Próximos passos: mais **desempenho** (bases), **720p** mais estável e correções de imagem.

### 📺 Acompanhe no canal

As **atualizações saem primeiro no YouTube**. Se inscreve e ativa o 🔔 pra não perder nenhuma versão nova:

[![Inscreva-se no canal @Davidwstt](https://img.shields.io/badge/▶%20Inscreva--se-%40Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Davidwstt)

E aqui no repositório:

- Dê uma **⭐ Star**.
- Clique em **Watch → All Activity** pra ser avisado das versões novas.

### 🩺 Deu erro ao criar o pacote?

**Qual versão do jogo funciona:** só a cópia **Region Free (RF)** — o `Default.xex` precisa ter o SHA-256 `8cc81ac9…0b41ee` (**36.884.480 bytes**). Se o seu for diferente, é **outra versão/dump** e ainda não funciona aqui. O instalador mostra o SHA-256 do **seu** jogo — **copie e mande pra gente** que dá pra avaliar adicionar suporte a mais versões.

Erros mais comuns:

- **"versão diferente / not supported":** seu dump é de outra versão/região (veja acima).
- **"falta arquivo" / cópia incompleta:** escolha a pasta **completa** do DVD2 extraído (com `Default.xex` **e** a pasta `master/`), não só o `Default.xex`.
- **Qualquer outro erro (inclusive "undefined"):** na página, clique em **📋 Copy log to report** e cole numa Issue — agora o instalador mostra o erro detalhado.

### 🙏 Ajude mandando logs

A melhor forma de ajudar é mandar **logs** do que acontece na sua máquina/Switch — travou? bugou a imagem? o som? Com os logs a gente acha e conserta os problemas **muito mais rápido**.

Como mandar:

1. **Erro no instalador (no navegador):** clique em **📋 Copy log to report** na página.
2. **Bug no jogo (no Switch):** pegue o log que o jogo grava no SD, na pasta `switch/mgsv-nx/`.
3. Abra uma **Issue** com o modelo **"Relatório de teste / log"**, cole o log e conte o que você estava fazendo.

> Os logs são texto de diagnóstico. **Dê uma olhada antes de colar e tire qualquer dado pessoal** (caminhos com seu nome de usuário, IP do console, etc.).

### 📜 Licença e créditos

Projeto por **[Davidwstt](https://www.youtube.com/@Davidwstt)** no YouTube. Feito com muita IA e fé. 🤖🙏

Licenciado sob **GPL‑3.0** — veja o arquivo [LICENSE](LICENSE).

Este projeto é construído sobre o trabalho de muita gente, com todo o crédito:

- **Renut** (renderer) — reuso permitido pelo autor.
- A **ultimate base** (`renut_nx_ultimate_base`) e o **renut‑nx**.
- Os ports cujos fixes a base carrega, entre eles: **sa2‑nx**, **NetherSX2_nx**, **battd_nx** e os ports **bejeweled3‑nx / zuma**.

*Metal Gear Solid V: The Phantom Pain* e marcas relacionadas pertencem à **Konami**. Este é um projeto de preservação/port **feito por fãs, sem fins lucrativos**, **não afiliado nem endossado pela Konami**; ele **não distribui dados do jogo** — cada pessoa usa a própria cópia legal. **Se qualquer detentor de direitos solicitar, o projeto é removido imediatamente.** Veja o [AVISO completo](docs/AVISO.md).
