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

# MGSV Recomp — alpha

[![YouTube @Davidwstt](https://img.shields.io/badge/YouTube-%40Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Davidwstt)
[![License: GPL v3](https://img.shields.io/badge/Licen%C3%A7a-GPLv3-blue?style=for-the-badge)](LICENSE)
![status: alpha](https://img.shields.io/badge/status-alpha-orange?style=for-the-badge)

Ferramenta para recompilar e rodar **Metal Gear Solid V: The Phantom Pain** (versão Xbox 360) no **PC** e no **Nintendo Switch**, a partir do **seu próprio** jogo.

> ⚠️ **Projeto em fase inicial (alpha).** Já inicia e roda, mas ainda **trava** em alguns momentos e o **áudio da abertura está mudo** (uma proteção temporária contra um bug de som, pra não estourar o alto‑falante). Não espere algo 100% ainda — dê uma ⭐ e acompanhe pra ver evoluir.
>
> 🇬🇧 Early‑stage recompiler/port tool for MGSV. **Bring your own legally‑owned game dump.** No game files are distributed here. Licensed under GPL‑3.0.

---

## ❗ Você precisa ter o jogo

Este repositório **não contém — e nunca vai conter — o jogo**. Nenhum arquivo da Konami é distribuído aqui.

Para usar, você precisa da **sua própria cópia legal** do MGSV de Xbox 360 (seu disco / seu dump). A ferramenta gera o port **na sua máquina**, a partir dos seus arquivos. Nada de jogo sobe pra cá.

## 🎮 Como usar

> 👉 **Instalador:** https://davidwstt.github.io/mgsv-recomp/
> *(Tudo roda no seu navegador — nada do seu jogo é enviado pra lugar nenhum.)*

1. **Extraia os seus 2 discos** de Xbox 360 do MGSV (você precisa ter o jogo).
2. Abra o **[instalador](https://davidwstt.github.io/mgsv-recomp/)**.
3. **Passo 1 — Jogo:** selecione o **DVD2** (o `.iso`, ou a pasta com `Default.xex` + `master/`).
4. **Passo 2 — DLC:** selecione os **4 pacotes de instalação do DVD1** (ficam em `content/0000000000000000/4B4E085E/00000002/`).
5. **Passo 3 — Criar:** clique em **Criar `mgsv-nx.zip`**. Ele baixa a NRO + shaders e monta o pacote com os seus dados.
6. **Extraia o `mgsv-nx.zip` na raiz do SD** do Switch (`sdmc:/`) e rode via Homebrew (com a RAM cheia — modo applet não tem memória suficiente).

> Foco do alpha: **estabilizar** (tirar travadas, consertar o áudio) e **performance**.

## 📺 Acompanhe no canal

As **atualizações saem primeiro no YouTube**. Se inscreve e ativa o 🔔 pra não perder nenhuma versão nova:

[![Inscreva-se no canal @Davidwstt](https://img.shields.io/badge/▶%20Inscreva--se-%40Davidwstt-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@Davidwstt)

E aqui no repositório:

- Dê uma **⭐ Star**.
- Clique em **Watch → All Activity** pra ser avisado das versões novas.

## 🩺 Deu erro ao criar o pacote?

**Qual versão do jogo funciona:** só a cópia **Region Free (RF)** — o `Default.xex` precisa ter o SHA-256 `8cc81ac9…0b41ee` (**36.884.480 bytes**). Se o seu for diferente, é **outra versão/dump** e ainda não funciona aqui. O instalador mostra o SHA-256 do **seu** jogo — **copie e mande pra gente** que dá pra avaliar adicionar suporte a mais versões.

Erros mais comuns:

- **"versão diferente / not supported":** seu dump é de outra versão/região (veja acima).
- **"falta arquivo" / cópia incompleta:** escolha a pasta **completa** do DVD2 extraído (com `Default.xex` **e** a pasta `master/`), não só o `Default.xex`.
- **Qualquer outro erro (inclusive "undefined"):** na página, clique em **📋 Copiar log pra reportar** e cole numa Issue — agora o instalador mostra o erro detalhado.

## 🙏 Ajude mandando logs

A melhor forma de ajudar é mandar **logs** do que acontece na sua máquina/Switch — travou? bugou a imagem? o som? Com os logs a gente acha e conserta os problemas **muito mais rápido**.

Como mandar:

1. **Erro no instalador (no navegador):** clique em **📋 Copiar log pra reportar** na página.
2. **Bug no jogo (no Switch):** pegue o log que o jogo grava no SD, na pasta `switch/mgsv-nx/`.
3. Abra uma **Issue** com o modelo **"Relatório de teste / log"**, cole o log e conte o que você estava fazendo.

> Os logs são texto de diagnóstico. **Dê uma olhada antes de colar e tire qualquer dado pessoal** (caminhos com seu nome de usuário, IP do console, etc.).

## 📜 Licença e créditos

Projeto por **[Davidwstt](https://www.youtube.com/@Davidwstt)** no YouTube. Feito com muita IA e fé. 🤖🙏

Licenciado sob **GPL‑3.0** — veja o arquivo [LICENSE](LICENSE).

Este projeto é construído sobre o trabalho de muita gente, com todo o crédito:

- **Renut** (renderer) — reuso permitido pelo autor.
- A **ultimate base** (`renut_nx_ultimate_base`) e o **renut‑nx**.
- Os ports cujos fixes a base carrega, entre eles: **sa2‑nx**, **NetherSX2_nx**, **battd_nx** e os ports **bejeweled3‑nx / zuma**.

*Metal Gear Solid V: The Phantom Pain* e marcas relacionadas pertencem à **Konami**. Este é um projeto de preservação/port **feito por fãs, sem fins lucrativos**, **não afiliado nem endossado pela Konami**; ele **não distribui dados do jogo** — cada pessoa usa a própria cópia legal. **Se qualquer detentor de direitos solicitar, o projeto é removido imediatamente.** Veja o [AVISO completo](docs/AVISO.md).
