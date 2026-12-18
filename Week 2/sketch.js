let auto_1 = 200
let auto_2 = 0
let auto_3 = -200
let auto_4 = -500

let wolk1_deel1 = 690
let wolk1_deel2 = 650
let wolk1_deel3 = 612.5

let wolk2_deel1 = 322.5
let wolk2_deel2 = 360
let wolk2_deel3 = 400

let wolk3_deel1 = 422.5
let wolk3_deel2 = 460
let wolk3_deel3 = 500

let stoplicht_kleur = "groen"

let boom1_blad1 = 45
let boom1_blad2 = 45
let boom1_blad3 = 45
let boom1_blad4 = 45


let Zon_bal1 = 75
let Zon_bal2_GrootKlein = 100
let Zon_bal3_GrootKlein = 55

let sunIncreasing = false;
let sunIncreasing2 = false;

function keyPressed() {
  // Code to run.
  console.log("key is pressed")
  if (stoplicht_kleur == "groen") {
    stoplicht_kleur = "oranje"
    return
  }
  if (stoplicht_kleur == "oranje") {
    stoplicht_kleur = "rood"
    return
  }
  if (stoplicht_kleur == "rood") {
    stoplicht_kleur = "groen"
    return
  }
}

function setup() {
  createCanvas(800, 600);
}


