import type { Block } from "./types";

export const SITE_URL = "https://www.tisztitofutar.hu";

export const company = {
  name: "IRON MADE Kft.",
  site: "Tisztítófutár",
  address: "2161 Csomád, Kossuth u. 125.",
  street: "Kossuth u. 125.",
  city: "Csomád",
  zip: "2161",
  phone: "06 (20) 4040-004",
  phoneHref: "+36204040004",
  email: "a.kiss@vasalok.com",
  taxId: "14474046-2-13",
  regNo: "13 09 123189",
  facebook: ["clean dress tisztitoszalon", "veresi mosoda"],
};

export const salons = [
  {
    city: "Gödöllő",
    address: "2100 Gödöllő, Bajcsy-Zsilinszky utca 5.",
    hours: [
      ["H – P", "08:00 – 17:00"],
      ["SZO", "08:00 – 12:00"],
    ],
    phone: "06 40/4040-004",
  },
  {
    city: "Veresegyház",
    address: "2112. Veresegyház, Kálvin u 29.a",
    hours: [
      ["H – P", "08:00 – 17:00"],
      ["SZO", "08:00 – 12:00"],
    ],
    phone: "06 40/4040-004",
  },
  {
    city: "Budapest",
    address: "1044. Budapest, Garam u 3. (Tesco Üzletház)",
    hours: [
      ["H – P", "09:00 – 17:00"],
      ["SZO", "08:00 – 12:00"],
    ],
    phone: "06 40/4040-004",
  },
];

export const vasalok = {
  brand: "VasalOK",
  url: "https://www.vasalok.com",
  name: "Vasalás háztól házig",
  short: "Monoton vasalás helyett, gyorsan fogyó ruhakupac.\nVasalást mi megoldjuk Ön helyett!",
  color: "#D6266E",
  image: "/img/vasalok-ingek.webp",
};

export const slogan = "Mert szenvedélyünk a tisztaság!";

/** Garancia – CleanHome / CleanOffice / CleanYacht */
export const guarantee: Block[] = [
  {
    t: "p",
    text: "Munkánkat a lehető legnagyobb körültekintéssel végezzük minden takarítás során. Munkatársainkat rendszeresen ellenőrízzük, mely jelentősen lecsökkenti a hibázás lehetőségét.",
  },
  {
    t: "p",
    text: "Mindazonáltal, ha valamivel nem lenne elégedett a takarítás után, és ezt a munkavégzés napján jelzi nekünk, haladéktalanul kijavítjuk a hibát. Mert az ügyfeleink elégedettsége számunkra alapvető kitétel és hosszútávon a legjobb reklám is. Cégünk emellett a munkatársaink által okozott esetleges károkra tekintettel 15mill. Ft-os felelősségbiztosítással is rendelkezik.",
  },
];

export const colleagues: Block[] = [
  {
    t: "p",
    text: "Munkánk során tisztában vagyunk azzal, hogy a megbízás során a legfontosabb szereplő az a személy, aki a takarítást végzi. Hiába megnyerő egy szlogen, attraktív a céglogó, kedves a hang a telefonban és szívélyes a vezetés, ha a takarítást végző emberek nem dolgoznak kiválóan!",
  },
  {
    t: "p",
    text: "Mi olyan embereket válogatunk csapatunkba, akik szeretik és kedvvel végzik munkájukat, akiknek tisztítási feladataik hibátlan elvégzésére belső kéztetésük van. Ugyanis nincs az a briliáns motivációs rendszer, mely elérhetné azt, amit az a fajta belső tettvágy okoz, mely a mi kollégáink sajátja. Mi ilyen kollégákkal dolgozunk és büszkék vagyunk erre.",
  },
  { t: "callout", text: "Ön sem fog csalódni bennünk!" },
];

export const references: Block[] = [
  { t: "p", text: "Megbízóink a magánszemélyek mellett:" },
  {
    t: "list",
    cols: true,
    items: [
      "neves nemzetközi vállalatok,",
      "szállodák,",
      "éttermek,",
      "gyárak,",
      "orvosi rendelők,",
      "társasházak",
      "wellness, fittness központok",
    ],
  },
  {
    t: "callout",
    text: "Konkrét referenciáinkat személyes kapcsolatfelvétel után tudjuk partnereink rendelkezésre bocsájtani!",
  },
];

