# willianpimenta.com

Site pessoal de Willian Rodrigues Pimenta: fundador da Astrum, COO da Beach Real Estate e desenvolvedor Full Stack.

- `/`: página inicial para empresários e clientes, com serviços, empresas, mercado imobiliário e contato.
- `/dev/`: carreira técnica para recrutadores e devs, com projetos, stack, IA e estudos.

É HTML, CSS e JavaScript puros, sem build, publicados com GitHub Pages.

## Idiomas
O site está em português, inglês e alemão. O português fica no HTML e as traduções em `assets/js/i18n.js`. Para traduzir um texto novo:
1. coloque `data-i18n="chave"` no elemento;
2. adicione a `chave` em `en` e em `de`.

## Rodar localmente
```
npx http-server -p 8080
```
