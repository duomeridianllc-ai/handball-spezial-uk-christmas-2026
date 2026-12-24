# Jornal UK · Natal 2026

Prévia local e independente da edição disponível no repositório [handball-spezial-uk-christmas-2026](https://github.com/duomeridianllc-ai/handball-spezial-uk-christmas-2026). A edição remota é um conceito editorial: não é uma publicação da BBC nem uma confirmação de oferta pela adidas. Este repositório não inclui credenciais ou configuração de publicação.

## Rodar localmente

- Execute `npm start` nesta pasta com Node, npm e Python 3 disponíveis. O jornal é estático e só a pasta `public/` é servida.
- Acesse [jornal-uk.localhost:4292](http://jornal-uk.localhost:4292/). O endereço alternativo é [127.0.0.1:4292](http://127.0.0.1:4292/).
- A prévia de produto é outro projeto. Se ela estiver parada, execute `python3 -m http.server 4291 --bind 127.0.0.1` na pasta `Adidas/jornal/Adidas`, em outro terminal.

## Editar e verificar

`public/index.html` é a edição single-file gerada pelo repositório remoto. Os 11 SKUs usados na matéria apontam para o projeto de produto local, por exemplo `http://product-uk.localhost:4291/#KZ6705`. O CTA fixo usa `BD7632`. As imagens, vídeos, navegação, pesquisa e artigos permanecem embutidos na edição remota.

O jornal persiste os parâmetros de campanha na chave `kango-campaign-attributes-v1`, carrega UTMify e Google Analytics e adiciona as UTMs aos links do produto. Em produção, defina `window.CAMPAIGN_PRODUCT_ORIGIN` antes dos scripts para apontar ao domínio publicado da página de produto; localmente o padrão é `http://product-uk.localhost:4291/`.

Com os dois servidores ativos e o Google Chrome instalado, use `npm install` e `npm test`. O teste verifica o layout em duas larguras, o CTA fixo, os scripts, a persistência das UTMs e os 11 SKUs, incluindo o preço de £110 na página de produto.

Para regenerar a integração a partir de outra cópia do jornal remoto:

```sh
node scripts/integrate-remote.cjs /caminho/para/handball-repo/jornal/index.html
```
