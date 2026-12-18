let honger = 0;
let energie = 100;
let geluk = 100;
let gezondheid = 100;

let slaap = false;
let dood = false;
let voerTeller = 0;

let spelenNu = false;
let speelTijd = 0;

// Afbeeldingen
let neutraalAfbeelding;
let blijAfbeelding;
let slaapAfbeelding;
let droevigAfbeelding;
let boosAfbeelding;
let spelenAfbeelding1;
let spelenAfbeelding2;
let huidigeSpeelAfbeelding;
let doodAfbeelding;
let ziekAfbeelding;

let voerKnop, speelKnop, slaapKnop, schoonmaakKnop, resetKnop;

function preload() {
  neutraalAfbeelding = loadImage("assets/neutraal.png");
  blijAfbeelding = loadImage("assets/blij.png");
  slaapAfbeelding = loadImage("assets/slapen.png");
  droevigAfbeelding = loadImage("assets/droevig.png");
  boosAfbeelding = loadImage("assets/boos.png");
  spelenAfbeelding1 = loadImage("assets/spelen1.png");
  spelenAfbeelding2 = loadImage("assets/spelen2.png");
  ziekAfbeelding = loadImage("assets/ziek.png");
  doodAfbeelding = loadImage("assets/dood.png");
}

function setup() {
  createCanvas(800, 600);

  loadState();

  // Buttons
  voerKnop = createButton("Voeden");
  voerKnop.position(50, 520);
  voerKnop.mousePressed(function () {
    voeden();
    saveState();
  });

  speelKnop = createButton("Spelen");
  speelKnop.position(150, 520);
  speelKnop.mousePressed(function () {
    spelen();
    saveState();
  });

  slaapKnop = createButton("Slapen");
  slaapKnop.position(250, 520);

  if (slaap == true) {
    slaapKnop.html("Wakker worden");
  } else {
    slaapKnop.html("Slapen");
  }

  slaapKnop.mousePressed(function () {
    slapen();
    saveState();
  });

  schoonmaakKnop = createButton("Schoonmaken");
  schoonmaakKnop.position(350, 520);
  schoonmaakKnop.mousePressed(function () {
    schoonmaken();
    saveState();
  });

  resetKnop = createButton("Resetten");
  resetKnop.position(480, 520);
  resetKnop.mousePressed(clearState);
}

function draw() {
  background(220, 240, 255);

  // Statistieken
  if (dood == false) {
    honger = honger + 0.01;
    geluk = geluk - 0.02;

    if (slaap == false) {
      energie = energie - 0.0002;
    } else {
      energie = energie + 0.02;
      honger = honger + 0.025;
    }

    // Gezondheid
    if (honger >= 100) {
      gezondheid = gezondheid - 0.06;
    }

    if (energie <= 0) {
      gezondheid = gezondheid - 0.06;
    }

    if (geluk <= 0) {
      gezondheid = gezondheid - 0.06;
    }

    // Speelafbeelding
    if (spelenNu == true) {
      speelTijd = speelTijd + 1;

      if (speelTijd >= 120) {
        spelenNu = false;
      }
    }

    if (honger > 100) {
      honger = 100;
    }
    if (honger < 0) {
      honger = 0;
    }

    if (energie > 100) {
      energie = 100;
    }
    if (energie < 0) {
      energie = 0;
    }

    if (geluk > 100) {
      geluk = 100;
    }
    if (geluk < 0) {
      geluk = 0;
    }

    if (gezondheid > 100) {
      gezondheid = 100;
    }
    if (gezondheid < 0) {
      gezondheid = 0;
    }

    // Huisdier gaat dood bij 0 gezondheid
    if (gezondheid <= 0) {
      gezondheid = 0;
      dood = true;
      slaap = false;
      spelenNu = false;
      saveState();
    }
  }

  // Standaardafbeelding
  let huidigeAfbeelding = neutraalAfbeelding;

  // Juiste afbeelding kiezen
  if (dood == true) {
    huidigeAfbeelding = doodAfbeelding;
  } else if (slaap == true) {
    huidigeAfbeelding = slaapAfbeelding;
  } else if (spelenNu == true) {
    huidigeAfbeelding = huidigeSpeelAfbeelding;
  } else if (gezondheid <= 40) {
    huidigeAfbeelding = ziekAfbeelding;
  } else if (honger >= 80) {
    huidigeAfbeelding = boosAfbeelding;
  } else if (geluk <= 30) {
    huidigeAfbeelding = droevigAfbeelding;
  } else if (geluk >= 80) {
    huidigeAfbeelding = blijAfbeelding;
  }

  // Huisdier tekenen
  image(huidigeAfbeelding, 400, 100, 250, 250);

  // Statistieken
  textSize(14);
  fill(40);

  let namen = ["Honger", "Energie", "Geluk", "Gezondheid"];
  let waarden = [honger, energie, geluk, gezondheid];

  //Statistieken
  for (let i = 0; i < 4; i++) {
    text(namen[i] + ": " + floor(waarden[i]), 20, 80 + i * 35);

    // Achtergrond van het balkje
    fill(255);
    rect(120, 66 + i * 35, 120, 12);

    // Kleur van het balkje
    if (waarden[i] > 60) {
      fill(70, 190, 100);
    } else if (waarden[i] > 30) {
      fill(255, 180, 50);
    } else {
      fill(230, 70, 70);
    }

    // Balkje tekenen
    rect(120, 66 + i * 35, waarden[i] * 1.2, 12);

    fill(40);
  }
}

