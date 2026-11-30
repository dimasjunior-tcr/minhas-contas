# Minhas Contas: app de celular ligado à planilha

O app é uma página web instalável no celular (PWA). Ele abre a planilha **minhas contas.xlsx no seu OneDrive** pelo Excel online da Microsoft:

- o que você muda na planilha (no PC ou no Excel do celular) aparece no app ao abrir ou tocar em ↻;
- o que você muda no app é gravado na própria planilha, só nas células de digitar (as amarelas e verdes);
- as fórmulas continuam calculando no Excel; o app só mostra os resultados.

## Telas

| Tela | Aba | O que dá para fazer |
|---|---|---|
| Resumo | CONTAS | Ver o mês (saldo, conta, cartões, parte da mãe/irmã, AP, assinaturas). Só leitura. |
| Adicional | CONTAS J3:K14 | Lançar o adicional do salário de cada mês. |
| Parcelas | PARCELAMENTOS | Total por mês e cartão, e a lista de parcelas de cada mês. Só leitura. |
| Investimentos | INVESTIMENTOS | Atualizar saldos, valores a receber, empréstimos e parcelas recebidas. |
| Gastos (em Mais) | GASTOS | Ver compras em aberto; lançar compras futuras e palavras-chave. |
| De quem (em Mais) | DE QUEM | Dar dono às compras novas; acordos de divisão; compras à vista da mãe/irmã. |
| Faturas (em Mais) | FATURA SICREDI / BRADESCO | Enviar o PDF da fatura Sicredi/Bradesco; prévia com totais conferidos; grava A:E, J13, J14 e leva parcelas e totais ao HISTÓRICO. |

## Como colocar para funcionar (uma vez só)

### 1. Planilha no OneDrive
Envie `minhas contas.xlsx` para a **raiz** do seu OneDrive (fora de pastas), com esse nome. Se quiser outra pasta, mude `CAMINHO_PLANILHA` em `config.js`.

### 2. Endereço do app
O app precisa de um endereço https. Recomendo GitHub Pages (grátis): o código vai para um repositório público, **sem nenhum dado seu** (os dados só ficam no OneDrive). O arquivo `demo-local.json` tem uma cópia dos seus números para testes e **não vai** para lá.

### 3. Registrar o app na Microsoft (5 minutos)
1. Entre em https://entra.microsoft.com (ou portal.azure.com) com a mesma conta do OneDrive.
2. **Registros de aplicativo → Novo registro**.
   - Nome: `Minhas Contas`
   - Tipos de conta: **Somente contas pessoais da Microsoft** (se for conta da empresa, escolha "Contas em qualquer diretório organizacional e contas pessoais" e troque `AUTORIDADE` para `common` em `config.js`).
   - URI de redirecionamento: plataforma **Aplicativo de página única (SPA)**, endereço do app do passo 2 (ex.: `https://SEU-USUARIO.github.io/minhas-contas/`).
3. Copie o **ID do aplicativo (cliente)**.
4. Em **Permissões de API → Adicionar → Microsoft Graph → Permissões delegadas**, marque `Files.ReadWrite`.

### 4. No celular
1. Abra o endereço do app no Safari (iPhone) ou Chrome (Android).
2. Cole o ID do aplicativo na primeira tela e toque em Continuar.
3. Entre com sua conta Microsoft e aceite o acesso aos arquivos.
4. Instale: iPhone → Compartilhar → **Adicionar à Tela de Início**; Android → menu ⋮ → **Instalar app**.

## Testar sem login
Abra o endereço com `?demo` no final. Usa a cópia de `demo-local.json` e nada é gravado na planilha.

## Arquivos
- `index.html`, `estilo.css`, `app.js`: casca do app e navegação
- `planilha.js`: leitura e gravação no Excel online (Microsoft Graph); `ler`, `lerVarios`, `gravar`
- `util.js`: formatação de valores e datas, formulário de edição
- `telas/*.js`: uma tela por arquivo
- `config.js`: ID do app e caminho da planilha
- `faturas/`: leitura do PDF e gravação da fatura
- `vendor/pdfjs/`: leitor de PDF (pdf.js)
- `vendor/msal-browser.min.js`: biblioteca de login da Microsoft (v3.28.1)
