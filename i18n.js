/* Welcomi360 predstavitvena stran – prevodi (7 jezikov) in zastavice.
   IME IZDELKA: spremeni samo BRAND spodaj. */
window.BRAND = "Welcomi360";

(function () {
  const F = (vb, body) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
  const FLAG = {
    sl: F("0 0 6 4", '<rect width="6" height="4" fill="#fff"/><rect y="1.333" width="6" height="1.334" fill="#0056a8"/><rect y="2.667" width="6" height="1.333" fill="#e8112d"/><path d="M1.9 .55H3.2V1.55C3.2 2.2 2.55 2.62 2.55 2.62S1.9 2.2 1.9 1.55Z" fill="#0056a8" stroke="#e8112d" stroke-width=".1"/><path d="M2 1.78L2.3 1.3 2.42 1.45 2.58 1.07 2.8 1.45 2.9 1.35 3.1 1.78Z" fill="#fff"/><path d="M2.02 1.98q.13-.1.26 0t.26 0 .26 0 .26 0M2.12 2.17q.12-.09.22 0t.22 0 .22 0 .22 0" fill="none" stroke="#fff" stroke-width=".06"/><g fill="#ffdd00"><circle cx="2.55" cy=".82" r=".07"/><circle cx="2.3" cy=".95" r=".07"/><circle cx="2.8" cy=".95" r=".07"/></g>'),
    hr: F("0 0 6 4", '<rect width="6" height="4" fill="#f00"/><rect y="1.333" width="6" height="1.334" fill="#fff"/><rect y="2.667" width="6" height="1.333" fill="#171796"/><path d="M2.5 1.05h1v1.25c0 .45-.5.75-.5.75s-.5-.3-.5-.75z" fill="#fff" stroke="#f00" stroke-width=".1"/><path d="M2.6 1.25h.4v.4h-.4zM3 1.65h.4v.4H3zM2.6 2.05h.4v.4h-.4z" fill="#f00"/>'),
    en: F("0 0 60 30", '<rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>'),
    de: F("0 0 5 3", '<rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#d00"/><rect y="2" width="5" height="1" fill="#ffce00"/>'),
    it: F("0 0 3 2", '<rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce2b37"/>'),
    es: F("0 0 3 2", '<rect width="3" height="2" fill="#c60b1e"/><rect y=".5" width="3" height="1" fill="#ffc400"/>'),
    fr: F("0 0 3 2", '<rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/>')
  };

  const I = {};

  I.sl = { name: "Slovenščina", ui: {
    ttl: "digitalna recepcija za apartmaje",
    h1: "Vaš apartma. Vsa navodila. En klik.",
    hp: "Digitalna recepcija v 360°: gost pred prihodom vidi pot do vrat, kode, navodila za vsako napravo in vaše nasvete – na telefonu, brez aplikacije in brez klicev ob polnoči.",
    c1: "Preizkusite demo", c2: "Kaj dobi gost",
    k1: "Kaj dobi vaš gost", h2a: "Celotno bivanje v petih zavihkih",
    l1: "Gost odpre povezavo ali skenira QR kodo. Vse, kar mu sicer razlagate po telefonu, je že tam – v njegovem jeziku.",
    k2: "Preizkusite sami", h2b: "To je prava aplikacija, ne posnetek",
    l2: "Povlecite po panorami, tapnite zeleno točko na napravi, kopirajte kodo, naročite zajtrk. Tako jo bo videl vaš gost.",
    b1: "Deluje v vsakem brskalniku – gostu ni treba ničesar nameščati",
    b2: "Slovenščina, angleščina, nemščina, italijanščina",
    b3: "Naročila pridejo naravnost na vaš WhatsApp – brez provizije",
    b4: "Odlična ocena vodi na Google/Booking, slabša pride zasebno k vam",
    qr: "Skenirajte s telefonom in demo odprite na svojem telefonu.", st: "Zaženi demo",
    k3: "Trije načini prikaza", h2c: "Fotografije, 3D ali ilustracija – izberete vi",
    m1t: "STUDIJSKI 3D", m1h: "Izrisani prostori", m1p: "Prostori, izrisani v 3D s svetlobo in sencami. Brez fotografiranja – idealno za novogradnje in prenove.",
    m2t: "ILUSTRIRANO", m2h: "Kot slikanica", m2p: "Topel, prepoznaven slog z risanim nebom in morjem. Izstopa med tisoč enakimi oglasi.",
    m3t: "RESNIČNE FOTOGRAFIJE", m3h: "Vaš pravi prostor", m3p: "Posnetki 360° (npr. Insta360 X4). Gost vidi točno ta vhod, ta hodnik in ta vrata.",
    k4: "Kako začnemo", h2d: "Od posnetka do gosta v treh korakih",
    s1h: "Posnamemo ali narišemo", s1p: "Parkirišče, vhod, hodnik, apartma, terasa – pot, ki jo gost prehodi ob prihodu.",
    s2h: "Vnesemo vaše podatke", s2p: "Kode, Wi-Fi, navodila za naprave, dodatna ponudba, vaši lokalni nasveti in kuponi.",
    s3h: "Gostu pošljete povezavo", s3p: "Pred prihodom po e-pošti, WhatsAppu ali sporočilu na Bookingu – ali kot QR kodo na vratih.",
    eh: "Manj klicev. Več petic.", ep: "Pokažemo vam, kako bi aplikacija izgledala za vaš objekt.", eb: "Odpri demo",
    ft: "{b}° · demo objekt Vila Maestral je izmišljen, kode in podatki so vzorčni." },
    feat: [["Prihod", "Pot od parkirišča do vrat v 360°, kode za sef in ključavnico z enim dotikom, predprijava gostov."], ["Apartma", "Tapnite napravo v panorami – klima, indukcija, kavomat, TV, Wi-Fi geslo. Navodila v treh korakih."], ["Ponudba", "Pozni odhod, košarica zajtrka, večerja, kajak. Naročilo pride na vaš WhatsApp."], ["Vodič", "Vaše najljubše konobe, skriti zalivi in trgovina – z navigacijo in kuponi za goste."], ["Odhod", "Odštevanje do odhoda, kratek seznam opravil in ocena bivanja."]],
    tour: { lab: ["Sef", "Ključavnica", "Klima", "Wi-Fi", "Naročilo", "Ocena"], safe: "Sef za ključe", copyCode: "Kopiraj kodo", copied: "Kopirano ✓", lockT: "Apartma Lavanda · pametna ključavnica", unlock: "Odkleni", welcome: "Dobrodošli ✓", acT: "Klima · 3 koraki", acSteps: ["Daljinec je v predalu pod TV", "ON, nato MODE ❄", "Nastavite 22 °C"], wifiCopy: "Kopiraj geslo", basket: "Košarica lokalnega zajtrka · 8:00", orderBtn: "Naroči na WhatsApp", sent: "Poslano lastniku ✓", rateQ: "Kako ste bili zadovoljni?", share: "Deli na Google", thanks: "Hvala! ✓" } };

  I.hr = { name: "Hrvatski", ui: {
    ttl: "digitalna recepcija za apartmane",
    h1: "Vaš apartman. Sve upute. Jedan klik.",
    hp: "Digitalna recepcija u 360°: gost prije dolaska vidi put do vrata, kodove, upute za svaki uređaj i vaše preporuke – na mobitelu, bez aplikacije i bez poziva u ponoć.",
    c1: "Isprobajte demo", c2: "Što dobiva gost",
    k1: "Što dobiva vaš gost", h2a: "Cijeli boravak u pet kartica",
    l1: "Gost otvori poveznicu ili skenira QR kod. Sve što mu inače objašnjavate telefonom već je tamo – na njegovom jeziku.",
    k2: "Isprobajte sami", h2b: "Ovo je prava aplikacija, ne snimka",
    l2: "Povucite prstom po panorami, dodirnite zelenu točku na uređaju, kopirajte kod, naručite doručak. Tako će je vidjeti vaš gost.",
    b1: "Radi u svakom pregledniku – gost ne mora ništa instalirati",
    b2: "Slovenski, engleski, njemački, talijanski",
    b3: "Narudžbe stižu ravno na vaš WhatsApp – bez provizije",
    b4: "Odlična ocjena vodi na Google/Booking, slabija dolazi privatno vama",
    qr: "Skenirajte mobitelom i otvorite demo na svom telefonu.", st: "Pokreni demo",
    k3: "Tri načina prikaza", h2c: "Fotografije, 3D ili ilustracija – birate vi",
    m1t: "STUDIJSKI 3D", m1h: "Renderirani prostori", m1p: "Prostori renderirani u 3D sa svjetlom i sjenama. Bez fotografiranja – idealno za novogradnje i renovacije.",
    m2t: "ILUSTRIRANO", m2h: "Kao slikovnica", m2p: "Topao, prepoznatljiv stil s nacrtanim nebom i morem. Ističe se među tisuću istih oglasa.",
    m3t: "STVARNE FOTOGRAFIJE", m3h: "Vaš pravi prostor", m3p: "Snimke u 360° (npr. Insta360 X4). Gost vidi točno taj ulaz, taj hodnik i ta vrata.",
    k4: "Kako počinjemo", h2d: "Od snimke do gosta u tri koraka",
    s1h: "Snimimo ili nacrtamo", s1p: "Parkiralište, ulaz, hodnik, apartman, terasa – put kojim gost prolazi pri dolasku.",
    s2h: "Unesemo vaše podatke", s2p: "Kodovi, Wi-Fi, upute za uređaje, dodatna ponuda, vaše lokalne preporuke i kuponi.",
    s3h: "Gostu pošaljete poveznicu", s3p: "Prije dolaska e-poštom, WhatsAppom ili porukom na Bookingu – ili kao QR kod na vratima.",
    eh: "Manje poziva. Više petica.", ep: "Pokazat ćemo vam kako bi aplikacija izgledala za vaš objekt.", eb: "Otvori demo",
    ft: "{b}° · demo objekt Vila Maestral je izmišljen, kodovi i podaci su primjeri." },
    feat: [["Dolazak", "Put od parkirališta do vrata u 360°, kodovi za sef i bravu jednim dodirom, prijava gostiju unaprijed."], ["Apartman", "Dodirnite uređaj u panorami – klima, indukcija, aparat za kavu, TV, Wi-Fi lozinka. Upute u tri koraka."], ["Ponuda", "Kasni odlazak, košarica doručka, večera, kajak. Narudžba stiže na vaš WhatsApp."], ["Vodič", "Vaše omiljene konobe, skrivene uvale i trgovina – s navigacijom i kuponima za goste."], ["Odlazak", "Odbrojavanje do odlaska, kratak popis zadataka i ocjena boravka."]],
    tour: { lab: ["Sef", "Brava", "Klima", "Wi-Fi", "Narudžba", "Ocjena"], safe: "Sef za ključeve", copyCode: "Kopiraj kod", copied: "Kopirano ✓", lockT: "Apartman Lavanda · pametna brava", unlock: "Otključaj", welcome: "Dobro došli ✓", acT: "Klima · 3 koraka", acSteps: ["Daljinski je u ladici ispod TV-a", "ON, zatim MODE ❄", "Postavite 22 °C"], wifiCopy: "Kopiraj lozinku", basket: "Košarica lokalnog doručka · 8:00", orderBtn: "Naruči na WhatsApp", sent: "Poslano vlasniku ✓", rateQ: "Koliko ste bili zadovoljni?", share: "Podijeli na Googleu", thanks: "Hvala! ✓" } };

  I.en = { name: "English", ui: {
    ttl: "digital reception for apartments",
    h1: "Your apartment. Every instruction. One tap.",
    hp: "A 360° digital reception: before arrival your guest sees the way to the door, the codes, how every appliance works and your local tips – on their phone, no app to install and no midnight calls.",
    c1: "Try the demo", c2: "What guests get",
    k1: "What your guest gets", h2a: "The whole stay in five tabs",
    l1: "The guest opens a link or scans a QR code. Everything you would otherwise explain on the phone is already there – in their language.",
    k2: "Try it yourself", h2b: "This is the real app, not a video",
    l2: "Drag around the panorama, tap a green dot on an appliance, copy a code, order breakfast. This is exactly what your guest will see.",
    b1: "Works in any browser – nothing for the guest to install",
    b2: "Slovenian, English, German, Italian",
    b3: "Orders go straight to your WhatsApp – no commission",
    b4: "Great ratings lead to Google/Booking, lower ones come privately to you",
    qr: "Scan with your phone to open the demo on your own device.", st: "Start demo",
    k3: "Three display styles", h2c: "Photos, 3D or illustration – your choice",
    m1t: "STUDIO 3D", m1h: "Rendered rooms", m1p: "Rooms rendered in 3D with light and shadow. No photo shoot needed – ideal for new builds and renovations.",
    m2t: "ILLUSTRATED", m2h: "Storybook style", m2p: "A warm, recognisable look with painted sky and sea. Stands out among a thousand identical listings.",
    m3t: "REAL PHOTOS", m3h: "Your actual place", m3p: "360° shots (e.g. Insta360 X4). The guest sees exactly this entrance, this hallway and this door.",
    k4: "How we start", h2d: "From shoot to guest in three steps",
    s1h: "We shoot or draw it", s1p: "Parking, entrance, hallway, apartment, terrace – the route your guest walks on arrival.",
    s2h: "We add your details", s2p: "Codes, Wi-Fi, appliance how-tos, extras, your local tips and coupons.",
    s3h: "You send the guest a link", s3p: "Before arrival by email, WhatsApp or a Booking message – or as a QR code on the door.",
    eh: "Fewer calls. More five stars.", ep: "We will show you how the app would look for your property.", eb: "Open demo",
    ft: "{b}° · the demo property Vila Maestral is fictional; codes and details are samples." },
    feat: [["Arrival", "The way from parking to the door in 360°, safe and lock codes in one tap, pre-arrival registration."], ["Home", "Tap an appliance in the panorama – AC, hob, coffee machine, TV, Wi-Fi password. Three-step how-tos."], ["Extras", "Late check-out, breakfast basket, dinner, kayak. Orders arrive on your WhatsApp."], ["Guide", "Your favourite taverns, hidden coves and the shop – with directions and guest coupons."], ["Leave", "Countdown to check-out, a short to-do list and the stay rating."]],
    tour: { lab: ["Key safe", "Smart lock", "Air con", "Wi-Fi", "Order", "Rating"], safe: "Key safe", copyCode: "Copy code", copied: "Copied ✓", lockT: "Apartment Lavanda · smart lock", unlock: "Unlock", welcome: "Welcome ✓", acT: "Air con · 3 steps", acSteps: ["Remote is in the drawer under the TV", "ON, then MODE ❄", "Set 22 °C"], wifiCopy: "Copy password", basket: "Local breakfast basket · 8:00", orderBtn: "Order on WhatsApp", sent: "Sent to host ✓", rateQ: "How was your stay?", share: "Share on Google", thanks: "Thank you! ✓" } };

  I.de = { name: "Deutsch", ui: {
    ttl: "digitale Rezeption für Apartments",
    h1: "Ihr Apartment. Alle Anleitungen. Ein Tipp.",
    hp: "Digitale Rezeption in 360°: Schon vor der Anreise sieht der Gast den Weg zur Tür, die Codes, die Anleitung für jedes Gerät und Ihre Tipps – auf dem Handy, ohne App und ohne Anruf um Mitternacht.",
    c1: "Demo ausprobieren", c2: "Was der Gast bekommt",
    k1: "Was Ihr Gast bekommt", h2a: "Der ganze Aufenthalt in fünf Tabs",
    l1: "Der Gast öffnet einen Link oder scannt einen QR-Code. Alles, was Sie sonst am Telefon erklären, ist schon da – in seiner Sprache.",
    k2: "Probieren Sie es selbst", h2b: "Das ist die echte App, kein Video",
    l2: "Ziehen Sie durchs Panorama, tippen Sie auf den grünen Punkt an einem Gerät, kopieren Sie einen Code, bestellen Sie das Frühstück. Genau so sieht es Ihr Gast.",
    b1: "Läuft in jedem Browser – der Gast muss nichts installieren",
    b2: "Slowenisch, Englisch, Deutsch, Italienisch",
    b3: "Bestellungen kommen direkt auf Ihr WhatsApp – ohne Provision",
    b4: "Gute Bewertungen führen zu Google/Booking, schlechtere kommen privat zu Ihnen",
    qr: "Mit dem Handy scannen und die Demo auf Ihrem eigenen Telefon öffnen.", st: "Demo starten",
    k3: "Drei Darstellungsarten", h2c: "Fotos, 3D oder Illustration – Sie entscheiden",
    m1t: "STUDIO-3D", m1h: "Gerenderte Räume", m1p: "Räume in 3D mit Licht und Schatten gerendert. Kein Fotoshooting nötig – ideal für Neubauten und Renovierungen.",
    m2t: "ILLUSTRIERT", m2h: "Wie ein Bilderbuch", m2p: "Warmer, wiedererkennbarer Stil mit gemaltem Himmel und Meer. Fällt unter tausend gleichen Anzeigen auf.",
    m3t: "ECHTE FOTOS", m3h: "Ihr echter Ort", m3p: "Aufnahmen in 360° (z. B. Insta360 X4). Der Gast sieht genau diesen Eingang, diesen Flur und diese Tür.",
    k4: "So fangen wir an", h2d: "Vom Foto zum Gast in drei Schritten",
    s1h: "Wir fotografieren oder zeichnen", s1p: "Parkplatz, Eingang, Flur, Apartment, Terrasse – der Weg, den der Gast bei der Anreise geht.",
    s2h: "Wir tragen Ihre Daten ein", s2p: "Codes, WLAN, Geräteanleitungen, Extras, Ihre lokalen Tipps und Gutscheine.",
    s3h: "Sie schicken dem Gast einen Link", s3p: "Vor der Anreise per E-Mail, WhatsApp oder Booking-Nachricht – oder als QR-Code an der Tür.",
    eh: "Weniger Anrufe. Mehr fünf Sterne.", ep: "Wir zeigen Ihnen, wie die App für Ihr Objekt aussehen würde.", eb: "Demo öffnen",
    ft: "{b}° · Das Demoobjekt Vila Maestral ist fiktiv; Codes und Angaben sind Beispiele." },
    feat: [["Anreise", "Der Weg vom Parkplatz zur Tür in 360°, Safe- und Schloss-Codes mit einem Tipp, Gästeanmeldung vorab."], ["Apartment", "Gerät im Panorama antippen – Klima, Kochfeld, Kaffeemaschine, TV, WLAN-Passwort. Anleitung in drei Schritten."], ["Extras", "Später Check-out, Frühstückskorb, Abendessen, Kajak. Die Bestellung kommt auf Ihr WhatsApp."], ["Tipps", "Ihre Lieblingstavernen, versteckte Buchten und der Laden – mit Navigation und Gäste-Gutscheinen."], ["Abreise", "Countdown bis zum Check-out, kurze To-do-Liste und Bewertung des Aufenthalts."]],
    tour: { lab: ["Safe", "Türschloss", "Klima", "WLAN", "Bestellung", "Bewertung"], safe: "Schlüsselsafe", copyCode: "Code kopieren", copied: "Kopiert ✓", lockT: "Apartment Lavanda · Smart Lock", unlock: "Entsperren", welcome: "Willkommen ✓", acT: "Klima · 3 Schritte", acSteps: ["Fernbedienung liegt in der Schublade unter dem TV", "ON, dann MODE ❄", "22 °C einstellen"], wifiCopy: "Passwort kopieren", basket: "Regionaler Frühstückskorb · 8:00", orderBtn: "Per WhatsApp bestellen", sent: "An Gastgeber gesendet ✓", rateQ: "Wie zufrieden waren Sie?", share: "Auf Google teilen", thanks: "Danke! ✓" } };

  I.it = { name: "Italiano", ui: {
    ttl: "reception digitale per appartamenti",
    h1: "Il vostro appartamento. Ogni istruzione. Un tocco.",
    hp: "Reception digitale a 360°: prima dell'arrivo l'ospite vede il percorso fino alla porta, i codici, le istruzioni per ogni apparecchio e i vostri consigli – sul telefono, senza app e senza telefonate a mezzanotte.",
    c1: "Provate la demo", c2: "Cosa riceve l'ospite",
    k1: "Cosa riceve il vostro ospite", h2a: "L'intero soggiorno in cinque schede",
    l1: "L'ospite apre un link o scansiona un codice QR. Tutto ciò che di solito spiegate al telefono è già lì – nella sua lingua.",
    k2: "Provate voi stessi", h2b: "È l'app vera, non un video",
    l2: "Trascinate nella panoramica, toccate il punto verde su un apparecchio, copiate un codice, ordinate la colazione. Esattamente come lo vedrà il vostro ospite.",
    b1: "Funziona in qualsiasi browser – l'ospite non installa nulla",
    b2: "Sloveno, inglese, tedesco, italiano",
    b3: "Gli ordini arrivano direttamente su WhatsApp – senza commissioni",
    b4: "Le recensioni ottime vanno su Google/Booking, quelle più basse arrivano a voi in privato",
    qr: "Scansionate con il telefono e aprite la demo sul vostro smartphone.", st: "Avvia la demo",
    k3: "Tre stili di visualizzazione", h2c: "Foto, 3D o illustrazione – scegliete voi",
    m1t: "STUDIO 3D", m1h: "Ambienti renderizzati", m1p: "Ambienti in 3D con luci e ombre. Nessun servizio fotografico – ideale per nuove costruzioni e ristrutturazioni.",
    m2t: "ILLUSTRATO", m2h: "Come un libro illustrato", m2p: "Stile caldo e riconoscibile con cielo e mare dipinti. Spicca tra mille annunci identici.",
    m3t: "FOTO REALI", m3h: "Il vostro spazio reale", m3p: "Scatti a 360° (es. Insta360 X4). L'ospite vede proprio questo ingresso, questo corridoio e questa porta.",
    k4: "Come iniziamo", h2d: "Dallo scatto all'ospite in tre passi",
    s1h: "Scattiamo o disegniamo", s1p: "Parcheggio, ingresso, corridoio, appartamento, terrazza – il percorso che l'ospite fa all'arrivo.",
    s2h: "Inseriamo i vostri dati", s2p: "Codici, Wi-Fi, istruzioni per gli apparecchi, extra, i vostri consigli locali e coupon.",
    s3h: "Inviate all'ospite un link", s3p: "Prima dell'arrivo via e-mail, WhatsApp o messaggio su Booking – oppure come codice QR sulla porta.",
    eh: "Meno telefonate. Più cinque stelle.", ep: "Vi mostriamo come sarebbe l'app per la vostra struttura.", eb: "Apri la demo",
    ft: "{b}° · La struttura demo Vila Maestral è fittizia; codici e dati sono esempi." },
    feat: [["Arrivo", "Il percorso dal parcheggio alla porta in 360°, codici di cassaforte e serratura con un tocco, registrazione ospiti anticipata."], ["Casa", "Toccate un apparecchio nella panoramica – clima, piano cottura, macchina del caffè, TV, password Wi-Fi. Istruzioni in tre passi."], ["Extra", "Check-out tardivo, cestino colazione, cena, kayak. L'ordine arriva sul vostro WhatsApp."], ["Guida", "Le vostre taverne preferite, calette nascoste e il negozio – con navigazione e coupon per gli ospiti."], ["Partenza", "Conto alla rovescia fino al check-out, breve lista di cose da fare e valutazione del soggiorno."]],
    tour: { lab: ["Cassaforte", "Serratura", "Clima", "Wi-Fi", "Ordine", "Voto"], safe: "Cassetta chiavi", copyCode: "Copia codice", copied: "Copiato ✓", lockT: "Appartamento Lavanda · serratura smart", unlock: "Sblocca", welcome: "Benvenuti ✓", acT: "Clima · 3 passi", acSteps: ["Il telecomando è nel cassetto sotto la TV", "ON, poi MODE ❄", "Impostate 22 °C"], wifiCopy: "Copia password", basket: "Cestino colazione locale · 8:00", orderBtn: "Ordina su WhatsApp", sent: "Inviato all'host ✓", rateQ: "Com'è andato il soggiorno?", share: "Condividi su Google", thanks: "Grazie! ✓" } };

  I.es = { name: "Español", ui: {
    ttl: "recepción digital para apartamentos",
    h1: "Su apartamento. Todas las instrucciones. Un toque.",
    hp: "Recepción digital en 360°: antes de llegar, el huésped ve el camino hasta la puerta, los códigos, cómo funciona cada aparato y sus recomendaciones – en el móvil, sin app y sin llamadas a medianoche.",
    c1: "Pruebe la demo", c2: "Qué recibe el huésped",
    k1: "Qué recibe su huésped", h2a: "Toda la estancia en cinco pestañas",
    l1: "El huésped abre un enlace o escanea un código QR. Todo lo que suele explicar por teléfono ya está ahí – en su idioma.",
    k2: "Pruébelo usted mismo", h2b: "Es la app real, no un vídeo",
    l2: "Arrastre por la panorámica, toque el punto verde de un aparato, copie un código, pida el desayuno. Así lo verá su huésped.",
    b1: "Funciona en cualquier navegador – el huésped no instala nada",
    b2: "Esloveno, inglés, alemán, italiano",
    b3: "Los pedidos llegan directamente a su WhatsApp – sin comisión",
    b4: "Las valoraciones excelentes llevan a Google/Booking; las peores le llegan en privado",
    qr: "Escanee con el móvil y abra la demo en su propio teléfono.", st: "Iniciar demo",
    k3: "Tres estilos de visualización", h2c: "Fotos, 3D o ilustración – usted elige",
    m1t: "3D DE ESTUDIO", m1h: "Espacios renderizados", m1p: "Espacios renderizados en 3D con luces y sombras. Sin sesión de fotos – ideal para obra nueva y reformas.",
    m2t: "ILUSTRADO", m2h: "Como un cuento ilustrado", m2p: "Un estilo cálido y reconocible, con cielo y mar pintados. Destaca entre mil anuncios iguales.",
    m3t: "FOTOS REALES", m3h: "Su espacio real", m3p: "Tomas en 360° (p. ej. Insta360 X4). El huésped ve justo esta entrada, este pasillo y esta puerta.",
    k4: "Cómo empezamos", h2d: "De la toma al huésped en tres pasos",
    s1h: "Grabamos o dibujamos", s1p: "Aparcamiento, entrada, pasillo, apartamento, terraza – el recorrido que hace el huésped al llegar.",
    s2h: "Añadimos sus datos", s2p: "Códigos, Wi-Fi, instrucciones de los aparatos, extras, sus recomendaciones locales y cupones.",
    s3h: "Usted envía el enlace al huésped", s3p: "Antes de la llegada por correo, WhatsApp o mensaje de Booking – o como código QR en la puerta.",
    eh: "Menos llamadas. Más cinco estrellas.", ep: "Le mostramos cómo se vería la app para su alojamiento.", eb: "Abrir demo",
    ft: "{b}° · El alojamiento de demostración Vila Maestral es ficticio; los códigos y datos son de ejemplo." },
    feat: [["Llegada", "El camino del aparcamiento a la puerta en 360°, códigos de caja fuerte y cerradura con un toque, registro de huéspedes previo."], ["Alojamiento", "Toque un aparato en la panorámica – aire acondicionado, placa, cafetera, TV, contraseña Wi-Fi. Instrucciones en tres pasos."], ["Extras", "Salida tardía, cesta de desayuno, cena, kayak. El pedido llega a su WhatsApp."], ["Guía", "Sus tabernas favoritas, calas escondidas y la tienda – con navegación y cupones para huéspedes."], ["Salida", "Cuenta atrás hasta el check-out, breve lista de tareas y valoración de la estancia."]],
    tour: { lab: ["Caja fuerte", "Cerradura", "Aire", "Wi-Fi", "Pedido", "Valoración"], safe: "Caja de llaves", copyCode: "Copiar código", copied: "Copiado ✓", lockT: "Apartamento Lavanda · cerradura inteligente", unlock: "Abrir", welcome: "Bienvenidos ✓", acT: "Aire acondicionado · 3 pasos", acSteps: ["El mando está en el cajón bajo la TV", "ON y luego MODE ❄", "Ajuste 22 °C"], wifiCopy: "Copiar contraseña", basket: "Cesta de desayuno local · 8:00", orderBtn: "Pedir por WhatsApp", sent: "Enviado al anfitrión ✓", rateQ: "¿Qué tal su estancia?", share: "Compartir en Google", thanks: "¡Gracias! ✓" } };

  I.fr = { name: "Français", ui: {
    ttl: "réception numérique pour appartements",
    h1: "Votre appartement. Toutes les consignes. Un seul clic.",
    hp: "Réception numérique en 360° : avant son arrivée, le voyageur voit le chemin jusqu'à la porte, les codes, le mode d'emploi de chaque appareil et vos conseils – sur son téléphone, sans application et sans appel à minuit.",
    c1: "Essayer la démo", c2: "Ce que reçoit le voyageur",
    k1: "Ce que reçoit votre voyageur", h2a: "Tout le séjour en cinq onglets",
    l1: "Le voyageur ouvre un lien ou scanne un QR code. Tout ce que vous expliquez d'habitude au téléphone y est déjà – dans sa langue.",
    k2: "Essayez par vous-même", h2b: "C'est la vraie application, pas une vidéo",
    l2: "Faites glisser le panorama, touchez le point vert sur un appareil, copiez un code, commandez le petit-déjeuner. C'est exactement ce que verra votre voyageur.",
    b1: "Fonctionne dans tous les navigateurs – rien à installer pour le voyageur",
    b2: "Slovène, anglais, allemand, italien",
    b3: "Les commandes arrivent directement sur votre WhatsApp – sans commission",
    b4: "Les excellentes notes mènent à Google/Booking, les moins bonnes vous arrivent en privé",
    qr: "Scannez avec votre téléphone pour ouvrir la démo sur votre appareil.", st: "Lancer la démo",
    k3: "Trois styles d'affichage", h2c: "Photos, 3D ou illustration – vous choisissez",
    m1t: "3D STUDIO", m1h: "Pièces en 3D", m1p: "Pièces rendues en 3D avec lumière et ombres. Pas de shooting photo – idéal pour le neuf et les rénovations.",
    m2t: "ILLUSTRÉ", m2h: "Comme un livre d'images", m2p: "Un style chaleureux et reconnaissable, avec ciel et mer peints. Il se démarque parmi mille annonces identiques.",
    m3t: "PHOTOS RÉELLES", m3h: "Votre vrai lieu", m3p: "Prises de vue en 360° (p. ex. Insta360 X4). Le voyageur voit exactement cette entrée, ce couloir et cette porte.",
    k4: "Comment on démarre", h2d: "De la prise de vue au voyageur en trois étapes",
    s1h: "On filme ou on dessine", s1p: "Parking, entrée, couloir, appartement, terrasse – le parcours du voyageur à l'arrivée.",
    s2h: "On ajoute vos informations", s2p: "Codes, Wi-Fi, modes d'emploi, extras, vos conseils locaux et bons de réduction.",
    s3h: "Vous envoyez le lien au voyageur", s3p: "Avant l'arrivée par e-mail, WhatsApp ou message Booking – ou en QR code sur la porte.",
    eh: "Moins d'appels. Plus de cinq étoiles.", ep: "Nous vous montrons à quoi ressemblerait l'application pour votre hébergement.", eb: "Ouvrir la démo",
    ft: "{b}° · L'hébergement de démonstration Vila Maestral est fictif ; les codes et données sont des exemples." },
    feat: [["Arrivée", "Le chemin du parking à la porte en 360°, codes du coffre et de la serrure en un clic, enregistrement des voyageurs avant l'arrivée."], ["Logement", "Touchez un appareil dans le panorama – climatisation, plaques, machine à café, TV, mot de passe Wi-Fi. Mode d'emploi en trois étapes."], ["Extras", "Départ tardif, panier petit-déjeuner, dîner, kayak. La commande arrive sur votre WhatsApp."], ["Guide", "Vos tavernes préférées, criques cachées et le magasin – avec itinéraire et bons pour les voyageurs."], ["Départ", "Compte à rebours jusqu'au départ, courte liste de choses à faire et avis sur le séjour."]],
    tour: { lab: ["Coffre", "Serrure", "Clim", "Wi-Fi", "Commande", "Avis"], safe: "Boîte à clés", copyCode: "Copier le code", copied: "Copié ✓", lockT: "Appartement Lavanda · serrure connectée", unlock: "Déverrouiller", welcome: "Bienvenue ✓", acT: "Climatisation · 3 étapes", acSteps: ["La télécommande est dans le tiroir sous la TV", "ON, puis MODE ❄", "Réglez 22 °C"], wifiCopy: "Copier le mot de passe", basket: "Panier petit-déjeuner local · 8:00", orderBtn: "Commander sur WhatsApp", sent: "Envoyé à l'hôte ✓", rateQ: "Comment était votre séjour ?", share: "Partager sur Google", thanks: "Merci ! ✓" } };

  Object.keys(I).forEach(k => I[k].flag = FLAG[k]);
  window.I18N = I;
  window.I18N_ORDER = ["sl", "hr", "en", "de", "it", "es", "fr"];
})();

