# Molinari Motors — site

Novo site da Molinari Motors, revenda de seminovos premium em Goiânia.

Feito com **Next.js 16** (App Router), **React 19**, **TypeScript** e **Tailwind CSS 4**. Todas as páginas são geradas no build (site estático), sem banco de dados: contato, troca, favoritos e agendamento abrem o WhatsApp com a mensagem pronta.

## Rodar

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:3000
npm run build   # gera o site
npm start       # serve o build
```

## Estrutura

| Pasta | O que tem |
|---|---|
| `app/` | Páginas: início, estoque, carro, sobre, vídeos, contato |
| `components/` | Componentes (cartão, galeria, zoom, seletor, rodapé…) |
| `lib/` | Dados prontos (`veiculos.json`, `empresa.json`, `logos.json`, `sobre.json`) e funções |
| `public/` | Fotos dos carros em WebP, logos, vídeo da loja |
| `scripts/` | Geram os dados e as fotos a partir do material extraído do site antigo |

## Atualizar o estoque

Os scripts de `scripts/` (`npm run dados`) leem as pastas `../dados` e `../midia` com o material original (fotos em alta e JSON do Shopify). Essas pastas não estão no repositório por causa do tamanho. Os arquivos que o site usa já estão gerados em `lib/` e `public/`, então o build funciona sem elas.
