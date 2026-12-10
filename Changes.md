# Correções de acessibilidade aplicadas à cópia da página inicial

Feitas em 10/12/2026, em duas rodadas. O `original.html` continua sem alterações, como referência.

Arquivos: `index.html` (marcação), `acessibilidade.css` (aparência), `acessibilidade.js` (comportamento de teclado e leitor de tela, carregado no fim do `<body>`) e `fontes/` (fonte de ícones). Os códigos entre parênteses são os achados do E2.

## Achados da página inicial (P1)

| Achado | Problema | O que foi feito |
|---|---|---|
| A01 | O CSS do MPT tira o contorno de foco (`outline: 0`) | Contorno laranja de 3 px com anel branco em todo elemento focado pelo teclado. Nos cards de áreas, nas miniaturas de vídeo, no carrossel de notícias e no mapa, a caixa em volta corta o que passa da borda, então ali o contorno é desenhado por dentro |
| A02 | Submenu aberto pelo mouse não fecha com Esc | Esc fecha o submenu, inclusive quando aberto pelo mouse, sem mover o ponteiro |
| A03 | "Denuncie", submenus e "Alto contraste" não funcionam pelo teclado | Itens com submenu viraram `<button>` com `aria-expanded`; serviços ganharam `href` e `role="button"` e abrem com Enter ou Espaço; "Alto contraste" responde no link inteiro, com `aria-pressed` |
| A05 | Títulos de seção sem marcação de cabeçalho | "Áreas de atuação", "Notícias", "Multimídia" e "MPT nos Estados" marcados como cabeçalho de nível 2 |
| A06, AM02 | Sem `h1` e com saltos de nível | `h1` (só para leitor de tela), `h2` "Destaques" e "Serviços", notícias e colunas do rodapé no nível 3; nenhum salto de nível na página |
| A07, AM01 | Sem `<nav>`, sem `<main>` e sem link de salto | "Pular para o conteúdo" é o primeiro elemento e aparece no primeiro Tab; menu em `<nav aria-label="Menu principal">`; conteúdo em `<main id="conteudo">` |
| A08 | Cards de áreas, seletor de estado e outros sem nome | Cards com `alt` "Área de atuação: …"; `<label for>` nos 7 seletores de estado |
| A10 | Escolher o estado já mudava de página | O seletor não redireciona; a página só muda no botão "Continuar", e sem estado escolhido aparece "Escolha um estado antes de continuar." |
| A14 | Em telas estreitas somem Acessibilidade, Busca, Acesso externo e Alto contraste | Abaixo de 600 px esses quatro viram uma faixa horizontal logo abaixo do banner |
| A16 | Carrossel de banners inalcançável | Lista "Destaques" com um link por banner (aparece sobre o banner quando recebe foco e mostra o banner certo) e botão "Pausar destaques", que mantém o carrossel parado mesmo com o mouse passando por cima, até a pessoa clicar em "Retomar destaques" |
| A17 | Submenus não abrem com VO+Espaço | Resolvido junto com A03 (botões de verdade) |
| Visibilidade dos submenus (1.4.10, 2.4.11) | "Procuradorias Regionais" tinha 25 itens e passava de 1.000 px de altura: com o cabeçalho fixo, os últimos itens ficavam fora da tela, sem como rolar (já acontecia no original) | O submenu virou uma grade de duas colunas, na mesma ordem do Tab, e cabe numa tela de 900 px. Todos os submenus ganharam limite de altura com rolagem só para baixo (telas baixas e zoom), ficam na frente dos outros itens do menu, mostram o contorno de foco por dentro e têm a largura mínima do original |
| A18 | Hand Talk só é alcançado depois do rodapé | O widget é movido para logo depois do link de salto assim que carrega; a caixa em volta dos dois botões, que recebia foco sem fazer nada, saiu da ordem do Tab |
| A19 | Mapa sem alternativa; marcadores anunciados como "PRT1", "PRT2"… | Marcadores com o nome completo (ex.: "Procuradoria Regional do Trabalho da 2ª Região: São Paulo"); link "Pular o mapa" antes dele, que leva ao link "Ver a lista das procuradorias regionais em texto" logo abaixo, sem passar pelas 27 paradas de Tab do mapa |
| A20 | Vídeos inalcançáveis | Cada miniatura virou um link para a página do vídeo, com nome (ex.: "Vídeo: Campanha Memórias Negras") |
| A21 | "Group" vazios no carrossel de áreas | As cópias que o carrossel cria para girar em loop ficam ocultas para leitor de tela e fora do Tab; setas viram botões com nome; o giro para quando o foco entra |
| A22 | Texto dos cards só na imagem | Nome da área no `alt` (ver limitações) |
| A23, AM09 | Imagens anunciadas pelo nome do arquivo | Todas as imagens têm `alt`: com o texto da imagem nos banners e serviços, vazio quando a legenda ao lado já diz o mesmo (notícias, ícone de play) |
| AM06, AM07 | Links e botões sem nome | Nome em "Voltar ao topo", busca, redes sociais, barra lateral, A+/A- e links do SmartLab |
| AM08 | Ícones decorativos expostos | `aria-hidden="true"` em todos os ícones `<i class="fa…/ion…">` |
| AM16 | `id="ul-midias"` repetido | A segunda lista virou `id="ul-fonte"`, com a mesma aparência |

