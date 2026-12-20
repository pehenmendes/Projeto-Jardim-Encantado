# 🌷 Jardim Encantado

Site feito com **Vite + React** para plantar, cuidar e colher flores — e montar buquês.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # gera a pasta dist/ para publicar
npm run preview  # testa o build
```

## Como funciona

1. **Catálogo** — 10 sementes (incluindo o *Lírio Branco* e o *Lírio Tigre*). Clique em "Plantar semente".
2. **Jardim** — há 5 canteiros, então **no máximo 5 flores podem estar plantadas ao mesmo tempo**. Cada flor precisa de um número de regas (3 a 5) para crescer: semente → broto → crescendo → botão → flor aberta.
3. **Colher** — com a flor aberta, o botão "Colher flor" a leva para a cesta e libera o canteiro.
4. **Buquê** — escolha de 2 a 12 flores da cesta, um papel de embrulho e um nome. Os buquês ficam salvos e podem ser desmanchados (as flores voltam para a cesta).

O progresso é salvo automaticamente no `localStorage` do navegador.

## Estrutura

```
src/
├── App.jsx                  # abas, avisos e ações do jogo
├── data/flowers.js          # catálogo das 10 flores, papéis e limites (MAX_PLOTS = 5)
├── hooks/useGarden.js       # estado (reducer) + persistência
└── components/
    ├── Bloom.jsx            # desenho SVG de cada tipo de flor
    ├── Plant.jsx            # planta em crescimento
    ├── Catalog.jsx          # catálogo de sementes
    ├── Garden.jsx           # canteiros, rega e colheita
    ├── BouquetTab.jsx       # cesta, montagem e galeria de buquês
    └── Bouquet.jsx          # desenho SVG do buquê
```

Para adicionar uma flor nova, basta incluir um item em `FLOWERS` (`src/data/flowers.js`).
Para mudar o limite de canteiros, altere `MAX_PLOTS`.
