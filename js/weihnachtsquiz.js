'use strict';

// Die Zutatenfragen beziehen sich ausschließlich auf das öffentliche Sortiment.
const fragen = [
  {
    kapitel: 'Vor der Kellertür',
    frage: 'Wer zieht traditionell den Schlitten des Weihnachtsmanns?',
    antworten: ['Rentiere', 'Kellermeister', 'Mirabellen', 'Parkplatzkontrolle', 'Ein sehr motivierter Dackel'],
    richtig: [0],
    kommentar: 'Der Dackel hat sich beworben. Die Strecke war ihm zu lang.'
  },
  {
    kapitel: 'Vor der Kellertür',
    frage: 'Was hängt normalerweise am Weihnachtsbaum?',
    antworten: ['Kugeln', 'Flaschen-Codes', 'Ein WLAN-Router', 'Der Kellermeister', 'Eine Bedienungsanleitung'],
    richtig: [0],
    kommentar: 'Der Router wäre praktisch, aber als Baumschmuck etwas schwer.'
  },
  {
    kapitel: 'Der Schlüssel fehlt noch',
    frage: 'Womit findest du auf der Likör-Seite eine bestimmte Charge?',
    antworten: ['Mit einem Flaschen-Code', 'Mit der Postleitzahl', 'Mit einem Weihnachtslied', 'Mit dem Nachnamen der Birne', 'Durch dreimaliges Klopfen'],
    richtig: [0],
    kommentar: 'Dreimal klopfen funktioniert nur, wenn zufällig jemand zu Hause ist.'
  },
  {
    kapitel: 'Die Flaschen reden',
    frage: 'Welchen Likör gibt es im Tresor in zwei Chargen?',
    antworten: ['Birnenlikör', 'Quittenlikör', 'Himbeerlikör', 'Mirabellenlikör', 'Kellermeisterlikör'],
    richtig: [2],
    kommentar: 'Die Himbeere wollte offenbar eine Zugabe.'
  },
  {
    kapitel: 'Die Flaschen reden',
    frage: 'Welcher Code gehört zum Mirabellenlikör?',
    antworten: ['WBI-001', 'WMI-002', 'WQU-001', 'WHI-001', 'WMI-001'],
    richtig: [4],
    geschichte: 'Der Weihnachtsmann ruft von oben: „Hat jemand meinen Schlüssel?“ Aus der Tasche des Kellermeisters klimpert es verdächtig.',
    kommentar: 'WMI-001. Der Kellermeister nickt beeindruckt und sagt trotzdem nichts.'
  },
  {
    kapitel: 'Das Rezeptbuch',
    frage: 'Welcher Likör wurde laut Tresor im Oktober angesetzt?',
    antworten: ['Himbeerlikör', 'Birnenlikör', 'Mirabellenlikör', 'Quittenlikör', 'Lebkuchenlikör'],
    richtig: [3],
    kommentar: 'Die Quitte kam im Oktober. Für Weihnachten hat sie sich Zeit gelassen.'
  },
  {
    kapitel: 'Das Rezeptbuch',
    frage: 'Welche ZWEI Zutaten stehen NICHT beim Mirabellenlikör?',
    antworten: ['Orangenschalen', 'Ingwer', 'Vanillearoma', 'Mirabellen', 'Honig'],
    richtig: [1, 4],
    kommentar: 'Ingwer und Honig stehen nicht in der Zutatenliste.',
    falsch: 'Nicht dabei: Ingwer und Honig. Müsst ihr wissen, was ihr trinkt 😉 Die Zutaten stehen im Tresor.'
  },
  {
    kapitel: 'Das Rezeptbuch',
    frage: 'Welche ZWEI Zutaten stehen NICHT beim Quittenlikör?',
    antworten: ['Vanilleextrakt', 'Zimt', 'Orangenschale', 'Zitronenschale', 'Gepresste Quitten'],
    richtig: [1, 2],
    kommentar: 'Zimt und Orangenschale stehen nicht in der Zutatenliste.',
    falsch: 'Nicht dabei: Zimt und Orangenschale. Müsst ihr wissen, was ihr trinkt 😉 Die Zutaten stehen im Tresor.'
  },
  {
    kapitel: 'Fast am Ziel',
    frage: 'Wofür steht das W am Anfang der Flaschen-Codes?',
    antworten: ['Weihnachten', 'Wodka', 'Wunschzettel', 'Wasser', 'Wichtel'],
    richtig: [1],
    kommentar: 'Der Wichtel behauptet weiterhin, der Code sei nach ihm benannt.'
  },
  {
    kapitel: 'Letzte Frage',
    frage: 'Welche Charge wurde am 18.08.2026 angesetzt?',
    antworten: ['WMI-001', 'WHI-001', 'WBI-001', 'WHI-002', 'WQU-001'],
    richtig: [3],
    geschichte: 'Der Schlüssel steckt tatsächlich beim Kellermeister. Der besteht trotzdem auf einer letzten Antwort, bevor er das Geschenk herausrückt.',
    kommentar: 'WHI-002. Der Kellermeister hatte den Termin natürlich vergessen.'
  }
];