// Functies knoppen.

function voeden() {
  if (dood == false && slaap == false) {
    voerTeller = voerTeller + 1;

    honger = honger - 20;
    energie = energie + 10;

    // Te vaak voeren verlaagt gezondheid
    if (voerTeller > 3) {
      gezondheid = gezondheid - 10;
    }

    // Waarden begrenzen
    if (honger < 0) {
      honger = 0;
    }
    if (energie > 100) {
      energie = 100;
    }
    if (gezondheid <= 0) {
      gezondheid = 0;
      dood = true;
    }
  }
}

function spelen() {
  if (dood == false && slaap == false && energie >= 10) {
    geluk = geluk + 15;
    energie = energie - 10;
    honger = honger + 10;

    if (geluk > 100) {
      geluk = 100;
    }

    // Willekeurig een van de twee afbeeldingen kiezen
    let keuze = floor(random(2));

    if (keuze == 0) {
      huidigeSpeelAfbeelding = spelenAfbeelding1;
    } else {
      huidigeSpeelAfbeelding = spelenAfbeelding2;
    }

    // Speelafbeelding tijdelijk tonen
    spelenNu = true;
    speelTijd = 0;
  }
}

function slapen() {
  if (dood == false) {
    if (slaap == false) {
      slaap = true;
      slaapKnop.html("Wakker worden");
    } else {
      slaap = false;
      slaapKnop.html("Slapen");
    }
  }
}

function schoonmaken() {
  if (dood == false) {
    gezondheid = gezondheid + 20;
    geluk = geluk - 5;

    if (gezondheid > 100) {
      gezondheid = 100;
    }

    if (geluk > 100) {
      geluk = 100;
    }
  }
}

//Code opslaan bij elke knopdruk
function saveState() {
  storeItem("honger", honger);
  storeItem("energie", energie);
  storeItem("geluk", geluk);
  storeItem("gezondheid", gezondheid);

  storeItem("slaap", slaap);
  storeItem("dood", dood);
  storeItem("voerTeller", voerTeller);

  storeItem("spelenNu", spelenNu);
  storeItem("speelTijd", speelTijd);

  if (huidigeSpeelAfbeelding == spelenAfbeelding1) {
    storeItem("speelAfbeelding", 1);
  } else if (huidigeSpeelAfbeelding == spelenAfbeelding2) {
    storeItem("speelAfbeelding", 2);
  }
}

//Statistieken laden bij reload
function loadState() {
  let opgeslagenHonger = getItem("honger");
  let opgeslagenEnergie = getItem("energie");
  let opgeslagenGeluk = getItem("geluk");
  let opgeslagenGezondheid = getItem("gezondheid");

  let opgeslagenSlaap = getItem("slaap");
  let opgeslagenDood = getItem("dood");
  let opgeslagenVoerTeller = getItem("voerTeller");

  if(opgeslagenHonger != null)
  {
    honger = opgeslagenHonger;
  }

  if(opgeslagenEnergie != null)
  {
    energie = opgeslagenEnergie;
  }
    if(opgeslagenGeluk != null)
  {
    geluk = opgeslagenGeluk;
  }
    if(opgeslagenGezondheid != null)
  {
    gezondheid = opgeslagenGezondheid;
  }
    if(opgeslagenSlaap != null)
  {
    slaap = opgeslagenSlaap;
  }
    if(opgeslagenDood != null)
  {
    dood = opgeslagenDood;
  }
    if(opgeslagenVoerTeller != null)
  {
    voerTeller = opgeslagenVoerTeller;
  }
}

//Reset
function clearState() {
  removeItem("honger");
  removeItem("energie");
  removeItem("geluk");
  removeItem("gezondheid");

  removeItem("slaap");
  removeItem("dood");
  removeItem("voerTeller");



  honger = 0;
  energie = 100;
  geluk = 100;
  gezondheid = 100;

  slaap = false;
  dood = false;
  voerTeller = 0;
slaapKnop.html("Slapen");
}