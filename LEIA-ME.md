# Samba OG · Especial de Natal do Reino Unido

A página em [jornal/index.html](jornal/index.html) já inclui as fotos, os dois vídeos, as fontes e a navegação. Pode ser aberta diretamente no navegador. Para revisar a versão de celular, abra [mobile-journal-preview.html](mobile-journal-preview.html).

Este especial publicitário está em inglês britânico. O cabeçalho usa o mesmo arquivo SVG da referência do Spezial. A seção “About this edition” e o rodapé esclarecem a autoria. A BBC e a adidas não produziram nem aprovaram esta edição.

As seis matérias usam “Buy one, get one free” como exemplo de compra. A adidas UK exclui o B75806 de promoções. As datas de 25 a 31 de dezembro de 2026, os preços dos exemplos e os cálculos de economia são ilustrativos. Os links abrem o catálogo ou a ficha britânica de cada produto e não aplicam descontos.

## Como editar

- Os textos, as legendas e as referências estão em `uk-editorial/edition.cjs`.
- O HTML e os estilos ficam em `uk-editorial/`. O banner está em `campaign.html`. O HTML e a tipografia do banner vêm da versão do Spezial, com o nome Samba OG. O botão abre a coleção de Samba na adidas UK.
- Os registros das imagens, vídeos e links estão em `uk-editorial/media/uk.json`, `uk-editorial/media/features.json` e `uk-editorial/media/editorial.json`.
- Execute `node build.cjs` na raiz para gerar novamente o arquivo da matéria. Para checar a navegação e os destinos, com Playwright disponível e Chrome instalado, execute `node check-uk.cjs` e `node check-uk-links.cjs`.
- O conteúdo da pasta `jornal/` é a edição estática. Não há catálogo de venda, formulário de pagamento ou monitoramento de visitantes nesta versão.

## Conferência da edição

A edição preserva a sequência das dez telas, os identificadores das seis matérias, a disposição dos parágrafos e das figuras, as datas, os espaços das perguntas sobre a oferta, os cinco itens da galeria, os dois vídeos e os 19 links externos. As duas barras comparam o custo hipotético de dois pares. A navegação, o título NEWS e as seis editorias seguem a referência original. Os destinos dos cliques foram testados localmente com as URLs esperadas. Estoque e preços podem mudar.

- A [ficha britânica do B75806](https://www.adidas.co.uk/samba-og-shoes/B75806.html) identifica a combinação Cloud White, Core Black e Clear Granite. A ficha informava a exclusão de todos os descontos e ofertas promocionais. Nenhum vídeo do B75806 foi identificado entre as mídias disponibilizadas nessa ficha.
- O exemplo de dois pares de £90 compara o total normal de £180 com £126 após 30% de desconto e £90 com o segundo par grátis. O [guia da Clarks](https://www.clarks.com/en-gb/editorial/suede-shoe-care) orienta sobre camurça.
- As 11 versões foram conferidas nas fichas britânicas. A foto do tênis preto junto ao carro vem da [campanha do Samba](https://www.adidas.co.uk/samba). Ela ilustra a combinação preto e branco, compatível visualmente com a ficha B75807. A imagem de campanha não contém um código de produto.
- Os dois vídeos na matéria vêm das páginas [IF6513](https://www.adidas.co.uk/samba-og-shoes/IF6513.html) e [IH3979](https://www.adidas.co.uk/samba-og-shoes/IH3979.html). Ambos foram conferidos por amostragem, sem trilha de áudio. Os quadros de IF6513 e ID1481 foram extraídos dos vídeos da adidas aos 3,60 s e 4,08 s. Os endereços de origem, parâmetros e identificadores estão nos registros de mídia. As somas SHA-256 ficam em `integridade.json`.

## Seleção de fotografias em uso

A foto da loja vem do portfólio da Trebbi. A adidas publicou as demais fotos dos tênis. As fotos das fichas de produto permanecem em detalhes de construção, cores e materiais. As chamadas editoriais abrem a reportagem, onde os botões comerciais identificam as versões das respectivas figuras. A imagem de uma chamada pode retratar outra cor do Samba. Nenhuma das fotos foi criada por IA ou adaptada de uma imagem do Spezial para esta edição.

- A [foto da Trebbi](https://www.trebbi.co/images/portfolio/adidas/1920_1080_crop_425_oxford_street5680__1920_x_1080_ovgar2aaqq.jpg) mostra a fachada da loja adidas LDN em [425 Oxford Street, Londres](https://www.oxfordstreet.co.uk/shop/adidas/). O arquivo está na resolução original de 1920 por 1080 pixels. A referência é o [portfólio da Trebbi](https://www.trebbi.co/portfolio).
- Nas sugestões de leitura, a [história do Samba publicada pela adidas](https://news.adidas.com/football/we-gave-the-world-a-samba--a-legendary-shoe-with-a-rich-history/s/0d6c1bc5-ade8-4066-bfaf-689ab0fa79ed) fornece o registro em movimento de um skatista. A [página da adidas para o B75806](https://www.adidas.com/kw/en/samba-og-shoes/B75806.html) também mostra a cena. A leve perda de nitidez faz parte do registro original.
- O [guia da adidas sobre como usar o Samba](https://www.adidas.com/us/blog/how-to-style-the-adidas-samba-5-outfits-and-ideas) mostra os pares vermelho e verde. O CSS enquadra as fotos do lado direito dos painéis de segunda e quinta-feira. Os arquivos originais estão inteiros. A [produção da adidas Japão com o modelo marrom](https://www.adidas.jp/lookbook/26582228) ilustra a chamada sobre cuidados.
- A [foto de abertura da reportagem](https://www.adidas.jp/lookbook/26502626) e a [foto da galeria](https://www.adidas.jp/lookbook/26482217) apresentam o B75806 em produções diferentes da adidas Japão.
- O [look com estampa de leopardo](https://www.adidas.jp/lookbook/25816953) apresenta o [JI2734](https://www.adidas.co.uk/samba-og-shoes/JI2734.html). Ele substitui o JR0891 na reportagem de negócios e na galeria, inclusive nos respectivos links. As fotos da equipe da adidas Japão usam a hospedagem de imagens indicada no site da adidas.
- A autorização para veiculação comercial das imagens e dos vídeos não foi verificada. Consulte os titulares antes de usar as peças em mídia paga. O arquivo `integridade.json` registra os hashes SHA-256, tamanhos e datas dos arquivos em UTC.
