# Benfordův zákon

Jednoduchá React aplikace (jen frontend), která vizualizuje [Benfordův zákon](https://cs.wikipedia.org/wiki/Benford%C5%AFv_z%C3%A1kon).

## Co aplikace umí

- načte CSV vložené do textového pole (copy & paste), první řádek je hlavička
- oddělovač je středník, nebo čárka; sloupec s čísly se vybere v nabídce
- čísla musí být bez uvozovek, mezery v čísle nevadí (např. `-1 250,50`)
- vykreslí graf četnosti prvních číslic 1–9 a porovná ho s Benfordovým zákonem `P(d) = log10(1 + 1/d)`

## Testovací datová sada

[`BenforduvZakon/public/population.csv`](BenforduvZakon/public/population.csv): počet obyvatel států a regionů světa v letech 1960–2023 (17 460 řádků).

- zdroj: Světová banka, převzato z <https://github.com/datasets/population> (licence ODC-PDDL)
- soubor je převedený na středníky bez uvozovek; obsah stačí zkopírovat do textového pole a vybrat sloupec `Value`

## Spuštění

Potřeba je Node.js 20.19+ (nebo 22.12+).

```bash
cd BenforduvZakon
npm install
npm run dev
```

Produkční build: `npm run build` (výstup ve složce `dist`).

## Nasazení

Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) po každém pushi do větve `main` aplikaci sestaví a nasadí na GitHub Pages.
V repozitáři je potřeba jednou zapnout *Settings → Pages → Source: GitHub Actions*.

## Struktura

- `src/App.tsx`: vložení CSV a výběr sloupce
- `src/benford.ts`: parsování CSV a výpočet četností prvních číslic
- `src/Chart.tsx`: sloupcový graf z divů (pro každou číslici jeden div pro Benfordův zákon a jeden pro vložené hodnoty)