function draw() {
  //background.
  strokeWeight(0)
  fill(135, 206, 235);
  rect(0, 0, 800, 600);
  fill(0, 100, 0);
  rect(0, 500, 800, 7.5);
  fill(34, 139, 34)
  rect(0, 507.5, 800, 7.5)
  fill("gray")
  rect(0, 515, 800, 85)
  fill(220, 220, 220)
  rect(-1, 557.5, 60, 10, 10)
  rect(120, 557.5, 100, 10, 10)
  rect(280, 557.5, 100, 10, 10)
  rect(440, 557.5, 100, 10, 10)
  rect(600, 557.5, 100, 10, 10)
  rect(780, 557.5, 100, 10, 10)
  strokeWeight(1)
  fill(52, 52, 52)
  triangle(25, 500, 400, 50, 775, 500)
  fill(81, 72, 79)
  triangle(350, 500, 600, 100, 800, 500)
  fill(85, 85, 85)
  triangle(200, 500, 400, 150, 600, 500)
  fill("gray")
  triangle(100, 500, 250, 300, 400, 500)
  triangle(550, 500, 750, 350, 850, 500)

  //Zon
  strokeWeight(0)
  fill(255, 196, 12, 100)
  circle(Zon_bal1, 75, Zon_bal2_GrootKlein)
  fill(255, 159, 0, 100)
  circle(Zon_bal1, 75, Zon_bal3_GrootKlein)
  //Zon bal 2
  console.log(Zon_bal2_GrootKlein)
  if (Zon_bal2_GrootKlein > 101) { sunIncreasing = false }
  if (sunIncreasing == false) {
    Zon_bal2_GrootKlein = Zon_bal2_GrootKlein - 1;
  }
  if (Zon_bal2_GrootKlein < 55) { sunIncreasing = true }
  if (sunIncreasing == true) {
    Zon_bal2_GrootKlein = Zon_bal2_GrootKlein + 1
  }
  //Zon bal 3
  if (Zon_bal3_GrootKlein > 101) { sunIncreasing2 = false }
  if (sunIncreasing2 == false) {
    Zon_bal3_GrootKlein = Zon_bal3_GrootKlein - 1;
  }
  if (Zon_bal3_GrootKlein < 55) { sunIncreasing2 = true }
  if (sunIncreasing2 == true) {
    Zon_bal3_GrootKlein = Zon_bal3_GrootKlein + 1
  }

  if (Zon_bal1 > 900) { Zon_bal1 = -50 }

  fill(255, 255, 0)
  circle(Zon_bal1, 75, 57)
  Zon_bal1 = Zon_bal1 + 0.5

  //wolk 1
  strokeWeight(0)
  fill(211, 211, 211)
  circle(wolk1_deel1, 100, 50)
  circle(wolk1_deel2, 95, 65)
  circle(wolk1_deel3, 85, 50)
  fill("white")
  circle(wolk1_deel1, 105, 50)
  circle(wolk1_deel2, 100, 65)
  circle(wolk1_deel3, 90, 50)
  //wolk 1 bewegen
  wolk1_deel1 = wolk1_deel1 - 2
  wolk1_deel2 = wolk1_deel2 - 2
  wolk1_deel3 = wolk1_deel3 - 2
  if (wolk1_deel1 < -50) { wolk1_deel1 = 875.5; wolk1_deel2 = 840; wolk1_deel3 = 800 }

  //wolk 2
  fill(211, 211, 211)
  circle(wolk2_deel3, 50, 50)
  circle(wolk2_deel2, 45, 65)
  circle(wolk2_deel1, 35, 50)
  fill("white")
  circle(wolk2_deel3, 55, 50)
  circle(wolk2_deel2, 50, 65)
  circle(wolk2_deel1, 40, 50)
  //wolk 2 bewegen
  wolk2_deel1 = wolk2_deel1 - 1
  wolk2_deel2 = wolk2_deel2 - 1
  wolk2_deel3 = wolk2_deel3 - 1
  if (wolk2_deel3 < -50) { wolk2_deel3 = 875.5; wolk2_deel2 = 840; wolk2_deel1 = 800 }

  //wolk 3
  fill(211, 211, 211)
  circle(wolk3_deel3, 200, 50)
  circle(wolk3_deel2, 195, 65)
  circle(wolk3_deel1, 185, 50)
  fill("white")
  circle(wolk3_deel3, 205, 50)
  circle(wolk3_deel2, 200, 65)
  circle(wolk3_deel1, 190, 50)
  //wolk 3 bewegen
  wolk3_deel1 = wolk3_deel1 - 0.5;
  wolk3_deel2 = wolk3_deel2 - 0.5;
  wolk3_deel3 = wolk3_deel3 - 0.5;
  if (wolk3_deel3 < -50) { wolk3_deel3 = 875.5; wolk3_deel2 = 840; wolk3_deel1 = 800 }

  //Boom 1
  fill(150, 75, 0)
  rect(35, 400, 20, 110)
  fill(34, 139, 34)
  circle(boom1_blad1, 400, 85)
  fill(0, 100, 0)
  circle(boom1_blad2, 400, 85)
  fill(0, 66, 37)
  circle(boom1_blad3, 400, 85)
  fill(25, 89, 5)
  circle(boom1_blad4, 400, 85)

  //Boom 2
  fill(150, 75, 0)
  rect(130, 400, 20, 110)
  fill(34, 139, 34)
  circle(140, 400, 85)

  //Boom 3
  fill(150, 75, 0)
  rect(225, 400, 20, 110)
  fill(34, 139, 34)
  circle(235, 400, 85)

  //Boom 5
  fill(150, 75, 0)
  rect(415, 400, 20, 110)
  fill(34, 139, 34)
  circle(425, 400, 85)


  //stoplicht
  fill(52, 52, 52)
  rect(600, 350, 50, 100)
  rect(620.5, 450, 10, 50)

  if (stoplicht_kleur == "rood") {
    fill("red")
    circle(625, 365, 25)
    if (auto_1 < 500) {
      auto_1 = auto_1 + 7
    };
    if (auto_2 < 500) {
      auto_2 = auto_2 + 3
    };
    if (auto_3 < 360) {
      auto_3 = auto_3 + 3
    };
    if (auto_4 < 220) { auto_4 = auto_4 + 3 };


  }


  if (stoplicht_kleur == "oranje"

  ) {
    fill("orange")

    circle(625, 400, 25)
    if (auto_1 >
      500) {
      auto_1 = auto_1 + 3
    }
    else {
      auto_1 = auto_1 + 7
    }
    if (auto_2 > 400) {
      auto_2 = auto_2 + 1
    }
    else {
      auto_2 = auto_2 + 3
    }
    if (auto_3 > 260) {
      auto_3 = auto_3 + 1
    }

    else { auto_3 = auto_3 + 3 }

    if (auto_4 > 120

    ) { auto_4 = auto_4 + 1 }
    else { auto_4 = auto_4 + 3 }

  }


  if (stoplicht_kleur == "groen") {
    fill("green")
    circle(625, 435, 25)
    //auto 1
    auto_1 = auto_1 + 7;

    //auto 2
    auto_2 = auto_2 + 3;
    //auto 3
    auto_3 = auto_3 + 3;
    //auto 4
    auto_4 = auto_4 + 3;
  }
  //auto 1 groen
  strokeWeight(0)
  fill(152, 251, 152)
  rect(auto_1, 460, 100, 40)
  triangle(auto_1 + 100, 500, auto_1 + 100, 475, auto_1 + 125, 500)
  rect(auto_1, 500, 125, 30)
  fill(50, 50, 50)
  circle(auto_1 + 20, 525, 40)
  circle(auto_1 + 90, 525, 40)
  //auto bewegen.
4

  //auto 2 blauw.
  strokeWeight(0)
  fill(47, 134, 201)
  rect(auto_2, 505, 100, 40)
  triangle(auto_2 + 100, 545, auto_2 + 100, 525, auto_2 + 125, 545)
  rect(auto_2, 545, 125, 30)
  fill(50, 50, 50)
  circle(auto_2 + 20, 570, 40)
  circle(auto_2 + 95, 570, 40)
  //auto bewegen.
  if (auto_2 > 800) { auto_2 = -125; }

  //auto 3 rood.
  fill(255, 0, 0)
  rect(auto_3, 505, 100, 40)
  triangle(auto_3 + 100, 545, auto_3 + 100, 525, auto_3 + 125, 545)
  rect(auto_3, 545, 125, 30)
  fill(50, 50, 50)
  circle(auto_3 + 20, 570, 40)
  circle(auto_3 + 95, 570, 40)
  //auto bewegen
  if (auto_3 > 800) { auto_3 = -125; }

  //auto 4 oranje
  fill(255, 163, 67)
  rect(auto_4, 505, 100, 40)
  triangle(auto_4 + 100, 545, auto_4 + 100, 525, auto_4 + 125, 545)
  rect(auto_4, 545, 125, 30)
  fill(50, 50, 50)
  circle(auto_4 + 20, 570, 40)
  circle(auto_4 + 95, 570, 40)
  if (auto_4 > 800) { auto_4 = -125; }

  //Boom 4
  fill(150, 75, 0)
  rect(320, 500, 20, 110)
  fill(34, 139, 34)
  circle(330, 500, 85)











}