Verificado no navegador, em 1440 px e 320 px: nenhum link ou botão sem nome, nenhuma imagem sem `alt`, nenhum id repetido, um único `h1`, nenhum salto de nível nos cabeçalhos, e as regiões cabeçalho, navegação, principal, mapa e rodapé presentes.

## Ícones e setas

Os ícones (setas do menu, lupa, redes sociais, setas dos carrosséis) apareciam como quadrados nas **duas** versões, porque o site do MPT não deixa a fonte de ícones ser usada fora do domínio dele. A fonte Ionicons 2.0.1 (licença MIT) agora vem da pasta `fontes/`, e as setas do carrossel de banners usam essa mesma fonte. O `original.html` não recebe essa correção e continua com os quadrados.

## Como testar

1. Abra o `index.html` pelo servidor (`servidor-para-o-mac.bat` ou `python -m http.server 8000`).
2. Tab: "Pular para o conteúdo" aparece no canto superior esquerdo; o próximo Tab vai para o Hand Talk.
3. Tab até "Ministério Público do Trabalho": Enter abre o submenu, Tab percorre, Esc fecha.
4. Tab até "Denuncie": Enter abre a janela com foco no seletor; "Continuar" sem estado mostra o aviso; Esc fecha e volta para "Denuncie".
5. Tab até a lista "Destaques": cada link aparece sobre o banner e o carrossel para. "Pausar destaques" para a rotação até ser clicado de novo.
6. Antes do mapa, "Pular o mapa" leva direto à lista em texto, e o Tab seguinte já vai para o rodapé.
7. Com o VoiceOver (Cmd+F5), abra o rotor (VO+U) e confira cabeçalhos, regiões e links.
8. Compare com o `original.html`.

## Limitações

- No site real, menu, serviços e janelas são montados por JavaScript (`index.js` e `funcoes.js`). A correção definitiva seria nessas funções; aqui ela foi feita no HTML já montado.
- Os nomes dos banners e dos vídeos foram escritos a partir do endereço de cada um; confira se batem com o texto da imagem.
- Os vídeos levam à página de cada vídeo em mpt.mp.br, não ao player que o site abre por cima da página (esse player dependia da API que a cópia não acessa).
- A22: o `alt` dá o nome da área, mas a explicação que está desenhada na imagem continua só na imagem.
- Os links com o mesmo texto no menu e no rodapé (AM18) e o contraste de cores (AM19) não foram alterados.
- O Hand Talk é um serviço externo: ele foi movido de lugar, mas o funcionamento interno é dele.
- O menu do celular (hambúrguer) ganhou nome, mas os submenus no celular seguem o `script.js` do MPT e não foram testados com leitor de tela.
