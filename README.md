<div align="center">

<img src="icon.png" alt="MGSV Recomp" width="160">

# MGSV Recomp

### Metal Gear Solid V: The Phantom Pain — on the Nintendo Switch

*A static recompilation of the Xbox 360 version, built from **your own** copy of the game.*

[![Version](https://img.shields.io/badge/version-0.3.1-c8102e?style=for-the-badge)](#-whats-new-in-v03)
[![Platform](https://img.shields.io/badge/Nintendo%20Switch-homebrew-e60012?style=for-the-badge&logo=nintendoswitch&logoColor=white)](#-install)
[![Status](https://img.shields.io/badge/status-alpha-f0a500?style=for-the-badge)](#-known-issues)
[![License](https://img.shields.io/badge/license-GPL--3.0-2b6cb0?style=for-the-badge)](LICENSE)

<a href="https://davidwstt.github.io/mgsv-recomp/"><img src="https://img.shields.io/badge/%E2%96%B6%20%20OPEN%20THE%20INSTALLER-111111?style=for-the-badge&labelColor=c8102e" alt="Open the installer" height="44"></a>
&nbsp;
<a href="https://www.youtube.com/@Davidwstt"><img src="https://img.shields.io/badge/YouTube-@Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube @Davidwstt" height="44"></a>

**🇬🇧 English** · [🇧🇷 Português](#-português)

[What's new](#-whats-new-in-v03) · [Performance](#-performance) · [Install](#-install) · [Update](#-already-have-an-older-version-just-update) · [Troubleshooting](#-troubleshooting) · [Roadmap](#-roadmap) · [Credits](#-credits)

</div>

---

> [!IMPORTANT]
> **You need your own legal copy of the game** (the two Xbox 360 discs). No game discs, assets or data files are hosted here: the installer builds the package **in your browser**, from your files, and nothing from your game is uploaded anywhere.

## 🚙 v0.3.1 (2026-12-25)

- Fix for the **invisible vehicles**, and for a crash when a vehicle is delivered. Thanks to **ertg181** for the detailed report ([issue 13](../../issues/13)). Still invisible for you? Please send your log.
- Already installed? Use **"Already installed an older version? Just update"** on the installer page (no discs needed).

## 🆕 What's new in v0.3

| | |
|---|---|
| 🎬 **Frame generation** *(optional)* | Fills the gaps so the screen stays close to 30 fps. Needs your own copy of Lossless Scaling (Steam); without it the game runs as usual |
| ⭐ **“Recommended” preset** | The new default: the best mix of picture and speed we found on a real Switch |
| 🪶 **Lighter game** | Fewer triangles on rocks, buildings and objects, and options for effects and textures |
| 🌙 **Night vision** | A fix for the wrong colours |
| 🛟 **Loading crash** | A fix for a crash seen in players' logs (it still needs your confirmation: please send logs if it happens) |
| 🛠️ **Menu** | [How to open it](#%EF%B8%8F-open-the-menu-in-the-game-graphics--debug) is now on the page |

## 🩹 v0.2.1 (2026-12-20)

- Fixes the crash while loading after a mission (thanks to everyone who sent logs).
- Already on v0.2? Open the installer and use the section **"Already installed an older version? Just update"** (no discs needed).

## 🆕 What's new in v0.2

| | |
|---|---|
| ⚡ **Much faster** | Optimised build (PGO + LTO) and the Switch's 4th CPU core put to work |
| 🎚️ **Graphics menu** | Presets (*Performance / Balanced / Quality*) and options for grass, bushes, distant trees, shadows, small objects and motion blur |
| 🔋 **Automatic clocks** | CPU and GPU speed up only when the game needs it |
| 🖥️ **720p option** | Sharper picture, chosen in the in‑game Graphics menu |
| ✅ **Playable start to finish** | Many missions tested on a real Switch, all of them worked |

## 📊 Performance

Measured on a real Nintendo Switch, handheld. The v0.3 row is one test in free play, with sys-clk and high clocks:

| | Real frames | On screen, with frame generation |
|:--|:--:|:--:|
| **v0.3, 720p** *(Recommended, default)* | 25–29 fps | 29–30 fps |

| v0.2 | Open world | Bases with enemies |
|:--|:--:|:--:|
| **540p** | 30 fps | 27–30 fps |
| **720p** *(Graphics menu)* | 28–30 fps | 25–28 fps |

## 🎮 Install

**What you need:** a Switch that runs homebrew, an SD card with about 14 GB free, and your two MGSV Xbox 360 discs (**Region Free** copy) as `.iso` files.

1. Open the **[installer](https://davidwstt.github.io/mgsv-recomp/)** on a PC.
2. **Choose your game:** pick **both** `.iso` files at once (DVD1 + DVD2). The installer finds the game (DVD2) and its install data (DVD1) by itself. Ground Zeroes is a separate game, not a DLC: it has [its own installer](https://davidwstt.github.io/mgsgz-recomp/).
3. *(Optional)* **Smoother picture:** pick `Lossless.dll` from your own copy of [Lossless Scaling](https://store.steampowered.com/app/993090/Lossless_Scaling/) (Steam, `lsfg-vk` beta).
4. Click **Create `mgsv-nx.zip`** and wait: it downloads the program and the shaders and packs them with your game.
5. **Extract the zip to the root of the SD card** (`sdmc:/`).
6. Launch with **full RAM**: hold **R** while opening any game (title takeover) and start MGSV from the Homebrew menu, or install a forwarder (Sphaira → *Install Forwarder*, **39‑bit** address space). Applet mode does not have enough memory.

## 🛠️ Open the menu in the game (graphics / debug)

With the game running, press **A + B + X + Y + L + R at the same time**, then let go. `L` / `R` change the tab, the D‑pad chooses and changes an option, `+` closes the menu and saves.

## 🔄 Already have an older version? Just update

No discs needed. On the **[installer](https://davidwstt.github.io/mgsv-recomp/)**, use the box at the top, **“Already installed an older version? Just update”**:

1. It downloads only the new files (program, shaders, settings — about 220 MB).
2. Extract the zip to the root of the SD card and **replace** the files.
3. **Keep** your `switch/mgsv-nx/game_root` folder: the game files do not change.

## ⚠️ Known issues

- Generated frames can look slightly bent or doubled in fast turns. Turn them off in Graphics → *Frame generation*.
- On the TV (1080p output) it was not measured yet: if it is slow, choose 720p in Graphics.
- The frame rate still drops a little in bases with a lot on screen.
- Some rocks seen far away through the binoculars can look blotchy.
- It is an alpha: expect other bugs, and please [report them](#-help-with-logs).

## 🩺 Troubleshooting

<details>
<summary><b>“Different version / not supported”</b></summary>

Only the **Region Free (RF)** copy works for now: its DVD2 `Default.xex` has the SHA‑256 `8cc81ac9…0b41ee` (36,884,480 bytes). The installer shows your game's SHA‑256 — send it to us so we can look at supporting more versions.
</details>

<details>
<summary><b>“That's DVD1”</b></summary>

Both discs have a `Default.xex` of the same size. The game is on **DVD2** (the one with the `master/` folder). Picking both `.iso` files at once avoids the mix‑up.
</details>

<details>
<summary><b>Missing file / incomplete copy</b></summary>

Use the complete `.iso` files, not single files copied out of them.
</details>

<details>
<summary><b>Any other error</b></summary>

On the installer page click **📋 Copy log to report** and paste it into an [Issue](../../issues/new/choose).
</details>

## 🙏 Help with logs

Logs make bugs much faster to find and fix.

1. **Installer error:** click **📋 Copy log to report** on the page.
2. **In‑game bug:** copy the `switch/mgsv-nx/logs` folder from the SD card.
3. Open an [Issue](../../issues/new/choose) with the **Test report / log** template and say what you were doing.

> [!NOTE]
> Logs are diagnostic text. Look through them before posting and remove anything personal.

## 🗺️ Roadmap

- [x] Boots and plays on the Switch, start to finish
- [x] Graphics menu, presets and automatic clocks
- [x] Optimised build (PGO + LTO)
- [ ] More performance in bases
- [ ] Steadier 720p (resolution that adapts by itself)
- [ ] Picture fixes (distant rocks)

Updates come out on **[YouTube](https://www.youtube.com/@Davidwstt)** first — subscribe and hit 🔔. Here: leave a ⭐ and use **Watch → All Activity**.

## 🤝 Credits

A project by **[Davidwstt](https://www.youtube.com/@Davidwstt)**, made with lots of AI and faith. 🤖🙏

Built on the work of many people:

- **ReXGlue** — the Xbox 360 static recompiler toolkit
- **Renut** — the renderer (reuse permitted by its author)
- **renut_nx_ultimate_base** and **renut‑nx** — the Switch base
- The ports whose fixes the base carries: **sa2‑nx**, **NetherSX2_nx**, **battd_nx**, **bejeweled3‑nx / zuma**
- **lsfg‑deko3d**, **blacklight_reswitch** and **celosia‑nx** (PalindromicBreadLoaf, lemasterxar5) — frame generation on the Switch
- The web installer: **renut_nx_ultimate_installer** (from the rr6‑nx, kameo‑nx and bejeweled3‑nx installers, ChanseyIsTheBest) and the nfsmw‑nx installer's download flow (StevensND)

## ⚖️ License & legal

Licensed under **GPL‑3.0** — see [LICENSE](LICENSE).

*Metal Gear Solid V: The Phantom Pain* and related marks belong to **Konami**. This is a non‑profit, fan‑made preservation project, **not affiliated with or endorsed by Konami**. No game discs or data files are distributed here: everyone uses their own legal copy. **If any rights holder asks, the project is taken down immediately.** See the [full notice](docs/AVISO.md).

---

<div align="center">

## 🇧🇷 Português

</div>

> [!IMPORTANT]
> **Você precisa ter a sua própria cópia legal do jogo** (os dois discos de Xbox 360). Nenhum disco, arquivo ou dado do jogo fica aqui: o instalador monta o pacote **no seu navegador**, a partir dos seus arquivos, e nada do seu jogo é enviado para lugar nenhum.

### 🚙 v0.3.1 (2026-12-25)

- Conserto dos **veículos invisíveis** e de uma queda na entrega de veículo. Obrigado a **ertg181** pelo relato detalhado ([issue 13](../../issues/13)). Ainda está invisível para você? Mande o log.
- Já tem o jogo instalado? Use **"Já instalou uma versão antiga? É só atualizar"** na página do instalador (não precisa dos discos).

### 🆕 Novidades da v0.3

| | |
|---|---|
| 🎬 **Gerador de quadros** *(opcional)* | Completa os buracos e a tela fica perto dos 30 fps. Precisa da sua própria cópia do Lossless Scaling (Steam); sem ele o jogo roda normalmente |
| ⭐ **Predefinição “Recomendado”** | O novo padrão: a melhor mistura de imagem e velocidade que achamos num Switch de verdade |
| 🪶 **Jogo mais leve** | Menos polígonos em pedras, casas e objetos, e opções de efeitos e texturas |
| 🌙 **Visão noturna** | Conserto das cores erradas |
| 🛟 **Queda no carregamento** | Conserto de uma queda vista nos logs dos jogadores (ainda falta a sua confirmação: se acontecer, mande os logs) |
| 🛠️ **Menu** | O site agora ensina [como abrir](#%EF%B8%8F-abra-o-menu-dentro-do-jogo-gr%C3%A1ficos--debug) |

### 🩹 v0.2.1 (2026-12-20)

- Corrige o travamento no carregamento depois de uma missão (obrigado a todos que mandaram logs).
- Já tem a v0.2? Abra o instalador e use a parte **"Já instalou uma versão antiga? É só atualizar"** (não precisa dos discos).

### 🆕 Novidades da v0.2

| | |
|---|---|
| ⚡ **Bem mais rápido** | Versão otimizada (PGO + LTO) e o 4º núcleo do processador do Switch trabalhando |
| 🎚️ **Menu Gráficos** | Presets (*Desempenho / Equilibrado / Qualidade*) e opções de grama, arbustos, árvores distantes, sombras, objetos pequenos e desfoque de movimento |
| 🔋 **Clock automático** | O processador e a placa de vídeo só aceleram quando o jogo precisa |
| 🖥️ **Opção 720p** | Imagem mais nítida, escolhida no menu Gráficos do jogo |
| ✅ **Jogável do começo ao fim** | Várias missões testadas num Switch de verdade, todas funcionaram |

### 📊 Desempenho

Medido num Nintendo Switch de verdade, no modo portátil. A linha da v0.3 é de um teste em jogo livre, com sys-clk e clock alto:

| | Quadros reais | Na tela, com o gerador |
|:--|:--:|:--:|
| **v0.3, 720p** *(Recomendado, padrão)* | 25–29 fps | 29–30 fps |

| v0.2 | Mundo aberto | Bases com inimigos |
|:--|:--:|:--:|
| **540p** | 30 fps | 27–30 fps |
| **720p** *(menu Gráficos)* | 28–30 fps | 25–28 fps |

### 🎮 Instalar

**O que precisa:** um Switch que rode homebrew, um cartão SD com uns 14 GB livres e os seus dois discos do MGSV de Xbox 360 (cópia **Region Free**) em `.iso`.

1. Abra o **[instalador](https://davidwstt.github.io/mgsv-recomp/)** num PC.
2. **Escolha o jogo:** selecione **os dois** `.iso` de uma vez (DVD1 + DVD2). O instalador acha o jogo e as DLCs sozinho.
3. *(Opcional)* **Imagem mais lisa:** escolha o `Lossless.dll` da sua própria cópia do [Lossless Scaling](https://store.steampowered.com/app/993090/Lossless_Scaling/) (Steam, beta `lsfg-vk`).
4. Clique em **Create `mgsv-nx.zip`** e espere: ele baixa o programa e os shaders e junta com o seu jogo.
5. **Extraia o zip na raiz do cartão SD** (`sdmc:/`).
6. Abra com a **RAM cheia**: segure **R** ao abrir qualquer jogo e inicie o MGSV pelo menu Homebrew, ou instale um forwarder (Sphaira → *Install Forwarder*, espaço de endereço **39‑bit**). O modo applet não tem memória suficiente.

### 🛠️ Abra o menu dentro do jogo (gráficos / debug)

Com o jogo aberto, aperte **A + B + X + Y + L + R ao mesmo tempo** e solte. `L` / `R` trocam de aba, o direcional escolhe e muda a opção, `+` fecha o menu e salva.

### 🔄 Já tem uma versão antiga? Só atualize

Não precisa dos discos. No **[instalador](https://davidwstt.github.io/mgsv-recomp/)**, use o quadro do topo, **“Already installed an older version? Just update”**:

1. Ele baixa só os arquivos novos (programa, shaders e configuração — uns 220 MB).
2. Extraia o zip na raiz do SD e **substitua** os arquivos.
3. **Mantenha** a pasta `switch/mgsv-nx/game_root`: os arquivos do jogo não mudam.

### ⚠️ Problemas conhecidos

- Os quadros gerados podem aparecer levemente tortos ou dobrados em giros rápidos. Dá para desligar em Gráficos → *Gerar quadros*.
- Na TV (saída em 1080p) ainda não foi medido: se ficar lento, escolha 720p em Gráficos.
- O fps ainda cai um pouco nas bases com muita coisa na tela.
- Algumas rochas vistas de longe pelo binóculo podem aparecer com manchas.
- É um alpha: pode haver outros erros — [mande os logs](#-ajude-com-logs).

### 🩺 Deu erro?

<details>
<summary><b>“Versão diferente / not supported”</b></summary>

Por enquanto só a cópia **Region Free (RF)** funciona: o `Default.xex` do DVD2 tem o SHA‑256 `8cc81ac9…0b41ee` (36.884.480 bytes). O instalador mostra o SHA‑256 do seu jogo — mande pra gente avaliar outras versões.
</details>

<details>
<summary><b>“That's DVD1”</b></summary>

Os dois discos têm um `Default.xex` do mesmo tamanho. O jogo está no **DVD2** (o que tem a pasta `master/`). Escolher os dois `.iso` de uma vez evita a confusão.
</details>

<details>
<summary><b>Falta arquivo / cópia incompleta</b></summary>

Use os `.iso` completos, não arquivos soltos copiados de dentro deles.
</details>

<details>
<summary><b>Qualquer outro erro</b></summary>

Na página do instalador, clique em **📋 Copy log to report** e cole numa [Issue](../../issues/new/choose).
</details>

### 🙏 Ajude com logs

Com os logs, os erros são achados e corrigidos muito mais rápido.

1. **Erro no instalador:** clique em **📋 Copy log to report** na página.
2. **Erro no jogo:** copie a pasta `switch/mgsv-nx/logs` do cartão SD.
3. Abra uma [Issue](../../issues/new/choose) com o modelo **Relatório de teste / log** e conte o que você estava fazendo.

> [!NOTE]
> Os logs são texto de diagnóstico. Dê uma olhada antes de postar e tire qualquer dado pessoal.

### 🗺️ Próximos passos

- [x] Abre e roda no Switch, do começo ao fim
- [x] Menu Gráficos, presets e clock automático
- [x] Versão otimizada (PGO + LTO)
- [ ] Mais desempenho nas bases
- [ ] 720p mais estável (resolução que se ajusta sozinha)
- [ ] Correções de imagem (rochas distantes)

As atualizações saem primeiro no **[YouTube](https://www.youtube.com/@Davidwstt)** — se inscreve e ativa o 🔔. Aqui: deixe uma ⭐ e use **Watch → All Activity**.

### 🤝 Créditos

Um projeto de **[Davidwstt](https://www.youtube.com/@Davidwstt)**, feito com muita IA e fé. 🤖🙏

Construído sobre o trabalho de muita gente — veja a [lista completa](#-credits) acima.

### ⚖️ Licença e aviso legal

Licenciado sob **GPL‑3.0** — veja o [LICENSE](LICENSE).

*Metal Gear Solid V: The Phantom Pain* e marcas relacionadas pertencem à **Konami**. Este é um projeto de preservação **feito por fãs, sem fins lucrativos**, **não afiliado nem endossado pela Konami**. Nenhum disco ou dado do jogo é distribuído aqui: cada pessoa usa a própria cópia legal. **Se qualquer detentor de direitos pedir, o projeto é removido imediatamente.** Veja o [aviso completo](docs/AVISO.md).
