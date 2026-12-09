# MGSV Recomp — alpha

Ferramenta para recompilar e rodar **Metal Gear Solid V: The Phantom Pain** (versão Xbox 360) no **PC** e no **Nintendo Switch**, a partir do **seu próprio** jogo.

> ⚠️ **Projeto em fase inicial (alpha).** Já inicia e roda, mas ainda **trava** em alguns momentos e o **áudio da abertura está mudo** (uma proteção temporária contra um bug de som, pra não estourar o alto‑falante). Não espere algo 100% ainda — dê uma ⭐ e acompanhe pra ver evoluir.
>
> 🇬🇧 Early‑stage recompiler/port tool for MGSV. **Bring your own legally‑owned game dump.** No game files are distributed here. Licensed under GPL‑3.0.

---

## ❗ Você precisa ter o jogo

Este repositório **não contém — e nunca vai conter — o jogo**. Nenhum arquivo da Konami é distribuído aqui.

Para usar, você precisa da **sua própria cópia legal** do MGSV de Xbox 360 (seu disco / seu dump). A ferramenta gera o port **na sua máquina**, a partir dos seus arquivos. Nada de jogo sobe pra cá.

## 🎮 Como usar (resumo — passo a passo detalhado em breve)

1. Tenha os arquivos do **seu** jogo (os ISOs do disco de Xbox 360).
2. Rode o instalador: ele lê os seus arquivos e **gera o pacote localmente**.
3. Copie o pacote gerado pro seu **Switch** (ou rode no **PC**).

> As instruções completas entram aqui conforme a ferramenta for publicada. Por enquanto o foco é **estabilizar** o port (tirar as travadas, consertar o áudio).

## ⭐ Acompanhe

Isso muda rápido. Pra receber as novidades:

- Dê uma **⭐ Star** no repositório.
- Clique em **Watch → All Activity** pra ser avisado das versões novas.

## 🙏 Ajude mandando logs

A melhor forma de ajudar é mandar **logs** do que acontece na sua máquina/Switch — travou? bugou a imagem? o som? Com os logs a gente acha e conserta os problemas **muito mais rápido**.

Como mandar:

1. (Como gerar o log: qual arquivo e onde fica — entra aqui.)
2. Abra uma **Issue** usando o modelo **"Relatório de teste / log"**.
3. Cole o conteúdo do log e conte o que você estava fazendo.

> Os logs são texto de diagnóstico. **Dê uma olhada antes de colar e tire qualquer dado pessoal** (caminhos com seu nome de usuário, IP do console, etc.).

## 📜 Licença e créditos

Licenciado sob **GPL‑3.0** — veja o arquivo [LICENSE](LICENSE).

Este projeto é construído sobre o trabalho de muita gente, com todo o crédito:

- **Renut** (renderer) — reuso permitido pelo autor.
- A **ultimate base** (`renut_nx_ultimate_base`) e o **renut‑nx**.
- Os ports cujos fixes a base carrega, entre eles: **sa2‑nx**, **NetherSX2_nx**, **battd_nx** e os ports **bejeweled3‑nx / zuma**.

*Metal Gear Solid V: The Phantom Pain* e marcas relacionadas pertencem à **Konami**. Este é um projeto de preservação/port feito por fãs; ele **não distribui o jogo** — cada pessoa usa a própria cópia.