const bonusFragen = [
  {
    kapitel: 'Bonusprüfung 1',
    frage: 'In welchem Land wurde „Stille Nacht“ 1818 zum ersten Mal gesungen?',
    antworten: ['Deutschland', 'Schweiz', 'Österreich', 'Italien', 'Frankreich'],
    richtig: [2],
    kommentar: 'In Österreich. Der Kellermeister behauptet, er sei damals im Chor gewesen.'
  },
  {
    kapitel: 'Bonusprüfung 2',
    frage: 'Wie viele Ecken hat ein Würfel?',
    antworten: ['6', '8', '10', '12', '16'],
    richtig: [1],
    kommentar: 'Acht Ecken. Der Kellermeister hat sicherheitshalber zweimal gezählt.'
  },
  {
    kapitel: 'Bonusprüfung 3',
    frage: 'Wir stehen in zwei Reihen hinter einem Tor. Wir zerkleinern, was hereinkommt, doch tragen weder Messer noch Schwert. Wer sind wir?',
    antworten: ['Ein Reißverschluss', 'Schachfiguren', 'Schlüssel', 'Zähne', 'Gabelzinken'],
    richtig: [3],
    kommentar: 'Zähne. Der Reißverschluss sah nur kurz verdächtig aus.'
  }
];

const $ = id => document.getElementById(id);
let nummer = 0;
let punkte = 0;
let bonusPunkte = 0;
let phase = 'hauptquiz';
let coinKopf = null;
let auswahl = new Set();
let beantwortet = false;

function zeige(element) { element.hidden = false; }
function verstecke(element) { element.hidden = true; }

