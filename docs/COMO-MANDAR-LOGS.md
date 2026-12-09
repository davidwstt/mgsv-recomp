# Como mandar logs — RASCUNHO ⚠️

> **RASCUNHO interno.** Ainda não publicado no README. Os trechos «confirmar» dependem da versão final da ferramenta. Mandar log é a forma nº 1 de ajudar: com ele a gente acha a travada/bug e conserta muito mais rápido.

## Onde fica o log

- **No Switch:** o log é gravado **ao lado da `renut.nro`**, com o nome **`mgsv.log`**
  (ex.: `sdmc:/switch/mgsv-nx/mgsv.log`). Já vem ligado por padrão.
- **No PC:** «confirmar — nome e local do arquivo de log na versão de PC»

> Dica: se deu uma **travada** (a tela congelou), feche o jogo e pegue o `mgsv.log` logo em seguida — ele guarda os últimos segundos antes de travar.

## Como mandar

1. Abra o `mgsv.log` num bloco de notas.
2. **Tire qualquer dado pessoal** antes de colar:
   - caminhos com o seu nome de usuário (ex.: `C:\Users\SEU_NOME\...`),
   - o **IP do seu console** ou da sua rede,
   - qualquer coisa que te identifique.
3. Vá no repositório → aba **Issues** → **New Issue** → escolha o modelo **"Relatório de teste / log"**.
4. Preencha o formulário (o que você estava fazendo, o que bugou, a plataforma, a versão) e **cole o log**.

> Log muito grande? Cole só a parte do fim (os últimos segundos antes do problema) ou anexe o arquivo. «confirmar se anexo é permitido no modelo»

## Quer dar um log mais detalhado? (opcional) «confirmar»

Dá pra ligar um modo de diagnóstico mais completo editando o arquivo de configuração: «confirmar qual toml / qual chave na versão final»

- «ex.: trocar `log_level` para `debug`» «confirmar»

Isso gera um log maior e mais útil pra casos difíceis. Não é obrigatório — o log normal já ajuda bastante.

## O que a gente NÃO quer no log

- Nenhum arquivo do **jogo** (o log é só texto de diagnóstico; ele não contém o jogo).
- Nenhuma **senha, chave ou token**.
- Nenhum **dado pessoal** seu.