export const ironingFaq: { q: string; a: string }[] = [
  {
    q: "Miért jó a kézi vasalás?",
    a: "A kézi vasalás képes arra, hogy bármilyen szabású és anyagú textíliát tökéletesen gyűrődésmentesen és kíméletesen simítson ki. Fontos, hogy vasalóüzemünkben a szövet számára legmegfelelőbb technológiájú vasalót választjuk a vasalás során. Vasalás előtt minden ruhadarabot megvizsgálunk és szortírozunk.",
  },
  {
    q: "Kik vasalnak a vasalok csapatában?",
    a: "Vasalónőinket hosszan teszteljük, mielőtt munkába állhatnának. Mindegyiküknek olyan magas tudás-szinttel és hosszú gyakorlattal, valamit szépérzékkel kell rendelkeznie, hogy méltán mondhatjuk – Nálunk ötcsillagos vasalónők dolgoznak!",
  },
  {
    q: "Hogyan garantálják, hogy ruháim ne keveredhessenek másokéval?",
    a: "A ruhákat, azok átvételétől, a visszaszállítás és átadás pillanatáig zárt rendszerben kezeljük. Minden ruhadoboz egyéni azonosítójellel ellátott, ill. minden vállfázott ruhanemű is azonnal megkapja a megrendelő kódját. Minden esetben ellenőrzés történik az átvételkor és a vasalás befejezése után is.",
  },
  {
    q: "Mi van, ha nem vagyok elégedett?",
    a: "Ha úgy érzed, hogy szebb munkát is lehetett volna végezni ruhádon, akkor vasalásod ingyenes volt!",
  },
  {
    q: "Meddig tart a ruhafelvétel?",
    a: "A ruhák felvételét udvarias, kedves futárunk végzi, aki a mérést, a ruhák leszámolását és a szükséges kísérő dokumentumok kitöltését maximum 10 percben elvégzi.",
  },
  {
    q: "Mi van, ha elfelejtem a visszaszállítás idejét?",
    a: "Tudjuk, hogy sok a dolgod, és rengeteg mindenre kell figyelned, ezért mi nem terhelünk újabb megjegyzendő adatokkal. Kérheted cégünktől, hogy SMS értesítést küldjünk , az egyeztett időpont előtt 1 órával. Emellett ügyfélszolgálatunk bármikor rendelkezésére áll, hogy rákérdezzen vagy akár módosítson az időponton.",
  },
  {
    q: "Mi a teendő a futár megérkezése előtt, hogy segítsem a munkáját? (polók, ingek különválogatva, vagy nem számít semmi?)",
    a: "Kedves József! Önnek nincs teendője, azon kívül, hogy eldönti mit is vasaljunk ki. Mindent a futár intéz, nem teszünk különbséget a ruhaneműk típusát tekintve, nem kell egy ingért többet fizetni például. Csak a visszaszállításkor fogja észrevenni a különbséget:(( Az ingei vállfákon érkeznek vissza, melyért nem kell extra fizetnie.",
  },
  {
    q: "Mosást is vállalnak, vagy csak vasalást? A profil korlátozódik kizárólag felsőruházatra, vagy egyéb termékek tisztitását is vállalják (pl.:alsónemű, zokni, stb.)?",
    a: "Igen vállalunk mosást is. A részletekért kérem keressen minket - 20 433 2780",
  },
  {
    q: "Gyapjúszőnyeget ill. paplant is tisztítanak?",
    a: "Természetesen ezeket is vállaljuk!",
  },
  {
    q: "Csak házhoz jöttök vagy be is lehet vinni a gödöllői címre a tisztítandó ruhaneműt?",
    a: "Be is lehet hozni, a címünk: Kossuth u. 2.",
  },
];

/** Vasalás háztól házig – árak (shared "Áraink" page on every original site) */
export const ironingPrices: Block[] = [
  {
    t: "prices",
    rows: [
      ["1 napos átfutással – Vasalás", "bruttó 2.200,- Ft / kg"],
      ["1 napos átfutással – Mosás és vasalás", "bruttó 2.400,- Ft / kg"],
    ],
    note: "**Megrendelés árát a tiszta, vasalt ruhák átvételekor fizeti ki a futárnak.**",
  },
  {
    t: "p",
    text: "Minimum megrendelés: 5kg vagy 11.000 Ft\nHa megrendelése kevesebb, mint 5kg, annak ára mindenképpen felszámításra kerül. (hiszen kg árunk a házhozszállítás díját is tartalmazza)",
  },
  { t: "h3", text: "Minél többször rendel – annál többet spórol!" },
  { t: "p", text: "**Ha kipróbálta és elégedett?**" },
  {
    t: "prices",
    rows: [
      ["A 2. rendelésre", "5% kedvezményt biztosítunk"],
      ["A 3.-ra pedig már", "8%"],
      ["Ha pedig rendszeresen nálunk vasaltat, törzsvásárlói kedvezményt kap", "10%"],
    ],
  },
  { t: "callout", text: "A hűség kifizetődik!" },
  {
    t: "p",
    text: "**Mennyi 1 kg ruha?**\n1 kg ruha hozzávetőlegesen 4-5 darab férfiing vagy 6-7 darab felnőtt póló, 6 női blúz, 12-13 gyerek body vagy póló.",
  },
];

export const grant = {
  lines: [
    "IRON MADE Korlátolt Felelősségű Társaság",
    "Csomád Kossuth utca 125.",
  ],
  body: [
    "A Versenyképes Közép-Magyarország Operatív Program támogatási rendszeréhez benyújtott",
    "**Gépesítés korszerűsítés és önkiszolgáló mosoda létrehozása az IRON MADE Kft-nél** című,",
    "**VEKOP-1.2.6-20-2020-00427** jelű támogatási kérelmét",
    "Regionális Fejlesztési Programok Irányító Hatóságának vezetője 33 278 705 Ft azaz harminchárommillió-kétszázhetvennyolcezerhétszázöt forint összegű támogatásra érdemesnek ítélte.",
  ],
  amounts: [
    ["Vissza nem térítendő támogatás összege", "33 278 705 Forint"],
    ["Feltételesen visszatérítendő támogatás összege", "33 278 705 Forint"],
  ],
};

