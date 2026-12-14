import type { Service } from "./types";
import { colleagues, guarantee, ironingPrices, references } from "./company";

const HOME_PHONE = "(20) 433-27-80";

export const services: Service[] = [
  /* ------------------------------------------------------------------ */
  {
    key: "home",
    slug: "lakastakaritas",
    brand: "CleanHome",
    brandWord: "Home",
    name: "Lakástakarítás",
    h1: "Lakástakarítás, bejárónőszolgálat és nagytakarítás",
    description:
      "Takarító szolgálat akár a hét minden napjára: bejárónőszolgálat, nagytakarítás, függöny- és szőnyegtisztítás. 15 millió Ft-os felelősségbiztosítás, garancia.",
    short: "Takarító szolgálat akár a hét minden napjára...",
    color: "#5A2A6E",
    colorSoft: "#EFE6F2",
    phone: HOME_PHONE,
    heroImages: [
      { src: "/img/home-takarito.webp", alt: "Takarítónő tisztítószerekkel egy világos fürdőszobában" },
      { src: "/img/home-portoros.webp", alt: "Bútor portalanítása zöld törlőkendővel" },
      { src: "/img/home-suto.webp", alt: "Sütő tisztítása sárga gumikesztyűben" },
      { src: "/img/home-felmosas.webp", alt: "Felmosás egy nappaliban, előtérben tisztítószeres vödör" },
    ],
    blocks: [
      { t: "h2", text: "Miért válasszon minket?" },
      {
        t: "lead",
        text: "Cégünk nem kisebb célkitűzést fogalmazott meg, minthogy ügyfeleink számára egyik legnagyobb kincsük - otthonuk - csillogó tisztaságát, ragyogását teremtsük meg. Mindezt úgy hogy Ön közben teljes nyugalommal koncentrálhasson munkájára vagy hódolhasson szenvedélyéknek.",
      },
      {
        t: "p",
        text: "Célunk az, hogy azon a napon, mikor munkatársaink otthonában dolgoztak, úgy érezze mikor hazaér, hogy igazi „angyalok” jártak házában, akik tökéletes tisztaságot hintettek szét mindenütt. Szeretnénk, ha ezen a napon Ön csak elnyújtózna kedvenc fotelében és élvezné csodálatos otthona nyugalmát!",
      },
      {
        t: "p",
        text: "Ugye Önnek is szüksége van ilyen a napokra, hogy feltöltődjön és újult erővel foghasson neki következő napi teendőihez?!",
      },
      {
        t: "p",
        text: "Munkatársainkat nagyon-nagy gondossággal válogatjuk ki, hiszen tudjuk, hogy a jó technológia és a kiváló tisztítószerek messze nem elegendőek a jó munkavégézéshez. Maximálisan megbízható, a munkáját szerető, a tisztaságot lételemének tekintő, kedves, jó kedélyű kollégák azok, akik ügyfeleink felé napról napra képviselik vállalatunkat és filozófiánkat.",
      },
      { t: "callout", text: "Igazi erősségünk munkatársainkban rejlik!" },
    ],
    subpages: [
      {
        slug: "hogyan-dolgozunk",
        nav: "Hogyan dolgozunk",
        title: "Hogyan dolgozunk?",
        description:
          "Így dolgozik a CleanHome: személyes felmérés, pontos feladatlista, ellenőrzött munka. Függönytisztítás és szőnyegtisztítás felsőfokon.",
        image: "/img/csik-7.webp",
        blocks: [
          {
            t: "steps",
            items: [
              "Online vagy telefonos jelentkezésekor kollégánk felveszi adatait, rögzíti igényeit és egy egyeztetett időpontban felkeresi Önt otthonában. Ekkor pontos feladatlistát készít az Ön által elmondottak és a lakás, ill. ház specialitásainak megfelelően. Kiszámítja azt, hogy mennyi idő alatt végezhető el az adott **tisztítási** feladatsor.",
              "Ön megadja, hogy a hét mely napján vagy napjain kívánja igénybe venni **takarító** szolgáltatásunkat, ill. milyen típusú személy delegálását tartaná a legmegfelelőbbnek.",
              "Ezen információk alapján pontos árat határozunk meg, melyet a továbbiakban választásának megfelelően akár alkalmanként, akár havi elszámolásban, készpénzzel vagy átutalással rendezhet.",
              "Ezután kiválasztjuk alkalmazottaink közül az Önnek leginkább megfelelőt, akit az első **takarítási** alkalommal cégünk képviselője elvisz bemutatni Önnek, végigkíséri a házon és a nyomtatott feladatlistát szem előtt tartva, elmagyarázza a korábban átbeszélt részletes teendőket, kizárva ezzel bármilyen tévedés vagy félreeértés lehetőségét.",
              "A munka végeztével kontrolláljuk kollégánk feladatvégzését. Ha Ön valamely területen további finomítást kér, azt elvégezzük, és rögzítjük a feladatlistába.",
              "A következőkben munkatársunk már egyedül fog Önhöz a megbeszélt időben ellátogatni, de **takarító** munkáját továbbra is ellenőrizzük, valamint további visszajelzésekért folyamatos kapcsolatban maradunk Önnel.",
            ],
          },
          {
            t: "callout",
            text: "**Garantáljuk**, hogy **100%**-os munkát fogunk végezni és Ön tökéletesen elégedett lesz szolgáltatásunkkal.",
          },
          { t: "p", text: "Tekintse meg árainkat vagy kérjen egyedi árajánlatot!" },
          { t: "h2", text: "Függönytisztítás felsőfokon" },
          {
            t: "p",
            text: "A függönyök otthonunk díszét jelenthetik, ha szépek és ragyogóan tiszták. Ám a szobába belépve kellemetlen látványt nyújthatnak poros, szürke függönyeink. Tisztább környéken élőknek évente kétszer érdemes **függönytisztítást** végezni. Abban az esetben, ha Ön a belvárosban él, érdemes ezt egy évben kettőnél többször is megismételni, hiszen az autók kipufogója és a város pora miatt rengeteg szennyeződés rakódik függönyére.",
          },
          {
            t: "p",
            text: "Nem csupán esztétikailag kifogásolható a koszos függöny, a por egészségünkre sincs jó hatással. Allergia alakulhat ki, amelyet megelőzhetünk a takarítás mellett a **függönytisztítással** is.",
          },
          {
            t: "p",
            text: "**Függönytisztítás** során megszabadulhat a pecsétfoltoktól, elszíneződésektől, így drapériánk hosszabb életű lehet, emellett Ön is egy **tisztább környezetbe térhet haza** egy fárasztó munkanap után.",
          },
          {
            t: "p",
            text: "A **függönytisztítást** bízza ránk! Több éves tapasztalatunk során megismertük a függönyök különböző anyagainak tisztítási módját, kíméletesen bánunk ezekkel az érzékeny anyagokkal.\n**Bízza ránk függönyeit!**",
          },
          { t: "h2", text: "Amit a szőnyegtisztításról tudni érdemes" },
          {
            t: "p",
            text: "A **szőnyegtisztítás** minden takarítás elengedhetetlen eleme. Legyen szó hétvégi takarításról, vagy nagytakarításról, garantáltan sor kerül majd a szőnyegre is, természetesen más-más formában. Amíg előbbi esetben valószínűleg egy egyszerű porszívózással is beérjük, addig utóbbi esetben feltehetően valami sokkal hatásosabb módszert választunk.",
          },
          {
            t: "p",
            text: "Sokan nem is gondolnák, hogy a takarítás, a **szőnyegtisztítás** milyen bonyolult folyamat. Nehézsége abban rejlik, hogy a sokfajta tisztítószer, mely manapság már elérhető a piacon, nem alkalmazható minden szőnyegtípushoz. Amennyiben erről nem tudunk, és mégis megtesszük, úgy számos kellemetlenséggel kell számolnunk, adott esetben még tönkre is tehetjük vele a szőnyeget.",
          },
          {
            t: "p",
            text: "A **szőnyegtisztítás** legelterjedtebb módja az extrakciós vizes eljárás. Ennek során a tisztítógép vegyszeres vizet juttat a szőnyeg szálai közé. A megfelelő hatóidő letelte után a gép segítségével a víz felszívható, eltávolítható. Végül a száradási folyamat következik.",
          },
          {
            t: "callout",
            text: "Tiszta, friss és illatos szőnyegeket szeretne? Bátortalan azt illetően, hogy milyen tisztítószer passzol az Ön szőnyegéhez?\nAkkor keresse a Tisztítófutárt!",
          },
        ],
      },
      {
        slug: "mivel-takaritunk",
        nav: "Mivel takarítunk",
        title: "Mivel takarítunk?",
        description:
          "Professzionális takarító eszközök és szerek, BIO tisztítószerek, szárazgőzös tisztítás, olasz szőnyeg- és kárpittisztítók.",
        image: "/img/csik-3.webp",
        blocks: [
          {
            t: "lead",
            text: "Munkánk során a legkorszerűbb és leghatékonyabb, professzionális **takarító** eszközöket és szereket használjuk, mert pontosan tudjuk, csak így végezhetünk tökéletes munkát. A házában lévő valamennyi területre, az utolsó pici foltra is van megoldásunk. Győződjön meg róla!",
          },
          {
            t: "p",
            text: "Ha Ön a un. **BIOtisztítószerek** elkötelezett híve, mi ebben is támogatni fogjuk. Magyar, német és olasz gyártók legjobbjait visszük munkánkhoz. Ezen túl rendelkezünk olyan szárazgőzzel tisztító géppel, mellyel vegyszerek használata nélkül tudjuk fürdőjét, konyháját vagy fugáit újjá varázsolni.",
          },
          {
            t: "p",
            text: "Ha szeretné szőnyegeit, kárpitjait **kitisztíttatni**, és atkamentesíteni mi ebben is állunk rendelkezésére. Legújabb technológiát képviselő olasz szőnyeg-és kárpittisztítókat valamit nagyteljesítményű porszívókat használva öltöztetjük új ruhába nappaliját!",
          },
          {
            t: "p",
            text: "Ha szeretné házának homlokzatát vagy elérhetetlen helyen lévő üvegfelületeit is **megtisztíttatni**, mi állványzattal és nagynyomású mosónkkal készen állunk a feladatra.",
          },
          { t: "callout", text: "Tekintse meg referenciáinkat és elérhetőségeinket!" },
        ],
      },
      {
        slug: "bejaronoszolgalat",
        nav: "Bejárónőszolgálat",
        title: "Bejárónőszolgálat",
        description:
          "Bejárónőszolgálat 22 pontos ellenőrzőlista alapján. Ha eltérést tapasztal, 12 órán belül díjmentesen javítjuk. Óradíj: 3.300–3.800 Ft + áfa.",
        image: "/img/csik-3.webp",
        blocks: [
          { t: "lead", text: "**A mi bejárőnőinknél senki sem takarít alaposabban!**" },
          {
            t: "p",
            text: "Cégünk több éves szakmai tapasztalattal rendelkező, alaposan képzett alkalmazottai, olyan 22 pontból álló **ellenőrzőlista** alapján takarítják lakásodat, mely garantálja azt, hogy ne maradjon egyetlen olyan terület sem takarítatlanul, melyet bizony sokan átugranak. A lista természetesen az Ön egyéni igényeinek megfelelően bővíthető, ill. személyre szabható, melyet első látogatásunk alkalmával írásban fektetünk le.",
          },
          {
            t: "p",
            text: "Teljes biztonságban érezheti magát, hiszen a lista alapján folyamatosan ellenőrízzük alkalmazottaink munkáját. Ha eltérést tapasztal és azt a bejárónő távozása után 12 órán belül bejelenti, azonnal kiszállunk a helyszínre és **díjmentesen** javítjuk az esetleges hibát. Munkatársainkra a nap minden szakaszában számíthat - akkor megyünk, mikor Önnek a legmegfelelőbb.",
          },
          { t: "h2", text: "Koncentráljon az igazán fontos dolgokra, a takarítást bízza csak ránk!" },
          { t: "prices", rows: [["Óradíjunk", "3.300 Ft - 3.800 Ft+áfa / Óra"]] },
          { t: "callout", text: "Hívjon minket! Nem fog csalódni!", phone: HOME_PHONE },
        ],
      },
      {
        slug: "nagytakaritas",
        nav: "Nagytakarítás",
        title: "Nagytakarítás",
        description:
          "Nagytakarítás ablaktisztítással, bútorápolással, szőnyegek nedves takarításával, reluxák és fűtőtestek tisztításával.",
        image: "/img/csik-9.webp",
        blocks: [
          { t: "h2", text: "Nagytakarítás magában foglalja:" },
          {
            t: "list",
            items: [
              "ablakok és ablakpárkányok tisztítását",
              "mennyezeti világítótestek, magas szekrénytetők tisztítását",
              "aktív bútorápolást",
              "szőnyegek nedves takarítását",
              "nyílászárók teljes körű tisztítását",
              "reluxák, redőnyök és spaletták tisztítását",
              "nehezen elérhető fűtéscsövek és fűtőtestek tisztítását",
            ],
          },
        ],
      },
      {
        slug: "piperetakaritas",
        nav: "Piperetakarítás",
        title: "Piperetakarítás",
        description:
          "Piperetakarítás: portalanítás, elektromos berendezések tisztítása, padló, mellékhelyiségek fertőtlenítő tisztítása, szemétkihordás.",
        image: "/img/csik-10.webp",
        blocks: [
          { t: "h2", text: "Áraink magukban foglalják:" },
          {
            t: "list",
            items: [
              "asztalok, bútorok mosható felületeinek száraz portalanítását és vegyszeres letakarítását",
              "elektromos berendezések szakszerű letakarítását",
              "nyílászárók letörlése, ujjlenyomatok eltávolítás",
              "padlóburkolatok fölporszívózását, mosható padlóburkolatok vegyszeres fölmosását",
              "mellékhelyiségek teljes körű fertőtlenítő tisztítását, csapok, csempék tisztítását",
              "tükrök megtisztítását",
              "szemetesek kiürítését és a szemét gyűjtőtárolóba való kihordását",
              "növényzet a megbízó utasításai alapján történő locsolását",
            ],
          },
        ],
      },
      {
        slug: "takaritas",
        nav: "Takarítás",
        title: "Takarítás",
        description:
          "Megbízható, leinformált takarítószemélyzet, ellenőrzött, tanúsítvánnyal rendelkező, környezetkímélő termékek.",
        image: "/img/csik-8.webp",
        blocks: [
          {
            t: "lead",
            text: "Cégünk irányelve úgy tartani rendben és tisztán családi és irodai környezeteket, hogy közben ne zavarjuk a családi légkört, illetve a vállalatot termelőmunkájában. Mi csak megbízható, leinformált, a munkáját szakszerűen, rendesen végző takarítószemélyzettel dolgozunk, és az embereink munkáját rendszeresen ellenőrizzük. Nagyon komolyan vesszük ügyfeleink igényeit, mert csak az garantálja a hosszú távú munkakapcsolatot. Az első takarítás alkalmával pontról pontra meghatározzuk a takarítás menetét, melyet a későbbiekben be is tartunk.",
          },
          {
            t: "p",
            text: "**Munkavégzés:** Munkánk során az Európai Unió szabályaihoz igazodunk. Csak ellenőrzött, tanúsítvánnyal rendelkező, lehetőleg Magyarországon gyártott terméket használunk. Elsődleges szempontunk a tisztaság elérése mellett az egészségre nem káros, környezetkímélő termékek preferenciája.",
          },
          {
            t: "p",
            text: "**A munka minősége:** Dolgozóinkat úgy válogattuk össze, hogy a legjobb munkaerőkkel dolgozzunk. Folyamatosan képezzük őket, hogy megismerkedjenek a legújabb technológiákkal, és amit egyszer tudtak és jól végeztek, az se váljon olyan szinten rutinná, hogy felületességhez vezessen. Munkatársaink szeretik, amit csinálnak, ebből élnek. Büszkék vagyunk a dolgozóinkra.",
          },
          {
            t: "callout",
            text: "Hívjon, hogy minél hamarabb meggyőződhessen munkák minőségéről!",
            phone: HOME_PHONE,
          },
        ],
      },
      {
        slug: "arak",
        nav: "Áraink",
        title: "Lakástakarítás árak",
        description:
          "Nagytakarítás 40.000 Ft-tól, bejárónőszolgálat 3.300 Ft/óra + áfa-tól. Árkalkulátor lakásméret szerint.",
        image: "/img/csik-1.webp",
        blocks: [
          { t: "h2", text: "Nagytakarítás" },
          {
            t: "prices",
            title: "Cégünk eszközeivel, professzionális termékekkel",
            rows: [
              ["Óradíjaink", "4.500 Ft/óra+áfa"],
              ["60m2 alatti lakás", "40.000 Ft"],
              ["61-100m2 lakás", "63.000 Ft"],
              ["101-140 m2 lakás", "75.000 Ft"],
              ["140-200 m2 lakás", "85.000 Ft"],
            ],
            note: "*Áraink az áfát nem tartalmazzák",
          },
          { t: "h2", text: "Árkalkulátor" },
          {
            t: "p",
            text: "Konkrét vállalási árat az Ön által takaríttatni kívánt területre vonatkozóan csak a pontos paraméterek ismeretében fogunk tudni adni. Mindazonáltal nyilván szívesen veszi, ha álalánosságban ugyan, de kap egy képet arról, hogy egy bizonyos nagyságú lakástakarítására körülbelül mennyi időt szoktunk szánni és ez milyen költséget okoz heti, havi vagy alkalmi szinten.",
          },
          {
            t: "prices",
            head: ["", "Bejárónőszolgálat (Megbízó eszközeivel)", "Cégünk eszközeivel, szereivel"],
            rows: [
              ["Óradíjaink", "3.300 Ft/ óra+áfa", "3.800 Ft/óra+áfa"],
              ["60 m2 alatti lakás heti takarítása", "13.000", "15.000"],
              ["61 m2 – 100 m2-es lakás heti takarítása", "16.500", "19.000"],
              ["101 - 140 m2-es lakás heti takarítása", "21.450", "24.600"],
              ["140-200 m2-es lakás teljes nagytakarítása", "23.100", "26.600"],
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    key: "office",
    slug: "irodatakaritas",
    brand: "CleanOffice",
    brandWord: "Office",
    name: "Irodatakarítás",
    h1: "Irodatakarítás és szállodai takarítás",
    description:
      "Irodatakarítás és szállodai takarítás láthatatlanul, a munkavégzés zavarása nélkül. Két napon belül árajánlat, napi–heti–havi feladatlista, csoportvezetői ellenőrzés.",
    short: "Kifogástalan tisztaságot varázsolunk az épületbe minden követelménynek eleget téve...",
    color: "#8C6A3C",
    colorSoft: "#F2ECE2",
    phone: "+36 20 433 2780",
    heroImages: [
      { src: "/img/office-lobby.webp", alt: "Takarító felmos egy világos, panorámaablakos irodai előtérben" },
      { src: "/img/office-asztal.webp", alt: "Íróasztal és monitor letörlése irodában" },
      { src: "/img/office-targyalo.webp", alt: "Tárgyalóasztal tisztítása mikrofonok között" },
      { src: "/img/office-felmosas.webp", alt: "Felmosás irodában, figyelmeztető táblával" },
    ],
    blocks: [
      { t: "h2", text: "Miért válasszon minket?" },
      {
        t: "lead",
        text: "Tapasztalatból tudjuk, hogy egy munkahelyen minden megbízó olyan takarítót szeretne, aki ugyan teljes precizitással és gondossággal végzi el munkáját, kifogástalan tisztaságot létrehozva, ugyanakkor láthatatlan, jelenlétével nem zavarja a munkavézést!",
      },
      {
        t: "p",
        text: "Ez első olvasatban kissé nehéznek tűnik, mi azonban tökélyre fejlesztettük ezt a képességünket! Igyekszünk mindig kéznél lenni, ha szükség van ránk, ugyanakkor nem szem előtt lenni, ha a helyzet úgy kívánja.",
      },
      {
        t: "p",
        text: "Munkatársainkat nagyon-nagy gondossággal válogatjuk ki, hiszen tudjuk, hogy a jó technológia és a kiváló tisztítószerek messze nem elegendőek a jó munkavégézéshez. Maximálisan megbízható, a munkáját szerető, a tisztaságot lételemnek tekintő, kedves, jó kedélyű kollégák azok, akik ügyfeleink felé napról napra képviselik vállalatunkat és filozófiánkat.",
      },
      { t: "callout", text: "Igazi erősségünk munkatársainkban rejlik!" },
    ],
    subpages: [
      {
        slug: "hogyan-dolgozunk",
        nav: "Hogyan dolgozunk",
        title: "Hogyan dolgozunk?",
        description:
          "Személyes felmérés, két napon belül árajánlat, szerződés, csoportvezetői ellenőrzés. Szállodai takarítás és higiénia profiktól.",
        image: "/img/csik-6.webp",
        blocks: [
          {
            t: "steps",
            items: [
              "Személyes felmérést készítünk a **takarítandó** területről, és a megbízó igényeiről, a munkavégzés sajátosságairól. Egyeztetjük hogy mely napszakban (naponta akár többször is) jelenjünk meg a feladatok elvégzésére.",
              "Két napon belül árajánlatot adunk át megbízónknak, melyben az árak mellett pontos napi, heti, havi feladatlistát állítunk össze és javaslatokat is megfogalmazunk esetleges takarékossági lehetőségek kiaknázására a munkahelyi higiénia területén. Szolgáltatásaink között megtalálható a **ruhatisztítás, szőnyeg takarítás** és **függönytisztítás**.",
              "Ajánlatunk elfogadása után szerződésben rögzítjük kötelezettségeinket és lehetőséget biztosítunk megbízónknak, hogy véleményezze az adott területre kihelyezendő alkalmazottunkat. Csak megfelelő szimpátia esetén helyezzünk el munkatársunkat egy új területen.",
              "Kihelyezett alaklmazottunk (alaklamzottaink) **takarítási** munkáját egy csoportvezető ellenőrzi. Ezen kívül havonta kikérjük megbízónk véleményét is munkavégzésünkkel kapcsolatban.",
              "Olyan interaktív kapcsolatot építünk ki megbízóinkkal, melynek köszönhtően nem maradnak feltáratlan problémák, könnyed oldott kommunikációval biztosítjuk a zökkenőmentes kapcsolatot és a teljes elégedettséget.",
            ],
          },
          {
            t: "callout",
            text: "**Garantáljuk**, hogy **100%**-os **takarítási** munkát fogunk végezni és Ön tökéletesen elégedett lesz szolgáltatásunkkal.",
          },
          { t: "p", text: "Kérjen online árajánlatot és tekintse meg referenciáinkat!" },
          { t: "h2", text: "Szállodai takarítás és higiénia" },
          {
            t: "p",
            text: "Az olyan forgalmas és nagyobb tömegeket ellátó épületekben, mint a **szállodák**, szigorú szabályok és előírások határozzák meg a **tisztasággal** és **higiéniával** kapcsolatos elvárásokat, hiszen a forgalomnak köszönhetően a fertőzések és egészségügyi kockázatok kialakulásának esélye is igen magas.",
          },
          {
            t: "p",
            text: "Egy **szállodán** belül számos olyan közös használatú helyiség és tárgy van, amelyek kiemelten veszélyforrást jelenthetnek, ha nincsenek tisztán tartva (p.: fogadók, pihenő helyiségek, recepció, liftek, étkező és szobák). A sűrű használatnak köszönhetően nagyobb eséllyel telepednek meg baktériumok és korokozók a legtöbb felületen, ezért kiemelten indokolt a rendszeres és alapos **takarítás** a legmegfelelőbb és kifogástalan minőségi takarítószerek használatával.",
          },
          {
            t: "p",
            text: "Ha Ön is szeretné **szállodája takarítását** profikra bízni, válassza cégünket! Sok éves tapasztalatunknak köszönhetően kifogástalan tisztaságot varázsolunk az épületbe minden követelménynek eleget téve, ezzel is biztosítva vendégei egészségügyi biztonságát.",
          },
          {
            t: "callout",
            text: "További információkért és egyéni árajánlatért forduljon hozzánk bizalommal, készséggel állunk rendelkezésére!",
          },
        ],
      },
      {
        slug: "mivel-takaritunk",
        nav: "Mivel takarítunk",
        title: "Mivel takarítunk?",
        description:
          "Professzionális eszközök és szerek irodákhoz: BIO tisztítószerek, szárazgőz, irodai szőnyeg- és kárpittisztítás, atkamentesítés, homlokzat- és üvegtisztítás.",
        image: "/img/office-ipari.webp",
        blocks: [
          {
            t: "lead",
            text: "Munkánk során a legkorszerűbb és leghatékonyabb, **professzionális eszközöket és szereket** használjuk, mert pontosan tudjuk csak így végezhetünk tökéletes munkát. Az épületben lévő valamennyi területre, az utolsó pici foltra is van megoldásunk.",
          },
          {
            t: "p",
            text: "Ha Ön a un. **BIOtisztítószerek** elkötelezett híve, mi ebben is támogatni fogjuk. Magyar, német és olasz gyártók legjobbjait visszük munkánkhoz. Ezen túl rendelkezünk olyan szárazgőzzel **tisztító** géppel, mellyel vegyszerek használata nélkül tudjuk fürdőjét, konyháját vagy fugáit újjá varázsolni.",
          },
          {
            t: "p",
            text: "Ha szeretné **irodai szőnyegeket**, kárpitokat **kitisztítttatni**, és **atkamentesíteni** mi ebben is állunk rendelkezésére. Legújabb technológiát képviselő olasz **szőnyeg-és kárpittisztítókat** valamit **nagyteljesítményű porszívókat** használva garantáljuk az elhasznált felületek újjászületését!",
          },
          {
            t: "p",
            text: "Ha szeretné az iroda homlokzatát vagy elérhetetlen helyen lévő üvegfelületeket is megtisztíttatni, mi **állványzattal** és **nagynyomású mosónkkal** készen állunk a feladatra.",
          },
          { t: "image", src: "/img/galeria-gepek.webp", alt: "Ipari porszívók munka közben – referencia munkáink" },
          { t: "callout", text: "Tekintse meg referenciáinkat és elérhetőségeinket!" },
        ],
      },
      {
        slug: "arak",
        nav: "Áraink",
        title: "Irodatakarítás árak",
        description:
          "Személyre szabott irodatakarítási árajánlat a helyiségek, a dolgozók száma és a takarítási időpontok alapján, megtakarítási javaslatokkal.",
        image: "/img/csik-6.webp",
        blocks: [
          {
            t: "lead",
            text: "Személyes vagy telefonos egyeztetés után személyre szabott árajánlatot készítünk cégének, figyelembe véve a takarítandó helységek használati módját, a dolgozók számát, a preferált **takarítási** időpontokat.",
          },
          {
            t: "p",
            text: "Konkrét napi, heti, havi feladatok bemutatásával átláthatóvá és könnyen számonkérhetővé tesszük a **takarítók** munkáját.",
          },
          {
            t: "p",
            text: "Árajánlatunkban mindig megfogalmazzuk a cég specialitásainak megfelelő megtakarítási javaslatainkat is!",
          },
          {
            t: "p",
            text: "Ajánlatunk kitér a **higiénés adagolók**, töltő- és illatosítóanyagok beszerzésére, folyamatos nyomon követésére, töltésére és optimalizálására is, hiszen a takarítás mellett ezek a tételek is jelentékeny részt képviselnek a legtöbb cég tisztasággal kapcsolatos kiadásai között.",
          },
          { t: "callout", text: "Kérjen személyre szabott árajánlatot!", phone: "+36 20 433 2780" },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    key: "yacht",
    slug: "hajotakaritas",
    brand: "CleanYacht",
    brandWord: "Yacht",
    name: "Hajótakarítás",
    h1: "Yacht- és hajótakarítás a kikötőben",
    description:
      "Yacht takarítás eseti megbízással vagy havi, szezonális törődéssel. Biológiailag 100%-ban lebomló, tavakat nem károsító szerek. Külső mosás 1.900 Ft-tól.",
    short: "Nincs ideje és energiája hajója tisztítására?\nKeressen minket, mi megoldjuk!",
    color: "#2F7FC1",
    colorSoft: "#E3EFF8",
    phone: "06 (20) 4040-004",
    heroImages: [
      { src: "/img/yacht-kikoto.webp", alt: "Fehér motoros yacht a kikötőben" },
      { src: "/img/yacht-motoros.webp", alt: "Motorcsónak a nyílt vízen, felülnézetből" },
      { src: "/img/yacht-fedelzet.webp", alt: "Hajó fedélzetének kézi tisztítása" },
    ],
    blocks: [
      { t: "h2", text: "Yacht takarítás" },
      {
        t: "lead",
        text: "Nincs ideje és energiája hajója **tisztítására**? Megbízható **tisztítást** szeretne? Keressen minket, mi megoldjuk.",
      },
      {
        t: "p",
        text: "Egy hajó **tisztítása** nem csak azért fontos, hogy szép legyen, de a különböző részek élettartamát is növelhetjük vele. Egy gondosan ápolt hajón öröm végignézni és biztonságérzetet ad. A vitorlás belső terét nem könnyű feladat tisztán tartani, hiszen a legoptimálisabb helykihasználás miatt tele van elrejtett kis zugokkal, sarkokkal, ahol összegyűlnek a szennyeződések és a pókoknak is kiváló életteret nyújtanak. Emellett főleg üveg, fém, fa és bőr felület jellemzi a vízi járműveket, amelyek gondos tisztántartása megfelelő eszközöket igényel.",
      },
      {
        t: "p",
        text: "Vendégeket vár yachtjára? Hívjon minket és nem kell a szennyeződések miatt aggódnia. Olyan hajóra léphetnek majd vendégei, amelynek felületei fénylenek és makulátlanok.",
      },
      { t: "h3", text: "Munkánk során:" },
      {
        t: "list",
        items: [
          "olyan tisztítószerekkel és eszközökkel dolgozunk, melyek nem csak alaposan tisztítanak, de ápolják is a felületet",
          "szakszerű takarítást végzünk, minden apró részletet figyelembe veszünk",
          "fontosnak tartjuk, hogy ügyfeleink elégedettek legyenek",
          "a megbeszélt időpontban teljesítjük kérését",
          "megbízható csapattal dolgozunk",
          "nagy tapasztalatot szereztünk ezen a téren",
        ],
      },
      {
        t: "callout",
        text: "Segítségünkkel egy olyan yacht tulajdonosa lehet, mely rendszeresen karban van tartva. Keressen minket bizalommal, hogy egy rendezett, tiszta hajóval szállhasson vízre!",
      },
    ],
    subpages: [
      {
        slug: "hogyan-dolgozunk",
        nav: "Hogyan dolgozunk",
        title: "Hogyan dolgozunk?",
        description:
          "Eseti megbízás legkésőbb 48 órával érkezés előtt, vagy havi, szezonális törődés csomag 10% kedvezménnyel.",
        image: "/img/csik-1.webp",
        blocks: [
          { t: "h2", text: "Eseti megbízások" },
          {
            t: "p",
            text: "Ügyfeleinknek lehetősége van legkésöbb 48 órával a kiköbe érkezés előtt felhívni diszpécserünket vagy online jelezni érkezési idejét, a hajó kikötőjének nevét, a hajó típusát, lajstromszámát, a kikötői hely számát, ill., hogy milyen típusú takarításra tart igényt. Személyzetünk ezen információk alapján felkeresi a hajót és elvégzi a tisztítást. A Kikötőmesternek jelentik, ha a hajó elkészült. Ekkor felhívjuk Önt, ill. kiállítjuk a tisztításról szóló számlánkat, melyet Ön átutalással egyenlít ki.",
          },
          {
            t: "lead",
            text: "És mikor megérkezik a kikötőbe, azonnal vitorlát is bonthat és élvezheti a hűs szél és a selymes víz nyújtotta pihentető élményt.",
          },
          { t: "h2", text: "Havi vagy szezonális törődés" },
          {
            t: "p",
            text: "Cégünk felkészült arra, hogy a teljes szezonban vagy bizonyos hónapokban, melyet Ön megjelöl, folyamatosan karban tartsa hajóját. Törődés csomagjainkban átlagosan heti 1 alkalommal biztosítjuk a hajó tisztítását. (külső, belső vagy mindkettő). Ha valamely törődés csomagunk mellett dönt, akkor árainkból 10% kevezményt kap, vagy választhat egyet Törődés ajándékaink közül is!",
          },
          {
            t: "list",
            items: [
              "Fémtisztítás ( rozsdamentes fedélzeti eszközök, tartozékok tisztítása, fényezése – 1.70m magasságig)",
              "Bőrtisztítás ( bőr kárpit tisztítása )",
            ],
          },
          { t: "callout", text: "Kérjen online árajánlatot!" },
        ],
      },
      {
        slug: "mivel-takaritunk",
        nav: "Mivel takarítunk",
        title: "Mivel takarítunk?",
        description:
          "Biológiailag 100%-ban lebomló, a tavakat nem károsító takarítószerek (Farekla, Madel, Ecover), szárazgőzös és kárpittisztító gépek.",
        image: "/img/csik-9.webp",
        blocks: [
          {
            t: "lead",
            text: "Munkánk során kizárólag biológialag **100%-ban lebomló**, a tavakat nem károsító takarítószereket használunk, neves olasz, ausztál, angol gyártók legjobbjait. (Farekla, Madel, Ecover..stb.) Cégünk nagy hangsúlyt fektet a környezetvédelemre.",
          },
          {
            t: "p",
            text: "A takarításokhoz magas nyomású mosó mellett atkamentesítő porszívót, professzionális kárpittisztítót és szárazgőzzel tisztító gépeket használunk.",
          },
        ],
      },
      {
        slug: "arak",
        nav: "Áraink",
        title: "Hajótakarítás árak",
        description:
          "Yacht takarítás árak: külső mosás 1.900 Ft-tól, belső porszívózás 1.300 Ft-tól, belső takarítás 2.900 Ft-tól. Speciális műveletekre egyedi ajánlat.",
        image: "/img/csik-4.webp",
        blocks: [
          {
            t: "prices",
            head: ["", "30 lábas méretig", "30 láb felett"],
            rows: [
              ["**Külső mosás** (deck, cockpit)", "1.900 Ft", "2.900 Ft"],
              ["**Belső porszívózás**", "1.300 Ft", "2.300 Ft"],
              ["**Belső takarítás** (konyha, fürdő, szalon, kabinok)", "2.900 Ft", "4.000 Ft"],
            ],
          },
          {
            t: "p",
            text: "Az általános takarítási munkák mellett speciális műveletek elvégzésére egyedi ajánlatot adunk.",
          },
          {
            t: "list",
            items: [
              "Kárpittisztítás – bőr és szövet kárpit tisztítása",
              "Fémtisztítás - rozsdamentes és alumínium fedélzeti eszközök, tartozékok tisztítása, fényezése – 1.70m magasságig és felette",
              "Fenderek tisztítása (valamennyi szennyeződés teljes tisztítása)",
              "Dinghy tisztítás",
              "Polírozás",
              "Stb.",
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    key: "dress",
    slug: "ruhatisztitas",
    brand: "CleanDress",
    brandWord: "Dress",
    name: "Ruhatisztítás",
    h1: "Ruhatisztítás, vegytisztítás, ruhajavítás és vasalás",
    description:
      "Textiltisztítás 2008 óta, szalonjainkban Gödöllőn, Veresegyházon és Budapesten, házhozszállítással. Ruhatisztítás, ruhajavítás, vasalás, bértextília.",
    short: "Vasalás, ruhatisztítás, ruhajavítás. Minden egy helyen szalonjainkban!",
    color: "#B4508F",
    colorSoft: "#F6E7F0",
    phone: "06-70-70-83-335",
    heroImages: [
      { src: "/img/galeria-szalon.webp", alt: "A Clean Dress tisztítószalon bejárata orchideákkal" },
      { src: "/img/dress-kabatok.webp", alt: "Tisztított zakók és kabátok vállfán" },
      { src: "/img/dress-ilsa.webp", alt: "Ilsa Piuma High Tech vegytisztító gép" },
      { src: "/img/dress-mosoda.webp", alt: "Automata mosoda a szalonban" },
    ],
    blocks: [
      { t: "h2", text: "Miért válasszon minket?" },
      {
        t: "lead",
        text: "Cégünk 2008 óta foglalkozik textiltisztítással, amit - a modern kor igényeinek megfelelően - a kezdetektől fogva rugalmas házhozszállítással egészítettünk ki.",
      },
      { t: "p", text: "Ügyfeleink magánszemélyek mellett, szállodák, éttermek, minisztériumok és irodaházak." },
      {
        t: "p",
        text: "Szalonjainkban a legnagyobb odafigyeléssel és a legmodernebb technika bevetésével zajlik ügyfeleink különböző textíliáinak tisztítása. A tisztítás mellett a háztartásban felmerülő valamennyi egyéb munka- és eszközigényes feladat elvégzését fel tudjuk vállani.",
      },
      {
        t: "p",
        text: "Szalonjainkbanban és online vagy telefonos megrendelés alapján megoldjuk **ruhatárának** és irodai, valamint lakás textíliáinak **tisztítása** mellett, azok **javítását is.**",
      },
      {
        t: "p",
        text: "Munkaruhák kiválasztásában, beszerzésében, tisztításában és karbantartásában szerzett tapasztalatainkat az ún. **bértextília** szolgáltatás formájában bocsátjuk partnereink rendelkezésére. Alkalmazottai mindig tiszta és jól szabott ruhát viselnek majd a munkában!",
      },
      {
        t: "p",
        text: "Munkatársaink magasan képzettek, kedvesen, szeretettel és odafigyeléssel végzik munkájukat és minden esetben garanciát vállalnak, ill. vállalunk munkáinkért.",
      },
      {
        t: "callout",
        text: "Jöjjön be hozzánk, hívja futárunkat vagy kattintson a rendelésre, hogy a tisztaságra többé nem legyen gondja!",
        phone: "06-70-70-83-335",
      },
    ],
    subpages: [
      {
        slug: "mit-tisztitunk",
        nav: "Mit tisztítunk",
        title: "Ruhatisztítás – mit tisztítunk",
        description:
          "Ruhaneműk, ágyneműk, éttermi textília, szőnyegek, függönyök, sportruházat, bőr és irha kabátok tisztítása.",
        image: "/img/csik-8.webp",
        blocks: [
          {
            t: "list",
            items: [
              "**Ruhaneműket** (zakót, blézert, nadrágot, szoknyát, alkalmi ruhát, kabátot, síruhát, bőr és irha kabátokat, mellényeket, plüss állatokat)",
              "**Ágyneműket**",
              "**Éttermi texíliát**",
              "**Szőnyegeket**",
              "**Függönyöket**",
              "**Szalagüggönyöket**",
              "**Sportruházatot**",
            ],
          },
        ],
      },
      {
        slug: "ruhatisztitasi-arak",
        nav: "Ruhatisztítási árak",
        title: "Ruhatisztítási árak",
        description:
          "Ruhatisztítási árlista: zakó 3.200 Ft, ing 1.250 Ft, öltöny 6.000 Ft, tollpaplan, függöny, szőnyeg. Vállalási idő 3 munkanap.",
        image: "/img/dress-kabatok.webp",
        blocks: [
          {
            t: "priceGroups",
            groups: [
              {
                title: "Felső ruházat (Ft/db)",
                rows: [
                  ["Zakó/Blézer", "3.200 Ft"],
                  ["Nadrág", "2.800 Ft"],
                  ["Öltöny", "6.000Ft"],
                  ["Szoknya", "2.800 Ft"],
                  ["Ing/Blúz", "1.250 Ft"],
                  ["Mellény, Bolero", "1.450 Ft"],
                  ["Nyakkendő", "1.300 Ft"],
                  ["Pulóver, kardigán", "1.800 Ft"],
                  ["Zakó vasalás", "2.500 Ft"],
                  ["Nôi szabadidő ruha", "2.640 Ft"],
                  ["Műszörme kabát", "6.500 Ft"],
                ],
              },
              {
                title: "Alkalmi ruhák (Ft/db)",
                rows: [
                  ["Női alkalmi ruha min.", "3.500 Ft"],
                  ["Női alkalmi ruha max.", "8.000 Ft"],
                  ["Frakk", "6.000 Ft"],
                  ["Szmoking", "5.000 Ft"],
                  ["Menyasszonyi-Báli ruha", "12.000 Ft"],
                ],
              },
              {
                title: "Sportruházat (Ft/db)",
                rows: [
                  ["Síkabát", "5.200 Ft"],
                  ["Sínadrág", "3.500 Ft"],
                  ["Síoverál", "4.000 Ft"],
                  ["Jogging alsó/felsô", "1.000 Ft"],
                ],
              },
              {
                title: "Kabátok (Ft/db)",
                rows: [
                  ["Szövetkabát", "4.200 Ft"],
                  ["Ballon", "3.500 Ft"],
                  ["Tollkabát", "5.500 Ft"],
                  ["Ballon bélelt", "4.000Ft"],
                  ["Tollmellény", "4.500 Ft"],
                ],
              },
              {
                title: "Bőr- és szőrme (Ft/db)",
                rows: [
                  ["Bőrkabát", "15.000 Ft"],
                  ["Bőrnadrág/szoknya", "6.000 Ft"],
                  ["Szőrmebunda", "18.000Ft"],
                  ["Műszőrmebunda", "6.500 Ft"],
                ],
              },
              {
                title: "Plédek, takarók (Ft/db)",
                rows: [
                  ["Szimpla pléd", "2.500 Ft"],
                  ["Dupla pléd", "3.800 Ft"],
                  ["Ágytakaró, Kanapéhuzat, Matrachuzat (nem bélelt)", "6.000 Ft"],
                ],
              },
              {
                title: "Ágyneműk, asztalneműk (Ft/kg)",
                rows: [
                  ["Derékalj dupla, Gyapjútakaró dupla", "6.000 Ft"],
                  ["Derékalj, Gyapjútakaró Szimpla", "4.000Ft"],
                  ["Toll Paplan", "6.000 Ft"],
                  ["Toll Kispárna", "2.500 Ft"],
                  ["Toll Nagypárna", "4.500 Ft"],
                ],
              },
              { title: "Függönyök (Ft/kg)", rows: [["Függöny, dekor", "2.500 Ft"]] },
              {
                title: "Szönyegek (Ft/m2)",
                rows: [
                  ["Gépi csomózású", "2.800 Ft"],
                  ["Kézi csomózású mély Perzsa szőnyeg (Ft/kg)", "2.800 Ft"],
                ],
              },
              {
                title: "Vasalás (Ft/kg)",
                rows: [
                  ["Csak vasalás (szalonjainkban, házhozszállítás nélkül)", "2.200Ft"],
                  ["Csak vasalás (házhozszállítással)", "2.200 Ft"],
                  ["Mosás és vasalás kilós", "2.400Ft"],
                ],
              },
            ],
          },
          {
            t: "prices",
            rows: [
              ["Vállalási idő", "3 munkanap"],
              ["Szőnyegek esetében", "5 munkanap"],
            ],
          },
          { t: "h3", text: "Árak az Áfá-t tartalmazzák!" },
          {
            t: "p",
            text: "Az árváltoztatás jogát fenntartjuk!\n**Ruhák tisztítása a rajtuk lévő textilkresz alapján történik. Amennyiben ez hiányzik a ruháról, úgy tisztítását csak garancia nélkül tudjuk végezni!**",
          },
        ],
      },
      {
        slug: "ruhajavitas",
        nav: "Ruhajavítás",
        title: "Ruhajavítás",
        description:
          "Ruhajavítás és átalakítás: nadrág felhajtás 2.500 Ft, szűkítés, zipzárcsere, béléscsere, függönyszegés. Vállalási idő 3 munkanap.",
        image: "/img/csik-10.webp",
        blocks: [
          {
            t: "lead",
            text: "Szalonjainkban vagy futárunknál is leadhatja átalakítandőó vagy javítandó textítiáit.",
          },
          {
            t: "priceGroups",
            groups: [
              {
                title: "Nadrág (Ft/db)",
                rows: [
                  ["Felhajtás (sima)", "2.500 Ft"],
                  ["Felhajtás (koptatós)", "2.800 Ft"],
                  ["Szűkítés", "3.500 Ft"],
                  ["Szűkítés derékrészen", "3.000 Ft"],
                  ["Bővítés (anyag nélkül, anyagtól, fazontól függően)", "2.800-4.000 Ft"],
                  ["Zipzárcsere nadrág (zipzár nélkül)", "2.500 Ft"],
                  ["Zipzárcsere kabát (zipzár nélkül)", "3.500 Ft"],
                  ["Zsebtokcsere (anyaggal)", "2.500 Ft"],
                  ["Stoppolás/foltozás", "800 Ft"],
                  ["Foltozás (egész ülep cseréje)", "3.000 Ft"],
                ],
              },
              {
                title: "Szoknya (Ft/db)",
                rows: [
                  ["Szűkítés", "3.500 Ft"],
                  ["Szűkítés derékrészen", "3.500 Ft"],
                  ["Bővítés (anyag nélkül, anyagtól, fazontól függően)", "5.000-12000 Ft"],
                  ["Rövidítés", "1.500-2.500 Ft"],
                  ["Béléscsere (anyag nélkül)", "3.000-6.000 Ft"],
                  ["Sliccszakadás", "1.800 Ft"],
                  ["Zipzárcsere (zipzár nélkül)", "2.500 Ft"],
                ],
              },
              {
                title: "Ruha, blúz (Ft/db)",
                rows: [
                  ["Szűkítés", "2.500 Ft"],
                  ["Bővítés (anyag nélkül, anyagtól, fazontól függően)", "3.000-5.000 Ft"],
                  ["Rövidítés", "2.000 Ft"],
                  ["Zipzárcsere (zipzár nélkül)", "2.500 Ft"],
                ],
              },
              {
                title: "Függöny, terítő (Ft/db)",
                rows: [["Szegés, terítő, ágynemű (fm)", "1.200 Ft"]],
              },
            ],
          },
          { t: "prices", rows: [["Vállalási idő", "3 munkanap"]] },
          { t: "p", text: "Árak az Áfá-t tartalmazzák!\nAz árváltoztatás jogát fenntartjuk!" },
        ],
      },
      {
        slug: "vasalas",
        nav: "Vasalás háztól házig",
        title: "Vasalás háztól házig",
        description:
          "Vasalás házhozszállítással: futárunk elviszi, akár 24 órás átfutással visszahozza. Bármely munkanapon 7.00-től 21.00-ig.",
        image: "/img/csik-2.webp",
        blocks: [
          { t: "h2", text: "Hogy is megy ez? Egyszerűen..." },
          {
            t: "steps",
            items: [
              "Hívja a 06 (20) 404 - 0004 vagy 06 (20) 433 2780 -as telefonszámot vagy foglaljon online időpontot!",
              "Adja meg a címet és az időpontot, ahonnan és amikor szeretné, hogy vasalni való ruháit elszállítsuk.",
              "Az egyeztetett időpontban udvarias futárunk felkeresi Önt a megadott helyen. Pontos mérlegünkön egyszerűen leméri és átveszi a ruhákat, melyről átvételi elismervényt ad. A vasalnivalót higiénikus dobozban elszállítja a magas színvonalon dolgozó vasalónőinkhez, akik ruháit a legnagyobb körültekintéssel kezelik, és azt a vasalási módot választják, ami ruhái tekintetében a legalkalmasabb. A munkavégzés tiszta, száraz, füstmentes környezetben történik. Tetszés szerint kiválaszthatja, hogy ruháit hogyan hajtogassuk vagy éppen vállfázzuk.",
              "A ropogósra vasalt friss ruhát a kért időre részedre átadjuk dobozokban illetve védőfóliával ellátott vállfákon.",
              "Visszaszállítás előtt, minden ruhadarabot ellenőrzünk, hogy a legjobb minőséget kapja. Ha mégis van minőségi kifogása, akkor kollégánknál jelezheti azt, és a következő vasalásnál a minőségileg kifogásolt ruhamennyiséget ingyen vasaljuk.",
            ],
          },
          { t: "h3", text: "Villám gyorsan" },
          {
            t: "p",
            text: "Futárunk az Ön kérésére azonnal átveszi a vasalni valót és akár 24 órás átfutási idővel elkészülünk ruhái vasalásával.",
          },
          { t: "h3", text: "Akkor és ott, ahol és amikor akarja" },
          {
            t: "p",
            text: "Ön határozza meg, hogy alkalmanként vagy rendszeresen kívánja-e igénybe venni a szolgáltatást. Önhöz igazítjuk az átvétel és átadás idejét, valamint Ön dönti el, hogy mikor, mennyire sürgősen van szüksége a vasalt ruhákra. A ruháért oda megyünk el, ahol annak átadása Önnek a legkényelmesebb - bármely munkanapon 7.00-től 21.00-ig.",
          },
          { t: "h3", text: "Olcsón" },
          {
            t: "p",
            text: "Figyelembe véve azt, hogy rendszerünk garantálja a teljes rugalmasságot igényei kielégítésében, mégis nagyon-nagyon kedvező díjszabással állunk rendelkezésédre. A törzsvásárlói 1.300 Ft-os kilós ár kevesebb, mint egy jó mozijegy ára – ez nem pénz a szabadidőért!",
          },
        ],
      },
      {
        slug: "vasalasi-szolgalat-ara",
        nav: "Vasalási árak",
        title: "Vasalási szolgálat ára",
        description:
          "Vasalás 2.200 Ft/kg, mosás és vasalás 2.400 Ft/kg, 1 napos átfutással. Hűségkedvezmény: 5%, 8%, törzsvásárlóknak 10%.",
        image: "/img/csik-9.webp",
        blocks: ironingPrices,
      },
      {
        slug: "hazhozszallitas",
        nav: "Házhozszállítás",
        title: "Házhozszállítás",
        description:
          "Hívja futárunkat otthonába vagy az irodába! A házhozszállítás 10.000 Ft-os minimum megrendelés esetén ingyenes.",
        image: "/img/csik-4.webp",
        blocks: [
          {
            t: "lead",
            text: "Gyakran elfelejt beugrani a tisztítóba, vagy nehéz a parkolás, esetleg csak másra szeretné szánni az idejét?",
          },
          { t: "p", text: "A házhozszállítás megkönnyíti életét!" },
          { t: "p", text: "Hívja futárunkat otthonába vagy az irodába! Egyeztessen telefonon vagy online!" },
          {
            t: "callout",
            text: "A házhozszállítás díja 10.000 Ft-os minimum megrendelés esetén **ingyenes**!",
            phone: "06-70-70-83-335",
          },
          { t: "image", src: "/img/vasalok-auto.webp", alt: "A VasalOK futárautója" },
        ],
      },
      {
        slug: "akcios-ajanlataink",
        nav: "Akciók",
        title: "Aktuális akciós ajánlataink",
        description: "Ágynemű-, ing- és kárpittisztítási akciók a Clean Dress szalonokban.",
        image: "/img/csik-7.webp",
        blocks: [
          {
            t: "offer",
            title: "Egészséges alvás – Boldog, kiegyensúlyozott nappalok",
            text: "**Rendkívüli ágynemű akciónk** – Dupla Tollpaplan tisztítása Szimpla árában 6.000 Ft helyett **– 4.200 Ft-ért -**",
            until: "2021. március 31-ig",
          },
          {
            t: "offer",
            title: "Utálja az ingek vasalását?",
            text: "Higgye el ezzel nincs egydül! Mi szívesen segítünk. Ingei még soha nem voltak ilyen tiszták szépen vasaltak!\nIngek mosása + vasalása – 850 Ft helyett – 700 Ft/db – + **Minden 10. ing INGYEN**",
            until: "2021. március 31-ig",
          },
          {
            t: "offer",
            title: "Foltmentes kárpitokat szeretne?",
            text: "De nem akrja áthuzatni kanapéját? Használja ki akciónkat!\nProfesszionális kárpittisztító gépünkkel tisztává varázsoljuk kanapéját, székkárpitjait, ágyát, stb. – 1.000 Ft/nm helyett – **900 Ft/nm**",
            until: "2021. március 31-ig",
          },
        ],
      },
      {
        slug: "utazasi-orulet",
        nav: "Utazási őrület",
        title: "Utazási őrület",
        description:
          "1 teljes bőröndnyi ruha mosása, vasalása házhozszállítással 19.000 Ft-ért.",
        image: "/img/csik-2.webp",
        blocks: [
          {
            t: "lead",
            text: "Hogy a nyaralási vagy síelési emlékeket ne homályosítsa el a több napos mosás, vasalás!",
          },
          {
            t: "p",
            text: "**Csak dobja be hozzánk bőröndjét,** hogy patyolat tiszta ruháit egy mozdulattal akaszthassa a szekrénybe!",
          },
          {
            t: "prices",
            rows: [["1 teljes bőröndnyi ruha mosása, vasalása", "19.000 Ft Házhozszállítással!!!"]],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    key: "ozone",
    slug: "ozonos-fertotlenites",
    brand: "CleanOzone",
    brandWord: "Ozone",
    name: "Ózonos fertőtlenítés",
    h1: "Ózonos fertőtlenítés és szagtalanítás",
    description:
      "Antiallergén környezet az ózon erejével: penész, poratka, vírusok, baktériumok és kellemetlen szagok megszüntetése lakásban, irodában, autóban. 1–3 órás kezelés.",
    short: "Antiallergén környezet – az ózon erejével.",
    color: "#1F8F93",
    colorSoft: "#E0F1F1",
    phone: "06 (20) 4040-004",
    heroImages: [{ src: "/img/ozon-viz.webp", alt: "Buborékok a víz alatt" }],
    blocks: [
      {
        t: "lead",
        text: "Sokan és egyre többen küzdünk allergiával a penészgombáktól, poratkáktól, melyek gyakran előfordulnak lakásunkban. Ahelyett, hogy folyamatosan gyógyszereket szednénk, célravezetőbb és egészségünk fenntartását messze jobban szolgálja lakásunk minden részletének fertőtlenítése. Ennek egyik legkorszerűbb és leghatásosabb módja lehet az ózonnal történő fertőtlenítés.",
      },
      { t: "h2", text: "Mi is az ózon?" },
      {
        t: "p",
        text: "O3 - Az ózon egy három oxigénatomból álló instabil molekula, amelyet Christian Friedrich Schönbein fedezett fel 1840-ben. Neve a görög „ozein”=„rossz szagot árasztó” szóból származik. Az ózon és az oxigén egymás allotróp módosulatai.",
      },
      {
        t: "p",
        text: "Az ózon az egyik legerősebb oxidáló és fertőtlenítő anyag, ami a vízben lévő mikroorganizmusoktól függően 600-3000-szer hatékonyabb fertőtlenítő hatású, mint a klór. Ha kapcsolatba kerül bármiféle mikroorganizmussal, mint például baktériumokkal, vírusokkal, penésszel, gombával, szagot okozó elemekkel, vagy oldott oxidálható ásványi anyagokkal, akkor egyszerűen megsemmisíti azt. Az oxidálási folyamat az ózonnal olyan eredményes, hogy a mikroorganizmusok nem tudnak immunitást felépíteni, nem úgy, mint ahogy a hagyományos vegyszerekkel előfordulhat",
      },
      { t: "h2", text: "Ózon kezelés" },
      { t: "p", text: "Az Ózonos kezelés megszüntethető" },
      {
        t: "list",
        items: [
          "Rossz szagok - étel, állat, dohányzás, doh, állott levegő,..stb..",
          "Penészesedés - penészspórák, atkák megsemmisítése.",
          "Vírusok, baktériumok, gombák jelenléte .",
        ],
      },
      { t: "h2", text: "Az ózonról" },
      {
        t: "p",
        text: "A Mobil ózongenerátorok kitűnő segítséget nyújtanak az erős, nehezen hozzáférhető és eltüntethető szagok-illatok tökéletes kivonásában, a helyiségek, autó belterének teljes higiénia kezelésében. Kutya, macska által okozott allergiák megszüntetésében és a bogarak, pókok megsemmisítésében.\nAz ózonkezeléshez semmiféle adalékanyag használata nem szükséges.",
      },
      {
        t: "p",
        text: "Az ózonkezeléshez tárgyak elmozdítása vagy elpakolása nem szükséges. Csak az élő növények ideiglenes áthelyezése javasolt. Az ózonkezelést követően semmiféle utólagos takarítás nem szükséges.\nAz előállított ózonatom hatásosan semlegesíti még a különböző eredetű szagokat, illatokat, és ezzel egy időben állítja vissza a kívánatos higiéniai szintet. újra élvezhetővé változtatja az eddig kellemetlen szagú otthon, helyiség, autó, vagy raktár használatát a friss és tiszta levegőillattal.",
      },
      { t: "h3", text: "Ózon kezelés időtartama" },
      { t: "p", text: "A kezelés 1-3 órát vesz igénybe, óránként fél órás pihentetéssel." },
      { t: "h3", text: "Biztonság" },
      {
        t: "callout",
        text: "Mivel az ózon a klór 600-3000 szeresével fertőtlenít, a kezelés előtt a kisállatokat, növényeket el kell távolítani!\nA lakást el kell hagyni és biztosítani hogy a fertőtlenítés alatt senki ne juthasson be!\nA helyiség berendezésében semmilyen kárt nem tesz!",
      },
    ],
    subpages: [],
  },
];

/** Guarantee block for the cleaning brands (home / office / yacht). */
export const cleaningGuarantee = guarantee;

export const dressGuarantee =
  "Cégünk a legmodernebb technika és képzett személyzet bevetésével biztosítja a legmagasabb szinvonalú vasalás elvégzését. Ha egyes ruhadaraboknál mégsem lenne megelégedve a a minőséggel, cégünk lehetővé teszi, hogy az érintett a ruhadaraboknál vagy abban a súlyban, amelynél a minőségi kifogással élt, ingyenesen vasaljunk Önnek!";

export { colleagues, references };

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceByKey(key: string) {
  return services.find((s) => s.key === key);
}
