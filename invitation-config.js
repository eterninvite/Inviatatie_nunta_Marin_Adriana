(function (global) {
  "use strict";

  /**
   * Configurația invitației de nuntă.
   * Editează acest obiect pentru a modifica textele, programul, locația, media și secțiunile vizibile.
   */
  var C = {
    slug: "ruby-hour",
    lang: "ro",
    themeColor: "#1a0207",
    couple: {
      bride: "Marin",
      groom: "Adriana",
      initials: "M & A",
    },
    event: {
      start: "2027-06-12T18:00:00",
      end: "2027-06-12T23:59:00",
      title: "Marin & Adriana · 12 Iunie 2027",
      dateShort: "12 06 2027",
      dateLong: "Sâmbătă, 12 Iunie 2027",
      dateNote: "întâmpinarea invitaților de la 18:00",
      namesAt: 2.2,
    },
    venue: {
      name: "Mayorall",
      address: "Mayorall",
      mapQuery: "Mayorall",
      image: "./assets/table-red.jpg",
      imageAlt: "O masă festivă luminată de lumânări",
      directionsLabel: "Obține indicații",
      how: [
        { title: "Cu mașina", text: "Parcare disponibilă la intrarea principală pe tot parcursul serii." },
        { title: "Cazare", text: "Avem camere rezervate pentru invitații noștri în apropiere." },
      ],
    },
    intro: {
      tapText: "Atinge sclipiciul",
      orText: "apasă de 3 ori pentru a deschide",
      together: "Împreună cu familiile lor",
      inviteLine: "vă invită să sărbătoriți nunta lor",
      video: "./assets/film-ruby2.mp4",
      decodeJson: "./assets/film-ruby2.json",
      firstFrame: "./assets/film-ruby-first.jpg",
      lastFrame: "./assets/film-ruby-last.jpg",
    },
    letter: {
      greeting: "Dragă familie și prieteni",
      message: "Ne-ar face o deosebită bucurie să sărbătorim această zi alături de voi.",
      godparentsLabel: "Alături de nănașii",
      godparents: "Irina & Vadim",
    },
    calendar: {
      heading: "Salvează data",
      subtitle: "Întoarce paginile până la ziua noastră",
      addLabel: "Adaugă în calendar",
    },
    programme: {
      heading: "Programul serii",
      subtitle: "Cum se va desfășura petrecerea",
      items: [
        { time: "18:00", title: "Întâmpinarea", detail: "Ne bucurăm să vă primim alături de noi" },
        { time: "19:00", title: "Cina festivă", detail: "O seară de neuitat împreună" },
      ],
    },
    dress: {
      heading: "Cod vestimentar",
      detail: "Ținută de seară",
      showFabrics: false,
      showPalette: false,
      fabrics: [
        { src: "./assets/silk.jpg", alt: "Satin bordeaux", caption: "Satin" },
        { src: "./assets/velvet.jpg", alt: "Catifea roșie", caption: "Catifea" },
        { src: "./assets/fabric-sequins.jpg", alt: "Paiete rubinii", caption: "Paiete" },
        { src: "./assets/fabric-pearls.jpg", alt: "Mătase ivoire cu perle", caption: "Perle" },
      ],
      palette: [
        { color: "#16060b", name: "Noapte" },
        { color: "#5a0814", name: "Bordeaux" },
        { color: "#a3172d", name: "Rubin" },
        { color: "#cfa56d", name: "Șampanie" },
        { color: "#e2bdb5", name: "Roz pudrat" },
      ],
    },
    wishes: {
      heading: "Câteva detalii",
      // Linkul Web App din Google Apps Script (vezi google-apps-script.gs)
      googleSheetUrl: "https://script.google.com/macros/s/AKfycbwd88S9KvD8d92o_hDenwDNZJeTSdZePOxqbLwtKOh0DFiJpiRAq_LH7QaT7n7BMzwI/exec",
      items: [],
    },
    faq: {
      heading: "Întrebări frecvente",
      items: [{ q: "Unde are loc evenimentul?", a: "Evenimentul are loc la Mayorall. Găsiți harta și indicațiile mai sus." }],
    },
    closing: {
      heading: "Până ne revedem",
      love: "Cu drag,",
    },
    rsvp: {
      enabled: false,
      demoOnly: true,
      heading: "Ne vei fi alături?",
      demoNote: "Răspunsul tău este salvat pe acest dispozitiv.",
    },
    sections: {
      letter: true,
      calendar: true,
      programme: true,
      venue: true,
      venueHow: false,
      dress: true,
      wishes: true,
      rsvp: false,
      faq: false,
      closing: true,
      dock: false,
    },
    music: {
      enabled: true,
      src: "./assets/demo-music.mp3",
      volume: 0.5,
    },
    ogImage: "./assets/film-ruby-first.jpg",
  };

  global.InvitationConfig = C;
})(window);
