# Samba OG · Natal 2026 no Reino Unido

A [edição publicada](https://handball-spezial-uk-christmas-2026.vercel.app/) reúne seis matérias em inglês britânico, uma galeria e dois vídeos. A BBC e a adidas não produziram nem aprovaram esta edição. A comparação de preços não confirma uma promoção da adidas UK.

## Prévia e testes

- Abra [jornal/index.html](jornal/index.html) no navegador ou use [mobile-journal-preview.html](mobile-journal-preview.html) para a prévia de celular.
- Com Node.js e npm, execute `npm run build` para gerar versões idênticas em `jornal/index.html` e `public/index.html`. As fotos, os vídeos e as fontes já estão incluídos no HTML.
- Para servir a pasta `public/` com Python 3, execute `npm start` e abra a [prévia local](http://127.0.0.1:4292/).
- Com Google Chrome instalado, execute `npm ci` e `npm test`. Os testes conferem a navegação, a galeria, os vídeos e os 19 links da adidas UK. As páginas de destino são simuladas localmente.

Os textos, estilos e arquivos de mídia estão em [uk-editorial](uk-editorial/). Consulte as [notas da edição](LEIA-ME.md) para ver os créditos, as fontes e as instruções de edição.

## Integração anterior

Os arquivos de `jornal/produto/`, o script `scripts/integrate-remote.cjs` e o teste `npm run test:legacy` pertencem à integração do Spezial. O script substitui `public/index.html` e redireciona links para o produto anterior. A edição do Samba OG usa links diretos para a adidas UK.