/* ===== RAXDEV pasica (enako kot pri drugih aplikacijah RAXDEV) ===== */
(function () {
  const RAXI = {
    sl: ["Ustvarjeno pri", "Ideje, ki zaživijo na zaslonu.", "Vsi projekti, igre in spletne strani", "Obišči RAXDEV →"],
    hr: ["Izrađeno u", "Ideje koje ožive na zaslonu.", "Svi projekti, igre i web-stranice", "Posjetite RAXDEV →"],
    en: ["Made at", "Ideas that come alive on screen.", "All projects, games and websites", "Visit RAXDEV →"],
    de: ["Entwickelt bei", "Ideen, die auf dem Bildschirm lebendig werden.", "Alle Projekte, Spiele und Webseiten", "RAXDEV besuchen →"],
    it: ["Creato da", "Idee che prendono vita sullo schermo.", "Tutti i progetti, giochi e siti web", "Visita RAXDEV →"],
    es: ["Creado en", "Ideas que cobran vida en pantalla.", "Todos los proyectos, juegos y sitios web", "Visitar RAXDEV →"],
    fr: ["Créé chez", "Des idées qui prennent vie à l'écran.", "Tous les projets, jeux et sites web", "Visiter RAXDEV →"]
  };
  const URL_RX = "https://raxdev-apps.github.io/?utm_source=welcomi360&utm_medium=banner&utm_campaign=v1";
  const LOGO = '<svg class="rxlogo" viewBox="0 0 46 32" width="64" aria-hidden="true"><defs><linearGradient id="rxs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAFAFB"/><stop offset=".45" stop-color="#C9CDD2"/><stop offset=".55" stop-color="#A9AEB4"/><stop offset="1" stop-color="#E6E7E9"/></linearGradient></defs><g fill="url(#rxs)" stroke="#5B6068" stroke-width=".35"><path d="M2 2h12.2c5.3 0 8.6 2.9 8.6 7.4 0 3.6-2.1 6.1-5.5 7l-2.6-3.9c1.6-.5 2.5-1.6 2.5-3.1 0-2-1.4-3.1-3.6-3.1H7.6V30H2z"/><path d="M19.6 2h6.4l17.6 28h-6.4z"/><path d="M37.6 2H44L30.3 23.8l-3.2-5.1z"/><path d="M12.6 17.2h6.2L26 30h-6.4z" opacity=".92"/></g></svg>';
  window.rxBanner = function (l) {
    const r = RAXI[l] || RAXI.en;
    return `<aside class="rax" aria-label="RAXDEV">${LOGO}<div class="rxt"><small>${r[0]}</small><b class="rxw">RAXDEV</b><span>${r[1]} · ${r[2]}</span></div><a href="${URL_RX}" target="_blank" rel="noopener">${r[3]}</a></aside>`;
  };
  const st = document.createElement("style");
  st.textContent = `.rax{--rx-bg:#15181E;--rx-ln:#3A302A;--rx-tx:#F7F3EE;--rx-mu:#B8ACA2;--rx-ac:#FF9A3C;margin:28px 16px 10px;border-radius:22px;background:radial-gradient(120% 160% at 50% -20%,#3A3F48 0%,var(--rx-bg) 60%);border:1px solid var(--rx-ln);color:var(--rx-tx);padding:16px 18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;box-shadow:0 10px 30px rgba(20,17,15,.25);font-family:Inter,system-ui,sans-serif;text-align:left}
.rax .rxlogo{width:64px;height:45px;flex:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))}
.rax .rxw{background:linear-gradient(180deg,#FAFAFB,#C9CDD2 45%,#A9AEB4 55%,#E6E7E9);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:.08em}
.rax .rxt{flex:1;min-width:190px}
.rax .rxt small{display:block;font-size:11px;letter-spacing:.12em;font-weight:800;color:var(--rx-mu);text-transform:uppercase}
.rax .rxt b{display:block;font-size:18px;font-weight:800;letter-spacing:-.2px;margin:1px 0}
.rax .rxt span{font-size:12.5px;color:var(--rx-mu)}
.rax a{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:10px 16px;background:var(--rx-ac);color:#1C1815;font-weight:900;text-decoration:none;font-size:14px;white-space:nowrap}
.rax a:hover{filter:brightness(1.06)}
.brandlogo{display:flex;align-items:center;gap:10px;background:#101C23;border:1px solid #ffffff14;border-radius:18px;padding:4px 14px 4px 4px;text-align:left;cursor:pointer;color:inherit;text-decoration:none;flex:none}
.brandlogo img{width:44px;height:44px;border-radius:14px;flex:none;box-shadow:0 6px 16px -8px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.2)}
.brandlogo .bt{display:flex;flex-direction:column;line-height:1.1}
.brandlogo .bt b{font-size:19px;font-weight:800;letter-spacing:-.4px;background:linear-gradient(135deg,#FFB17A,#E9572F);-webkit-background-clip:text;background-clip:text;color:transparent}
.brandlogo .bt small{font-size:11.5px;font-weight:700;color:#F7F3EE;letter-spacing:.06em;margin-top:2px}
@media(max-width:480px){.brandlogo{gap:6px;padding:3px 9px 3px 3px;border-radius:15px}.brandlogo img{width:34px;height:34px;border-radius:11px}.brandlogo .bt b{font-size:16px}.brandlogo .bt small{font-size:10px}}`;
  document.head.appendChild(st);
  window.brandLogoHTML = '<img src="icons/logo.svg" alt="" width="44" height="44"><span class="bt"><b>' + (window.BRAND || 'Welcomi360') + '</b><small>by RAXDEV</small></span>';
})();
