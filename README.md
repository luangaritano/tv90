# TV 90

TV de tubo dos anos 90 que roda no navegador. No **modo ao vivo**, a TV vive a mesma data e hora de 28 anos atrás, com a grade publicada na época. O calendário se repete a cada 28 anos, então o dia da semana também bate. Um programa pode passar até 10 minutos do horário para terminar, e o seguinte começa atrasado.

No **modo maratona** não há relógio: cada canal tem uma fila de vídeos inteiros. O vídeo começa do início, vai até o fim, passa um intervalo comercial da época e emenda no próximo. Cada canal lembra onde parou (fica salvo no próprio aparelho), e o guia deixa escolher um vídeo da fila.

Funciona no PC, no celular (dá para instalar na tela inicial) e no navegador da Smart TV. Os vídeos são incorporados do YouTube; nada é hospedado aqui.

## Canais

2 Cultura, 3 Telecurso, 4 SBT, 5 Globo, 7 Record, 9 Manchete (RedeTV! a partir de novembro de 1999), 11 Gazeta, 13 Band, 32 MTV, 40 Cartoon, 41 Fox Kids.

## Controles

| Ação | PC | Smart TV |
| --- | --- | --- |
| Canal | ↑ ↓ ou número | ▲ ▼ ou número |
| Volume | + − ou ← → | ◀ ▶ |
| Informação e guia | I, G | OK, OK de novo |
| Ao vivo ou maratona | L | verde |
| Trocar o ano (1995 a 2000) | , e . | azul e amarelo |
| Mexer no bombril | B ou clique na antena | |
| Tela cheia | F | |

## Arquivos

- `epoca.json`: a grade real. `dias` tem 152 datas entre 1995 e 2000; cada emissora é uma lista de pares `minuto, título`, e `titulos` guarda `[nome, programa do acervo]`. Quando falta o dia exato, o app usa o mesmo dia da semana mais próximo. `remontadas` tem MTV, Cartoon, Fox Kids e Telecurso, que não saíam na programação do jornal.
- `acervo.json`: os vídeos de cada programa. `i` = id do YouTube, `d` = duração em segundos, `p` = segundo inicial (quando um vídeo longo é dividido em episódios), `c` = já traz os comerciais da época, `a` e `dt` = ano e data da gravação. `b` = segundos em que começa cada anúncio, para o intervalo parar entre dois deles. `"s": 1` faz o programa seguir em ordem. `"e": 1` faz cada parte de um vídeo longo entrar na maratona como um episódio separado.
- `grade.json`: os vídeos da maratona de SBT, Globo, MTV, Fox Kids e Telecurso. Nos outros canais a fila sai do `acervo.json`, na ordem de `MARATONA`, em `tv.js`; no SBT, os programas de `MARATONA` se somam aos de `grade.json`.
- `tv.js`, `tv.css`, `index.html`: o aparelho.
- `iniciar.bat`: roda no Windows em http://localhost:9090

Para acrescentar um vídeo, coloque-o em `acervo.json` dentro do programa. O app prefere a gravação do próprio dia, depois a do mesmo ano.

## Créditos

Grades transcritas pelo blog [ÊHMB De Olho Na TV](https://ehmbdeolhonatv.blogspot.com/). Fontes DSEG, VT323, Abril Fatface e Archivo Narrow, todas com licença SIL Open Font.
