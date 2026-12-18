
let font; // Tekst font

let vragen = [];
let actieve_vraag = -1;

let start_quiz;

// Antwoordknoppen
let vraag_1_antwoord1;
let vraag_1_antwoord2;
let vraag_1_antwoord3;
let vraag_1_antwoord4;

let antwoord_knoppen = [];
let huidige_antwoorden = [];

let Score = 0;

// Sterren
let sterren = [];

// Extra variabelen
let feedback_actief = false;
let feedback_tijd = 0;
let quiz_klaar = false;


// Alle quizvragen
let vragen_bank = [

  {
    vraag: "Wie was de eerste mens in de ruimte?",
    antwoorden: [
      { tekst: "Joeri Gagarin", goed: true },
      { tekst: "Neil Armstrong", goed: false },
      { tekst: "Buzz Aldrin", goed: false },
      { tekst: "Alan Shepard", goed: false }
    ]
  },

  {
    vraag: 'Welke planeet noemen we de "rode planeet"?',
    antwoorden: [
      { tekst: "Mars", goed: true },
      { tekst: "Venus", goed: false },
      { tekst: "Jupiter", goed: false },
      { tekst: "Mercurius", goed: false }
    ]
  },

  {
    vraag: "Wat is de grootste planeet in ons zonnestelsel?",
    antwoorden: [
      { tekst: "Jupiter", goed: true },
      { tekst: "Saturnus", goed: false },
      { tekst: "Uranus", goed: false },
      { tekst: "Neptunus", goed: false }
    ]
  },

  {
    vraag: "Hoe heet NASA's beroemde ruimtetelescoop?",
    antwoorden: [
      { tekst: "Hubble Space Telescope", goed: true },
      { tekst: "Kepler Telescope", goed: false },
      { tekst: "James Webb Observatory", goed: false },
      { tekst: "Orion Scope", goed: false }
    ]
  },

  {
    vraag: "Welke missie bracht de eerste mensen op de maan?",
    antwoorden: [
      { tekst: "Apollo 11", goed: true },
      { tekst: "Apollo 9", goed: false },
      { tekst: "Gemini 4", goed: false },
      { tekst: "Luna 2", goed: false }
    ]
  },

  {
    vraag: "Hoe heet het internationale ruimtestation?",
    antwoorden: [
      { tekst: "ISS", goed: true },
      { tekst: "HSS", goed: false },
      { tekst: "SpaceHub", goed: false },
      { tekst: "Orbital One", goed: false }
    ]
  },

  {
    vraag: "Welke planeet heeft de meest opvallende ringen?",
    antwoorden: [
      { tekst: "Saturnus", goed: true },
      { tekst: "Mars", goed: false },
      { tekst: "Venus", goed: false },
      { tekst: "Pluto", goed: false }
    ]
  },

  {
    vraag: "Welke raket gebruikt SpaceX voor bemande vluchten?",
    antwoorden: [
      { tekst: "Falcon 9", goed: true },
      { tekst: "Starfire X", goed: false },
      { tekst: "Dragon Heavy", goed: false },
      { tekst: "Nova 7", goed: false }
    ]
  },

  {
    vraag: "Hoe heet de Marsrover die in 2021 landde?",
    antwoorden: [
      { tekst: "Perseverance", goed: true },
      { tekst: "Discovery", goed: false },
      { tekst: "Pathfinder II", goed: false },
      { tekst: "Horizon Rover", goed: false }
    ]
  },

  {
    vraag: "Hoe noemen we een ster die explodeert?",
    antwoorden: [
      { tekst: "Supernova", goed: true },
      { tekst: "Hyperflare", goed: false },
      { tekst: "Starburst", goed: false },
      { tekst: "Solar Break", goed: false }
    ]
  }

];