export const terms: { title: string; text: string }[] = [
  {
    title: "1. Szolgáltatás tárgya",
    text: "Cégünk vállaja megrendelői részére vasalandó ruháik megbeszélt időben történő biztonságos elszállítását, vasalását, minőségellenőrzését, csomagolását és megrendelőhöz történő visszaszállítását.",
  },
  {
    title: "2. Területi hatály",
    text: "Szolgáltató tevékenységét Budapest és Gödöllő 20 km-es körzetében végzi. Ezen a területen kívülről érkező megrendelések esetében távolságtól függően, előre egyeztetett kiszállási díjat számíthat fel.",
  },
  {
    title: "3. A megrendelés menete",
    text: "Megrendelő rendelését a telefonos ügyfélszolgálaton vagy a onlinerendeles oldalon adhatja le. A megrendelést cégünk ügyfélszolgálati időben legkésöbb 2 órán belül, ügyfélszolgálati időn kívül a megrendelés leadását követő első munkanapon délelőtt 9.30-ig visszaigazolja. Megrendelő az egyeztettett átvételi-átadási időt legkésöbb 1 órával a tervezett találkozó előtt jogosult megváltoztatni. Ha erre nem kerül sor, cégünk jogosult kiszállásonként bruttó 500 Ft kiszállási díjat felszámolni.\n\nA futárnak történő ruhaátadáskor a megrendelőnek jelezni kell minden speciális igényét, ami a vasalást, ruhakezelést ill, hajtogatást és a visszaszállítást érinti. Cégünk a vasalás előtt minden ruhadarabot átellenőriz és még a munka megkezdése előtt dokumentál minden esetleges sérülést.\n\nCégünk jogosult olyan ruhaneműk vasalására vonatkozó megbízástól elállni, melyek kivasalása indokulatlanul nagy kockázatot és/vagy aránytalanul sok munkaórát kívánna.",
  },
  {
    title: "4. Árak, fizetési feltételek",
    text: "A szóróanyagokon és a weboldalon feltüntetett árak az áfá-t tartalmazzák. A szolgáltatás ellenértékének kifizetésére a kivasalt ruhák megrendelőnél történő átvételekor, készpénzben kerül sor.",
  },
  {
    title: "5. Minőségi garancia",
    text: "Cégünk a legmodernebb technika és képzett személyzet bevetésével biztosítja a legmagasabb szinvonalú vasalás elvégzését. Ha a megrendelő mégis minőségi kifogással élne, akkor cégünk lehetővé teszi, hogy azoknál a ruhadaraboknál vagy abban a súlyban, amelynél a minőségi kifogás fennállt, a megrendelő ingyenes szolgáltatásban részesüljön.",
  },
  {
    title: "6. Felelősség",
    text: "Munkánk során kiemelten kezeljük a biztoságot, mely a ruha átvételétől egészen a visszaszállítás és átadás pillanatáig tart. Cégünk a lehető legnagyobb gondossággal jár el a folyamat minden pontján, bizosítva a kiváló minőséget. Mindazonáltal, ha esetlegesen előfordul, és bizonyítottá válik, hogy a hogy a ruha vasalása során megsérült vagy tönkre ment, cégünk ruhadarabonként maximálisan 5.000 Ft kártérítés megfizetését teljesíti.",
  },
  {
    title: "7. Jogok, Adatvédelem",
    text: "A honlapon található tartalom az Iron Made Kft. szellemi tulajdona. Cégünk fenntart minden, az oldal bármely részének bármilyen módszerrel, technikával történő másolásával és terjesztésével kapcsolatos jogot. A laphoz tartozó oldalak tartalmát és kialakítását nemzetközi és magyar törvények védik.\n\nAz 1992. évi LXIII.tv. (A személyes adatok védelméről és a közérdekű adatok nyilvánosságáról), az 1995. évi CXIX. tv. (A kutatás és közvetlen üzletszerzés céljait szolgáló név- és lakcímadatok kezeléséről), valamint a 2001. évi CVIII. tv. (Az elektronikus kereskedelmi szolgáltatások valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről) vonatkozó rendelkezései alapján Ön az Iron Made Kft. weboldalára történő regisztrációval és a telefonos megrendelése során közölt adatainak megadásával hozzájárul ahhoz, hogy az Iron Made Kft. az Ön ada­ta­it szükség szerint a megrendelésének kezelése során, piackutatás, közvetlen üzletszerzés, vagy reklámküldés érdekében a hivatkozott jogszabályi előírások betartása mellett felhasználja. Felhívjuk figyelmét arra, hogy az adatközlés önkéntes, bármikor jogosult az adatkezelésről tájékoztatást kérni, valamint az adatok helyesbítését vagy törlését igényelni. (Az Ön által rendelkezésre bocsátott adatok valódiságáért felelősséget nem vállalunk.)",
  },
];
