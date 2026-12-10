# Cópia da página inicial do MPT (https://mpt.mp.br/)

Capturada em 08/12/2026 para o trabalho de avaliação de acessibilidade.

## Arquivos

- `index.html`: a cópia que você edita.
- `original.html`: a mesma página, sem nenhuma alteração. Use como referência fixa, porque o site real muda todo dia (campanhas e notícias).
- `acessibilidade.css`: carregado por último no `index.html`, para corrigir contraste, foco, tamanhos etc. sem mexer nos CSS do MPT.

Para abrir, dê dois cliques no arquivo. Se algo não carregar, rode um servidor local na pasta:
`python -m http.server 8000` e acesse http://localhost:8000/

## Como a cópia foi feita

No site real, o HTML que o servidor envia vem quase vazio. Menu, serviços, notícias, ícones da barra lateral e rodapé são buscados por JavaScript na API do Plone (`objetosAPI()` em `index.js`) e montados por funções como `insereServico`, `insereMenuRodape` e `insereAcessibilidade` (em `index.js` e `funcoes.js`). Uma cópia local não consegue chamar essa API.

Por isso, esta cópia guarda o HTML **já montado**, com o conteúdo daquele dia escrito direto no arquivo. Assim você pode editar a marcação no próprio HTML.

- CSS, imagens e bibliotecas (jQuery, Bootstrap, Revolution Slider, Swiper, Slicebox, Leaflet) continuam vindo de mpt.mp.br e dos CDNs originais.
- O carrossel principal, o carrossel de áreas de atuação, o carrossel de notícias, o mapa com as 24 procuradorias, os botões A+/A-, os modais de serviços e o botão de alto contraste funcionam.
- Removidos: Google Analytics e a chamada `objetosAPI()`.

## Diferenças em relação ao site real

- As miniaturas de vídeo não abrem o player. O clique era ligado pela função que lê a API.
- O widget Hand Talk (Libras) é carregado, mas pode não aparecer fora do domínio do MPT.
- Se algum ícone aparecer como quadrado, é a fonte de ícones de mpt.mp.br sendo bloqueada fora do site. Rodar o servidor local costuma resolver.