async function setup() {

  createCanvas(800, 600);

  // Font laden
  font = await loadFont("assets/SPACE.ttf");

  textFont(font);


  // Sterren maken
  for (let i = 0; i < 100; i++) {

    sterren.push({
      x: random(width),
      y: random(height),
      grootte: random(1, 3),
      opacity: random(50, 255),
      snelheid: random(0.5, 2)
    });

  }


  // Startknop maken
  start_quiz = createButton("Start de Quiz");

  start_quiz.style("font-family", "SPACE");
  start_quiz.style("font-size", "20px");
  start_quiz.style("color", "white");
  start_quiz.style("background-color", "black");
  start_quiz.style("border", "2px solid white");
  start_quiz.style("padding", "12px");

  start_quiz.position(300, 300);

  start_quiz.mousePressed(functie_start_quiz);


  // Antwoordknoppen maken
  vraag_1_antwoord1 = createButton("");
  vraag_1_antwoord2 = createButton("");
  vraag_1_antwoord3 = createButton("");
  vraag_1_antwoord4 = createButton("");

  antwoord_knoppen = [
    vraag_1_antwoord1,
    vraag_1_antwoord2,
    vraag_1_antwoord3,
    vraag_1_antwoord4
  ];


  // Knoppen opmaken
  for (let i = 0; i < 4; i++) {

    antwoord_knoppen[i].style("font-family", "SPACE");
    antwoord_knoppen[i].style("font-size", "16px");
    antwoord_knoppen[i].style("color", "white");
    antwoord_knoppen[i].style("background-color", "black");
    antwoord_knoppen[i].style("border", "2px solid white");
    antwoord_knoppen[i].style("padding", "10px");
    antwoord_knoppen[i].style("width", "300px");
    antwoord_knoppen[i].style("height", "65px");
    antwoord_knoppen[i].style("white-space", "normal");

    antwoord_knoppen[i].hide();

  }


  // Positie van de antwoordknoppen
  vraag_1_antwoord1.position(75, 280);
  vraag_1_antwoord2.position(425, 280);
  vraag_1_antwoord3.position(75, 370);
  vraag_1_antwoord4.position(425, 370);


  // Functies voor de vier antwoordknoppen
  vraag_1_antwoord1.mousePressed(antwoord1_gekozen);
  vraag_1_antwoord2.mousePressed(antwoord2_gekozen);
  vraag_1_antwoord3.mousePressed(antwoord3_gekozen);
  vraag_1_antwoord4.mousePressed(antwoord4_gekozen);

}


// Quiz starten
function functie_start_quiz() {

  Score = 0;

  // Vragen door elkaar zetten
  vragen = shuffle(vragen_bank.slice());

  actieve_vraag = 0;

  feedback_actief = false;
  quiz_klaar = false;

  start_quiz.hide();

  functie_volgende_vraag();

}


// Volgende vraag klaarzetten
function functie_volgende_vraag() {

  // Controleren of alle vragen geweest zijn
  if (actieve_vraag >= vragen.length) {

    quiz_klaar = true;

    for (let i = 0; i < 4; i++) {
      antwoord_knoppen[i].hide();
    }

    start_quiz.html("Speel opnieuw");
    start_quiz.position(300, 440);
    start_quiz.show();

    return;

  }


  // Antwoorden door elkaar zetten
  huidige_antwoorden = shuffle(
    vragen[actieve_vraag].antwoorden.slice()
  );


  // Antwoorden op de knoppen zetten
  for (let i = 0; i < 4; i++) {

    antwoord_knoppen[i].html(
      huidige_antwoorden[i].tekst
    );

    antwoord_knoppen[i].style(
      "background-color",
      "black"
    );

    antwoord_knoppen[i].style(
      "color",
      "white"
    );

    antwoord_knoppen[i].elt.disabled = false;

    antwoord_knoppen[i].show();

  }

  feedback_actief = false;

}


// Antwoord 1 gekozen
function antwoord1_gekozen() {
  controleer_antwoord(0);
}


// Antwoord 2 gekozen
function antwoord2_gekozen() {
  controleer_antwoord(1);
}


// Antwoord 3 gekozen
function antwoord3_gekozen() {
  controleer_antwoord(2);
}


// Antwoord 4 gekozen
function antwoord4_gekozen() {
  controleer_antwoord(3);
}


