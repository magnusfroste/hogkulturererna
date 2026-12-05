/* Högkulturerna – data och ALL text appen SÄGER.
   Alla meningar här är exakt de strängar appen talar, så varje replik får en mp3.
   Lgr22 HI.7-9.1.1: framväxten av högkulturer, antiken som epok, betydelsen för
   vår egen tid. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* ------------------------------------------------------------------
     NIVÅ 1 – vilken kultur? Artefakten på scenen hör till ett folk
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'kort',
    intro: 'Nivå 1. Vilken kultur? Titta på föremålet och tryck på rätt kort.',
    fel1: 'Inte det kortet. Titta på föremålet en gång till och tänk på var det byggdes.',
    uppgifter: [
      { q: 'Vilken högkultur byggde pyramiderna vid Nilen?', bil: 'pyramid',
        alt: ['Egypten', 'Mesopotamien', 'Kina'], svar: 0,
        bra: 'Rätt! Pyramiderna i Giza byggdes av forntidens Egypten för cirka 4 500 år sedan.',
        fel2: 'Pyramiderna vid Nilen byggdes av forntidens Egypten.' },
      { q: 'Det trappstegsformiga templet, zigguraten, står i ett annat land. Vems är det?', bil: 'ziggurat',
        alt: ['Mesopotamien', 'Grekland', 'Maya'], svar: 0,
        bra: 'Rätt! Zigguraterna byggdes i Mesopotamien, i dagens Irak.',
        fel2: 'Zigguraterna byggdes i Mesopotamien, mellan floderna Eufrat och Tigris.' },
      { q: 'En stadsplan med raka gator och avlopp under husen. Vilken högkultur byggde sådana städer?', bil: 'indus',
        alt: ['Indusdalen', 'Egypten', 'Mesopotamien'], svar: 0,
        bra: 'Rätt! Städer som Mohenjo-daro i Indusdalen hade raka gator och avlopp.',
        fel2: 'Städerna i Indusdalen, till exempel Mohenjo-daro, hade raka gator och avlopp.' },
      { q: 'Tusentals lersoldater vaktar en kejsares grav. Vilket land?', bil: 'arme',
        alt: ['Kina', 'Grekland', 'Egypten'], svar: 0,
        bra: 'Rätt! Terrakottaarmén i Kina bevarar Qin Shi Huangdis grav.',
        fel2: 'Terrakottaarmén står i Kina, vid kejsare Qin Shi Huangdis grav.' },
      { q: 'Ett marmortempel med tjocka pelare står på en borgklippa i Aten. Vilken kultur?', bil: 'partenon',
        alt: ['Grekland', 'Indusdalen', 'Maya'], svar: 0,
        bra: 'Rätt! Partenon byggdes av grekerna i Aten för cirka 2 500 år sedan.',
        fel2: 'Partenon på Akropolis i Aten byggdes av antikens Grekland.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – utmärkande drag: vad gör ett samhälle till en högkultur?
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'kort',
    intro: 'Nivå 2. Vad är ett utmärkande drag för en högkultur? Tryck på rätt kort.',
    fel1: 'Inte det kortet. Tänk på vad en högkultur behöver: städer, skrift och olika yrken.',
    uppgifter: [
      { q: 'Vad kännetecknar en högkultur?', bil: 'stad',
        alt: ['Städer, skrift och speciella yrkesgrupper', 'En grupp som flyttar runt och jagar', 'Ett folk utan hus och utan lager'], svar: 0,
        bra: 'Rätt! En högkultur har städer, skrift, organiserad styrning och speciella yrkesgrupper.',
        fel2: 'En högkultur har städer, skrift, styrning och speciella yrkesgrupper.' },
      { q: 'Varför uppstod skriften i de första högkulturerna?', bil: 'kilskrift',
        alt: ['Man behövde minnas skördar, affärer och lagar', 'Man ville skriva vykort', 'Prästerna tävlade i att skriva snabbast'], svar: 0,
        bra: 'Rätt! Kilskriften i Mesopotamien föddes ur behovet att minnas affärer och lagar.',
        fel2: 'Skriften föddes ur behovet att minnas skördar, affärer och lagar.' },
      { q: 'Varför växte högkulturen just vid Nilen?', bil: 'nilen',
        alt: ['Översvämningen gav god jord varje år', 'Nilen var isfri året runt', 'Där fanns ingen öken alls'], svar: 0,
        bra: 'Rätt! Nilen översvämmade varje år och lämnade god jord för skördar.',
        fel2: 'Nilens översvämning gav god jord, så bönderna kunde föda en stor stad.' },
      { q: 'Varför byggde en högkultur stora monument som pyramiderna?', bil: 'monument',
        alt: ['Staten kunde samla tiotusentals till ett gemensamt arbete', 'Det gick snabbast', 'Man hade inga andra gärningar'], svar: 0,
        bra: 'Rätt! Monumenten visade att staten kunde samla tiotusentals människor om ett gemensamt arbete.',
        fel2: 'Stora monument visade att staten kunde samla tiotusentals människor.' },
      { q: 'Vad betyder det att en högkultur har speciella yrkesgrupper?', bil: 'yrken',
        alt: ['Vissa byggde, andra skrev, tredje odlade', 'Alla gjorde precis samma jobb', 'Bara kungen arbetade'], svar: 0,
        bra: 'Rätt! I en högkultur har olika människor olika yrken, och det kräver överskott av mat.',
        fel2: 'Speciella yrkesgrupper betyder att olika människor har olika arbetsuppgifter.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – antikens betydelse för vår egen tid
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'kort',
    intro: 'Nivå 3. Antikens arv. Vad har vi kvar i dag? Tryck på rätt kort.',
    fel1: 'Inte det kortet. Läs frågan en gång till och tänk på vad vi använder i dag.',
    uppgifter: [
      { q: 'Vilken idé från antikens Aten lever kvar i dag?', bil: 'aten',
        alt: ['Demokratin: medborgare röstar om frågorna', 'Att en kung bestämmer allting', 'Att bara präster får läsa'], svar: 0,
        bra: 'Rätt! Demokratin föddes i Aten, och vi röstar i dag på samma grunder.',
        fel2: 'Demokratin föddes i antikens Aten, på talarplattformen Pnyx.' },
      { q: 'Vad fick vi från antikens Rom?', bil: 'akvedukt',
        alt: ['Romersk rätt: grunderna i dagens lagar', 'Utforskningen av rymden', 'Privatbilen'], svar: 0,
        bra: 'Rätt! Från Rom har vi akvedukter, betong och romersk rätt i dagens lagar.',
        fel2: 'Från antikens Rom har vi romersk rätt, betong och akvedukter.' },
      { q: 'Vilken uppfinning från högkulturen i Kina använder du i skolan varje dag?', bil: 'papper',
        alt: ['Papperet', 'Bensinpumpen', 'Kylskåpet'], svar: 0,
        bra: 'Rätt! Papperet uppfanns i Kina under Handynastin och spreds sen till världen.',
        fel2: 'Papperet uppfanns i Kina för cirka 2 000 år sedan.' },
      { q: 'Varifrån kommer våra månadsnamn, som juli och augusti?', bil: 'kalender',
        alt: ['Från antikens Rom och kejsarna Julius och Augustus', 'Från antikens Maya', 'Från vikingatiden'], svar: 0,
        bra: 'Rätt! Juli och augusti hedrar Julius Caesar och kejsar Augustus.',
        fel2: 'Månadsnamnen kommer från antikens Rom, julianska kalendern.' },
      { q: 'Olympiska spelen lever kvar. Varifrån kommer de?', bil: 'fackla',
        alt: ['Från antikens Grekland, återupptagna 1896', 'Från antikens Egypten', 'Från medeltidens Europa'], svar: 0,
        bra: 'Rätt! Olympiska spelen hölls i Olympia från 776 f.Kr. och återuppstod 1896.',
        fel2: 'Olympiska spelen föddes i antikens Grekland och återupptogs 1896.' }
    ]
  };

  var nivaer = [niva1, niva2, niva3];

  function alternativ(u) {
    return u.alt.map(function (txt, i) {
      return { t: txt, ratt: i === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen till museet! Följ med från de första högkulturerna till antikens arv.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Nu kan du mycket om högkulturerna och antikens arv.'
  };

  G.HK = {
    nivaer: nivaer, alternativ: alternativ, FRASER: FRASER,
    fraga: function (u) { return u.q; },
    bra: function (u) { return u.bra; },
    fel1: function (nv) { return nv.fel1; },
    fel2: function (u) { return u.fel2; },
    FIGURER: 5
  };
})();