function start() {
  nummer = 0;
  punkte = 0;
  bonusPunkte = 0;
  phase = 'hauptquiz';
  coinKopf = null;
  auswahl = new Set();
  beantwortet = false;
  verstecke($('intro'));
  verstecke($('result'));
  verstecke($('bonusResult'));
  zeige($('quiz'));
  renderFrage();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function startBonus() {
  if ($('result').hidden || (punkte === 5 && coinKopf === null)) return;
  phase = 'bonus';
  nummer = 0;
  bonusPunkte = 0;
  verstecke($('result'));
  zeige($('quiz'));
  renderFrage();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderFrage() {
  const bank = phase === 'bonus' ? bonusFragen : fragen;
  const q = bank[nummer];
  auswahl = new Set();
  beantwortet = false;
  $('step').textContent = `${phase === 'bonus' ? 'Bonusfrage' : 'Frage'} ${nummer + 1} von ${bank.length}`;
  const stand = phase === 'bonus' ? bonusPunkte : punkte;
  $('points').textContent = `${stand} ${stand === 1 ? 'Punkt' : 'Punkte'}`;
  $('progress').max = bank.length;
  $('progress').value = nummer + 1;
  $('chapter').textContent = q.kapitel;
  $('storyBeat').textContent = q.geschichte || '';
  if (q.geschichte) zeige($('storyBeat'));
  else verstecke($('storyBeat'));
  $('question').textContent = q.frage;
  $('hint').textContent = q.richtig.length === 2
    ? 'Wähle genau zwei Antworten und tippe dann auf „Prüfen“.'
    : 'Tippe auf eine Antwort.';
  $('feedback').textContent = '';
  verstecke($('next'));
  if (q.richtig.length === 2) {
    zeige($('confirm'));
    $('confirm').disabled = true;
  } else {
    verstecke($('confirm'));
  }

  const gruppe = $('choices');
  gruppe.replaceChildren();
  q.antworten.forEach((antwort, index) => {
    const taste = document.createElement('button');
    taste.type = 'button';
    taste.className = 'choice';
    taste.textContent = antwort;
    taste.setAttribute('aria-pressed', 'false');
    taste.addEventListener('click', () => {
      if (beantwortet) return;
      if (q.richtig.length === 1) {
        auswahl = new Set([index]);
        pruefen();
        return;
      }
      if (auswahl.has(index)) auswahl.delete(index);
      else if (auswahl.size < 2) auswahl.add(index);
      gruppe.querySelectorAll('button').forEach((button, pos) => {
        button.setAttribute('aria-pressed', String(auswahl.has(pos)));
      });
      $('confirm').disabled = auswahl.size !== 2;
    });
    gruppe.append(taste);
  });
}

function pruefen() {
  if (beantwortet) return;
  const bank = phase === 'bonus' ? bonusFragen : fragen;
  const q = bank[nummer];
  if (auswahl.size !== q.richtig.length) return;
  beantwortet = true;
  const korrekt = q.richtig.every(index => auswahl.has(index));
  if (korrekt) {
    if (phase === 'bonus') bonusPunkte++;
    else punkte++;
  }
  const stand = phase === 'bonus' ? bonusPunkte : punkte;
  $('points').textContent = `${stand} ${stand === 1 ? 'Punkt' : 'Punkte'}`;
  $('feedback').textContent = `${korrekt ? 'Richtig!' : 'Leider nicht.'} ${korrekt ? q.kommentar : (q.falsch || q.kommentar)}`;
  $('choices').querySelectorAll('button').forEach((button, index) => {
    button.disabled = true;
    button.classList.toggle('correct', q.richtig.includes(index));
    button.classList.toggle('incorrect', auswahl.has(index) && !q.richtig.includes(index));
    button.setAttribute('aria-pressed', String(auswahl.has(index)));
  });
  verstecke($('confirm'));
  $('next').textContent = nummer === bank.length - 1 ? 'Ergebnis ansehen' : 'Weiter';
  zeige($('next'));
  $('next').focus();
}

function weiter() {
  if (!beantwortet) return;
  nummer++;
  if (nummer === (phase === 'bonus' ? bonusFragen.length : fragen.length)) {
    if (phase === 'bonus') bonusErgebnis();
    else ergebnis();
    return;
  }
  renderFrage();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function ergebnis() {
  verstecke($('quiz'));
  zeige($('result'));
  $('score').textContent = `${punkte} von ${fragen.length} Punkten`;
  $('progress').value = fragen.length;
  verstecke($('coinArea'));
  verstecke($('bonusStart'));
  if (punkte < 5) {
    $('verdict').textContent = 'Der Kellermeister sagt: „Likör als Geschenk noch nicht verdient.“ Als Trost gibt es einen streng imaginären Weihnachtskeks.';
    zeige($('bonusStart'));
  } else if (punkte > 5) {
    $('verdict').textContent = 'Der Kellermeister gibt zu: Du hast dir den Likör als Geschenk verdient. Er tut so, als wäre das seine Idee gewesen.';
    zeige($('bonusStart'));
  } else {
    $('verdict').textContent = 'Genau fünf Punkte. Der Kellermeister kann sich nicht entscheiden. Kopf: Geschenk verdient. Zahl: leider nicht. Wirf die Münze!';
    $('flip').disabled = false;
    zeige($('coinArea'));
  }
  $('resultTitle').focus();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function muenzeWerfen() {
  if (punkte !== 5 || $('flip').disabled) return;
  const zufall = new Uint32Array(1);
  crypto.getRandomValues(zufall);
  const kopf = zufall[0] % 2 === 0;
  coinKopf = kopf;
  $('verdict').textContent = kopf
    ? 'Kopf! Die Münze hat entschieden: Du hast dir den Likör als Geschenk verdient. Der Kellermeister verlangt eine Neuauszählung.'
    : 'Zahl! Heute gibt es leider keinen Likör als Geschenk. Der Kellermeister bietet dir einen imaginären Keks an.';
  $('flip').disabled = true;
  verstecke($('coinArea'));
  zeige($('bonusStart'));
}

function bonusErgebnis() {
  verstecke($('quiz'));
  zeige($('bonusResult'));
  $('bonusScore').textContent = `${bonusPunkte} von ${bonusFragen.length} Bonuspunkten`;
  $('bonusVerdict').textContent = bonusPunkte === bonusFragen.length
    ? 'Du hast dich getraut und alle Bonusfragen geknackt. Der Kellermeister ist widerwillig beeindruckt.'
    : 'Du hast dich getraut. Der Kellermeister nickt anerkennend und behauptet, das sei nur ein Niesen gewesen.';
  $('bonusGift').textContent = punkte > 5 || coinKopf === true
    ? 'Genieß deinen Likör und lass ihn dir nicht vom Weihnachtsmann klauen. Der hat schon seinen Schlüssel verlegt.'
    : 'Der Weihnachtsmann sucht übrigens immer noch seinen Schlüssel. Der Kellermeister bleibt bei seinem Geschenk-Urteil.';
  $('bonusResultTitle').focus();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

$('start').addEventListener('click', start);
$('confirm').addEventListener('click', pruefen);
$('next').addEventListener('click', weiter);
$('flip').addEventListener('click', muenzeWerfen);
$('again').addEventListener('click', start);
$('bonusStart').addEventListener('click', startBonus);
$('againBonus').addEventListener('click', start);
