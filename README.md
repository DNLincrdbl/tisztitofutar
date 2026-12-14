# Tisztítófutár – új weboldal (Next.js 16)

A régi `tisztitofutar.hu` + 5 subdomain (CleanHome, CleanOffice, CleanYacht, CleanDress, CleanOzone) egyetlen domainre összevonva.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Felépítés

| URL | Régi oldal |
| --- | --- |
| `/` | tisztitofutar.hu (választó) |
| `/lakastakaritas` (+ 7 aloldal) | cleanhome.tisztitofutar.hu |
| `/irodatakaritas` (+ 3) | cleanoffice.tisztitofutar.hu |
| `/hajotakaritas` (+ 3) | cleanyacht.tisztitofutar.hu |
| `/ruhatisztitas` (+ 8) | cleandress.tisztitofutar.hu |
| `/ozonos-fertotlenites` | cleanozone.tisztitofutar.hu (+ az ózonos blogcikk) |
| `/rendeles`, `/kapcsolat`, `/rolunk`, `/gyik`, `/aszf`, `/palyazat` | közös oldalak |

- **Tartalom:** `src/content/` – minden szöveg szó szerint az eredeti oldalakról. Új szöveg vagy ár itt írható át.
- **Képek:** `public/img/` – az eredeti oldalak képei WebP-re konvertálva.
- **301 átirányítások** a régi subdomain URL-ekről: `next.config.ts`. Csak akkor működnek, ha a régi subdomainek DNS-e is erre a szerverre mutat.
- **Régi aliasok:** `/cleanhome`, `/cleanoffice`, `/cleanyacht`, `/cleandress`, `/cleanozone` → az új útvonalra.
- **SEO:** oldalanként title/description/canonical, `sitemap.xml`, `robots.txt`, JSON-LD (LocalBusiness, Service, BreadcrumbList, FAQPage).

## Dizájn

- **Főoldal hero:** középen „Clean” + váltakozó szó (home → office → yacht → dress → ozone). Minden váltásnál az új fotó kerek mosógépajtóként nyílik ki a régi fölött (forgó „dob”, kifutó gyűrű), a betűk kirepülnek/berepülnek, és a nagy vonalrajz kitörlődik, majd a következő tárgyként rajzolódik újra (ház → lámpa → hajó → mosógép → O₃). Alul fülek folyamatjelzővel.
- **Választó: „utcasor”.** Hat kirakatív egy sorban, mindegyikben a márka saját tárgya (ház, asztali lámpa, hajó, mosógép, ózonbuborék, vasaló) egy kerek fotós ablakkal. Rávitt egérre az egész hero átszíneződik a márka színére; kattintásra az ablak átúszik (View Transition) a márkaoldal hero-jába.
- **Minden márka önálló mini-site** saját layouttal, színvilággal, menüvel (`src/app/<márka>/layout.tsx`, témák: `src/content/themes.ts`).
- **Márkaoldal felépítése:** hero → kulcsszámok (`src/content/highlights.ts`, mind az eredeti szövegből) → szekciók ragadós címmel → fotók → szolgáltatáslista egér alatti képpel → ár-előzetes → garancia → rendelés. Aloldalak: képes fejléc, aloldal-pillsor, „Következő oldal” blokk.
- **Egyedi interaktív elem márkánként** (`src/components/brand/features/`, adatok: `src/content/derived.ts` – közvetlenül az árlistákból): CleanHome árkalkulátor; CleanOffice „éjszakai műszak” (görgetésre kigyulladó irodaház + lépések); CleanYacht hajóméret-váltó árakkal; CleanDress árkereső árcédulákkal; CleanOzone ózon–klór összehasonlítás, kezelési idővonal, biztonság.
- **Navbar:** matt üvegpanel (`.glass`).
- **Hero pillanatok** (`src/components/brand/heroes/`): CleanHome – letörölhető poros üveg; CleanOffice – zseblámpa-fény az egér után; CleanYacht – réz hajóablak hullámzó vízzel és CLEAN jelzőzászlók; CleanDress – forgó dob árcédulákkal; CleanOzone – 3D O₃ molekula.
- **Betöltés:** a dob megtelik vízzel, majd kinyílik az ajtó (`Preloader.tsx`, munkamenetenként egyszer).
- **Betűk:** Nunito (lekerekített, vastag címek, teljes magyar ékezet) + Figtree (szöveg).

## Élesítés előtt teendő

1. **Rendelési űrlap:** `src/app/api/rendeles/route.ts` most csak validál és naplóz. Be kell kötni email-küldést (pl. Resend / SMTP).
2. Az akciók oldalon (`/ruhatisztitas/akcios-ajanlataink`) **2021-ben lejárt akciók** vannak – frissíteni vagy törölni kell.
3. CleanOzone-hoz nem volt árlista az eredeti oldalon.
4. Impresszum: a tárhelyszolgáltató adatait az új hosztinghoz kell igazítani.
5. Az eredeti szövegek egyértelmű elírásait javítottuk (pl. „épülebe” → „épületbe”, „kisálatokat” → „kisállatokat”, „Úzletház” → „Üzletház”) – a teljes szöveg lektorálása még hátravan.
6. A főoldal saját szövegei (hero alcím, rendelés lépései, „2008 óta…”) újak – jóváhagyatni.
