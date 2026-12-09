# Como mandar logs — RASCUNHO ⚠️

> **RASCUNHO interno.** Ainda não publicado no README. O que depende da versão final está marcado com ⏳. Mandar log é a forma nº 1 de ajudar: com ele a gente acha a travada/bug e conserta muito mais rápido.

## Onde fica o log

- **No Switch:** o log é gravado num arquivo **`.log` ao lado da `renut.nro`** (ex.: `sdmc:/switch/mgsv-nx/mgsv.log`).
- **No PC:** ⏳ *(nome/local do log na versão de PC — entra aqui depois).*

> Dica: se deu uma **travada** (a tela congelou), feche o jogo e pegue o `.log` logo em seguida — ele guarda os últimos segundos antes de travar.

## O log está ligado?

A versão de **teste** já vem com o log ligado. Se não aparecer nenhum `.log` ao lado da NRO, abra o **`mgsv.toml`** (ao lado da NRO) e garanta estas duas linhas:

```
log_file_writer = true
log_level = "info"
```

Salve e rode de novo — o `.log` vai aparecer.

## Como mandar

1. Abra o `.log` num bloco de notas.
2. **Tire qualquer dado pessoal** antes de mandar:
   - caminhos com o seu nome de usuário (ex.: `C:\Users\SEU_NOME\...`),
   - o **IP do seu console** ou da sua rede,
   - qualquer coisa que te identifique.
3. Vá no repositório → aba **Issues** → **New Issue** → modelo **“Relatório de teste / log”**.
4. Preencha (o que você fazia, o que bugou, a plataforma, a versão) e **cole o log**.

> **Log muito grande?** Cole só o fim (os últimos segundos antes do problema). Pra anexar o arquivo: o GitHub às vezes recusa `.log`, então **renomeie para `.txt`** ou **compacte em `.zip`** e arraste pra Issue.

## Quer um log mais detalhado? (opcional)

Pra casos difíceis, troque no **`mgsv.toml`**:

```
log_level = "debug"
```

Isso gera um log maior e mais útil. Não é obrigatório — o log normal (`"info"`) já ajuda bastante. Depois é só voltar pra `"info"`.

## O que a gente NÃO quer no log

- Nenhum arquivo do **jogo** (o log é só texto de diagnóstico; ele não contém o jogo).
- Nenhuma **senha, chave ou token**.
- Nenhum **dado pessoal** seu.
