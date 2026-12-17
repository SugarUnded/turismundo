# Guia Fortaleza

Site estático (HTML + CSS + JavaScript puro, sem build e sem dependências) com um guia de viagem de **Fortaleza, Ceará**:

- **Portal de entrada** com escolha do destino (Fortaleza). Sem cadastro/login por enquanto — decisão registrada.
- **Destaques** (seleção curada), **Restaurantes**, **Hospedagem**, **Pontos turísticos** (com filtro *Mais visitados* × *Pouco visitados*) e **Praias próximas** (litoral oeste/leste, com distância aproximada).
- **Busca** global por nome, bairro, tipo de cozinha, praia etc.
- Cards com descrição, dica, tags, nota (quando verificada) e link para o **Google Maps**.
- Layout responsivo (mobile-first) e sem requisições externas em tempo de execução: as fotos ficam em `assets/img/`.

> Guia pessoal e **não oficial**. Dados coletados na web em **dezembro/2026**; valores, horários e notas podem mudar — confirme antes de ir.

## Estrutura

```
fortaleza-guia/
├─ index.html        # portal + estrutura do site
├─ styles.css        # visual (paleta oceano/areia/coral, responsivo)
├─ app.js            # rotas por hash (#/fortaleza), abas, busca, render dos cards
├─ data.js           # catálogo: 41 lugares + créditos das fotos
├─ assets/
│  ├─ img/           # 22 fotos baixadas do Wikimedia Commons
│  └─ credits.json   # metadados de autoria/licença das fotos
├─ CREDITS.md        # tabela de créditos das imagens
├─ server.mjs        # servidor local mínimo (Node, sem dependências)
├─ .nojekyll         # evita processamento Jekyll no GitHub Pages
└─ README.md
```

## Rodar local

Opção 1 — abrir `index.html` direto no navegador (funciona; o site não usa `fetch`).

Opção 2 — servidor local com Node (qualquer versão recente):

```powershell
cd C:\Users\Admin\Projetos\fortaleza-guia
node server.mjs
# abra http://127.0.0.1:8080
```

## Publicar no GitHub Pages

Requisitos: conta no GitHub e autenticação nesta máquina (`gh auth login` ou git com token/SSH).

```powershell
cd C:\Users\Admin\Projetos\fortaleza-guia
git remote add origin https://github.com/<SEU_USUARIO>/fortaleza-guia.git
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → Branch: `main` / `/ (root)` → Save**.

Em 1–2 minutos o site fica em `https://<SEU_USUARIO>.github.io/fortaleza-guia/`.

Com o GitHub CLI (`gh`) instalado, dá para criar e publicar de uma vez:

```powershell
gh repo create fortaleza-guia --public --source=. --remote=origin --push
gh api -X POST repos/<SEU_USUARIO>/fortaleza-guia/pages -F "source[branch]=main" -F "source[path]=/"
```

O site é 100% estático; `index.html` precisa ficar na raiz do repositório.

## Conteúdo

- **Restaurantes (8):** Coco Bambu Beira Mar, La Bella Italia, Geppos Italiano, Moleska Gastrobar, Esttaleiro Parrilla do Mar, Vistta Rooftop, Balcone e L’Ô Restaurante.
- **Hospedagem (10):** Gran Marquise, Luzeiros, Praiano, Seara Praia, Hotel Beira Mar, Blue Tree Towers, Mareiro, Bourbon Fortaleza, Iate Plaza e Oasis Atlântico Imperial.
- **Pontos turísticos (15):** 7 mais visitados (Praia de Iracema, Ponte dos Ingleses, Praia do Futuro, Mercado Central, Catedral Metropolitana, Dragão do Mar, Beira-Mar) e 8 pouco visitados (Theatro José de Alencar, Parque Estadual do Cocó, Estação das Artes, Casa de José de Alencar, Fortaleza de Nossa Senhora da Assunção, Museu da Fundação Edson Queiroz, Floresta do Curió, Mercado dos Pinhões).
- **Praias próximas (8):** Cumbuco (Caucaia, ~27 km), Taíba (São Gonçalo do Amarante, ~60 km), Porto das Dunas (Aquiraz, ~25 km), Prainha (Aquiraz, ~30 km), Iguape (Aquiraz, ~40 km), Morro Branco (Beberibe, ~85 km), Praia das Fontes (Beberibe, ~85 km) e Canoa Quebrada (Aracati, ~160 km).

### Fontes consultadas (dez/2026)

- Espaces Fortaleza — restaurantes contemporâneos: https://espaces.com.br/em/fortaleza/contemporanea
- Melhores Destinos — hotéis na Beira-Mar: https://www.melhoresdestinos.com.br/hotel-beira-mar-fortaleza.html
- ClickPraias — praias de Fortaleza e do Ceará: https://clickpraias.com/guia/praias-de-fortaleza/
- O Povo / Destino Ceará — áreas verdes e museus gratuitos: https://www.opovo.com.br/noticias/especialpublicitario/destinoceara/2026/12/16/o-que-fazer-em-fortaleza-areas-verdes-museus-gratuitos-e-passeios-para-explorar-a-cidade-alem-da-praia.html
- Prefeitura de Fortaleza — guia cultural: https://turismo.fortaleza.ce.gov.br/component/k2/guia-cultura.html
- iFortaleza — Theatro José de Alencar e Estação das Artes: https://ifortaleza.com/pt/pontos-turisticos/theatro-jose-de-alencar e https://ifortaleza.com/pt/pontos-turisticos/estacao-das-artes
- Geppos Italiano (endereço): https://geppos.com.br/contact-us
- Balcone (endereço): https://balconeresto.com.br
- Sabores da Cidade — Vistta Rooftop e Esttaleiro: https://saboresdacidade.com/2026/03/04/3-entradas-para-provar-no-vistta-rooftop-em-fortaleza e https://saboresdacidade.com/2024/12/13/grupo-austin-anuncia-novo-restaurante-esttaleiro-parrilla-do-mar-no-cais-do-porto
- Veja — L’Ô Restaurante: https://veja.abril.com.br/entretenimento/lo-restaurante-o-melhor-variado-e-contemporaneo-de-fortaleza
- Accor Limitless — restaurantes de Fortaleza: https://all.accor.com/a/pt-br/limitless/thematics/food-drink/os-melhores-restaurantes-de-fortaleza--onde-comer-bem.html
- Grupo Dicas — hospedagens de luxo (Seara Praia): https://grupodicas.com/hospedagens-de-luxo-em-fortaleza

Fotos: Wikimedia Commons, com autoria e licença listadas em `CREDITS.md` e no rodapé do site.

## Decisões já tomadas

- Destino único por enquanto: **Fortaleza/CE** (portal já preparado para outros destinos, marcados como "em breve").
- **Sem login/cadastro** nesta versão (site estático). Se um dia precisar de cadastro real, o caminho é um backend grátis (Supabase/Firebase) ou remover a exigência de login.
- **GitHub Pages** como hospedagem (site estático, gratuito).
- Próximos passos possíveis: mapa interativo, favoritos (localStorage), fotos próprias/licenciadas para restaurantes e hotéis, mais destinos e cadastro real.