// Antwoord controleren
function controleer_antwoord(nummer) {

  // Niet meerdere antwoorden tegelijk toestaan
  if (feedback_actief || quiz_klaar) {
    return;
  }

  feedback_actief = true;
  feedback_tijd = millis();


  // Alle knoppen tijdelijk uitschakelen
  for (let i = 0; i < 4; i++) {
    antwoord_knoppen[i].elt.disabled = true;
  }


  // Kijken of het antwoord goed is
  if (huidige_antwoorden[nummer].goed === true) {

    functie_goed_antwoord(nummer);

  } else {

    functie_fout_antwoord(nummer);

  }

}


// Goed antwoord
function functie_goed_antwoord(nummer) {

  Score = Score + 1;

  antwoord_knoppen[nummer].style(
    "background-color",
    "green"
  );

  console.log("Goed antwoord! Score: " + Score);

}


// Fout antwoord
function functie_fout_antwoord(nummer) {

  antwoord_knoppen[nummer].style(
    "background-color",
    "red"
  );

  // Het juiste antwoord groen maken
  for (let i = 0; i < 4; i++) {

    if (huidige_antwoorden[i].goed === true) {

      antwoord_knoppen[i].style(
        "background-color",
        "green"
      );

    }

  }

  console.log("Fout antwoord! Score: " + Score);

}



function draw() {

  // Achtergrond
  background(10, 12, 13);


  // Sterren
  for (let ster of sterren) {

    fill(255, 255, 255, ster.opacity);

    noStroke();

    circle(
      ster.x,
      ster.y,
      ster.grootte
    );

    // Ster laten vervagen
    ster.opacity = ster.opacity - ster.snelheid;

    // Ster opnieuw laten verschijnen
    if (ster.opacity <= 0) {
      ster.opacity = 255;
    }

  }


  // Titel
  if (actieve_vraag === -1) {

    textFont(font);
    textAlign(CENTER, CENTER);

    textSize(50);
    fill(255);

    text(
      "Ruimte Quiz",
      width / 2,
      125
    );

  }


  // Vraag en score laten zien
  if (
    actieve_vraag >= 0 &&
    actieve_vraag < vragen.length
  ) {

    textFont(font);
    textAlign(CENTER, CENTER);
    fill(255);


    // Vraagnummer
    textSize(18);

    text(
      "Vraag " + (actieve_vraag + 1) +
      " van " + vragen.length,
      width / 2,
      75
    );


    // Vraag in het midden van het scherm
    textSize(18);

    text(
      vragen[actieve_vraag].vraag,
      50,
      115,
      width - 100,
      110
    );


    // Score
    textSize(16);

    text(
      "Score: " + Score,
      width / 2,
      475
    );


    // Na een seconde naar de volgende vraag
    if (
      feedback_actief === true &&
      millis() - feedback_tijd > 1000
    ) {

      actieve_vraag = actieve_vraag + 1;

      functie_volgende_vraag();

    }

  }


  // Eindscherm
  if (quiz_klaar === true) {

    textFont(font);
    textAlign(CENTER, CENTER);
    fill(255);

    textSize(40);

    text(
      "Quiz voltooid!",
      width / 2,
      160
    );

    textSize(26);

    text(
      "Je score: " + Score + " / " + vragen.length,
      width / 2,
      240
    );

    textSize(18);

    if (Score === 10) {

      text(
        "Geweldig! Alles goed!",
        width / 2,
        300
      );

    } else if (Score >= 7) {

      text(
        "Goed gedaan, ruimtevaarder!",
        width / 2,
        300
      );

    } else if (Score >= 4) {

      text(
        "Goed geprobeerd! Blijf oefenen!",
        width / 2,
        300
      );

    } else {

      text(
        "Probeer het nog eens!",
        width / 2,
        300
      );

    }

  }


  // Startknop verbergen tijdens de quiz
  if (actieve_vraag >= 0 && quiz_klaar === false) {
    start_quiz.hide();
  }


  // Antwoordknoppen verbergen als er geen vraag is
  if (
    actieve_vraag === -1 ||
    quiz_klaar === true
  ) {

    for (let i = 0; i < 4; i++) {
      antwoord_knoppen[i].hide();
    }

  }

}
