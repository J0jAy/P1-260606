let hokje1 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje2 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje3 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje4 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje5 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje6 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje7 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje8 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.
let hokje9 = 1 // 1 = vrij hokje, 2 = rood, 3 = blauw.

let Playerturn = 1 //1 = rood, 2 = blauw.

let P1Win = false
let P2Win = false
let Draw = false

let font;

let bgTimer = 0;
let bgSwitchTime = 250; //3 sec
let isTransitioning = false;

let percentage =0;
let bgColor = "red"

async function setup() {
  createCanvas(1000, 1000);
  font = await loadFont('assets/Lavarock.otf')
}

function startBGTransition() {
  isTransitioning = true;
  bgTimer = 0;
}


function updateBGTransition() {
  if (isTransitioning == true) {
    bgTimer = bgTimer + deltaTime;

    percentage = bgTimer / bgSwitchTime;

    
    
    if (Playerturn == 1) {
      //van blauw naar rood
      bgColor = lerpColor(color(0,0,200), color(200, 0,0), percentage);
    }
    else if (Playerturn == 2) {
      //van rood naar blauw
      bgColor = lerpColor(color(200,0,0), color(0, 0,200), percentage);
    }
    
    if(percentage > 1)
    {
      percentage = 1;
      isTransitioning = false;
    }
  }
  else
  {
    if(Playerturn == 1)
    {
      bgColor = color(200,0,0);
    }
    else if(Playerturn == 2)
    {
      bgColor = color(0, 0, 200);
    }
  }
}

function draw() {


  updateBGTransition();

  // let bgColor = color("grey");
  // if (Playerturn == 1) {
  //   bgColor = color(200, 0, 0);
  // }
  // else if (Playerturn == 2) {
  //   bgColor = color(0, 0, 200);
  // }

  background(bgColor);

  strokeWeight(0)
  fill('grey')

  //hokje 1
  if (hokje1 == 1) {
    rect(100, 150, 200, 200, 25)
  }
  if (hokje1 == 2) {
    fill("red")
    rect(100, 150, 200, 200, 25)
  }
  if (hokje1 == 3) {
    fill("blue")
    rect(100, 150, 200, 200, 25)
  }

  //hokje2
  if (hokje2 == 1) {
    fill("grey")
    rect(375, 150, 200, 200, 25)
  }
  if (hokje2 == 2) {
    fill("red")
    rect(375, 150, 200, 200, 25)
  }
  if (hokje2 == 3) {
    fill("blue")
    rect(375, 150, 200, 200, 25)
  }

  //hokje 3
  if (hokje3 == 1) {
    fill("grey")
    rect(650, 150, 200, 200, 25)
  }
  if (hokje3 == 2) {
    fill("red")
    rect(650, 150, 200, 200, 25)
  }
  if (hokje3 == 3) {
    fill("blue")
    rect(650, 150, 200, 200, 25)
  }

  //hokje 4
  if (hokje4 == 1) {
    fill("grey")
    rect(100, 400, 200, 200, 25)
  }
  if (hokje4 == 2) {
    fill("red")
    rect(100, 400, 200, 200, 25)
  }
  if (hokje4 == 3) {
    fill("blue")
    rect(100, 400, 200, 200, 25)
  }

  //hokje 5
  if (hokje5 == 1) {
    fill("grey")
    rect(375, 400, 200, 200, 25)
  }
  if (hokje5 == 2) {
    fill("red")
    rect(375, 400, 200, 200, 25)
  }
  if (hokje5 == 3) {
    fill("blue")
    rect(375, 400, 200, 200, 25)
  }

  //hokje 6
  if (hokje6 == 1) {
    fill("grey")
    rect(650, 400, 200, 200, 25)
  }
  if (hokje6 == 2) {
    fill("red")
    rect(650, 400, 200, 200, 25)
  }
  if (hokje6 == 3) {
    fill("blue")
    rect(650, 400, 200, 200, 25)
  }

  //hokje 7
  if (hokje7 == 1) {
    fill("grey")
    rect(100, 650, 200, 200, 25)
  }
  if (hokje7 == 2) {
    fill("red")
    rect(100, 650, 200, 200, 25)
  }
  if (hokje7 == 3) {
    fill("blue")
    rect(100, 650, 200, 200, 25)
  }

  //hokje 8
  if (hokje8 == 1) {
    fill("grey")
    rect(375, 650, 200, 200, 25)
  }
  if (hokje8 == 2) {
    fill("red")
    rect(375, 650, 200, 200, 25)
  }
  if (hokje8 == 3) {
    fill("blue")
    rect(375, 650, 200, 200, 25)
  }
  //hokje 9

  if (hokje9 == 1) {
    fill("grey")
    rect(650, 650, 200, 200, 25)
  }
  if (hokje9 == 2) {
    fill("red")
    rect(650, 650, 200, 200, 25)
  }
  if (hokje9 == 3) {
    fill("blue")
    rect(650, 650, 200, 200, 25)
  }



  //P1 win
  if (hokje1 == 2 && hokje2 == 2 && hokje3 == 2) { P1Win = true }
  if (hokje4 == 2 && hokje5 == 2 && hokje6 == 2) { P1Win = true }
  if (hokje7 == 2 && hokje8 == 2 && hokje9 == 2) { P1Win = true }
  if (hokje1 == 2 && hokje5 == 2 && hokje9 == 2) { P1Win = true }
  if (hokje3 == 2 && hokje5 == 2 && hokje7 == 2) { P1Win = true }
  if (hokje1 == 2 && hokje4 == 2 && hokje7 == 2) { P1Win = true }
  if (hokje2 == 2 && hokje5 == 2 && hokje8 == 2) { P1Win = true }
  if (hokje3 == 2 && hokje6 == 2 && hokje9 == 2) { P1Win = true }

  //P2 win
  if (hokje1 == 3 && hokje2 == 3 && hokje3 == 3) { P2Win = true }
  if (hokje4 == 3 && hokje5 == 3 && hokje6 == 3) { P2Win = true }
  if (hokje7 == 3 && hokje8 == 3 && hokje9 == 3) { P2Win = true }
  if (hokje1 == 3 && hokje5 == 3 && hokje9 == 3) { P2Win = true }
  if (hokje3 == 3 && hokje5 == 3 && hokje7 == 3) { P2Win = true }
  if (hokje1 == 3 && hokje4 == 3 && hokje7 == 3) { P2Win = true }
  if (hokje2 == 3 && hokje5 == 3 && hokje8 == 3) { P2Win = true }
  if (hokje3 == 3 && hokje6 == 3 && hokje9 == 3) { P2Win = true }
  
  //Draw.
  if (hokje1 != 1 && hokje2 != 1 && hokje3 != 1 && hokje4 != 1 && hokje5 != 1 && hokje6 != 1 && hokje7 != 1 && hokje8 != 1 && hokje9 != 1 && P1Win == false && P2Win == false){
    Draw = true

  }




  if (P1Win == true) {
    textSize(80)
    textFont(font)
    fill(124, 10, 2)
    text("Player 1 wins", 300, 90)
    text("Retry", 400, 950)
  }


  if (P2Win == true) {
    textSize(80)
    textFont(font)
    fill(0, 0, 96)
    text("Player 2 wins", 300, 90)
    text("Retry", 400, 950)
  }
 
  if (Draw == true) {
    textSize(80)
    textFont(font)
    fill('black')
    text("Draw", 300, 90)
    text("Retry", 400, 950)
}



}












function mouseClicked() {
  if (P1Win == true || P2Win || Draw == true && mouseY > 870 && mouseY < 950 && mouseX > 400 && mouseX < 480) {
    hokje1 = 1
    hokje2 = 1
    hokje3 = 1
    hokje4 = 1
    hokje5 = 1
    hokje6 = 1
    hokje7 = 1
    hokje8 = 1
    hokje9 = 1
    P1Win = false
    P2Win = false
    Draw = false
  }

  if (P1Win == true || P2Win == true || Draw == true) {
    return;
  }


  //Hokje 1
  if (mouseY > 150 && mouseY < 350 && mouseX > 100 && mouseX < 300 && Playerturn == 1 && hokje1 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje1 = 2
    startBGTransition();
  }
  else if (mouseY > 150 && mouseY < 350 && mouseX > 100 && mouseX < 300 && Playerturn == 2 && hokje1 == 1) {
    console.log("clicked")
    Playerturn = 1
    hokje1 = 3
    startBGTransition();
  }
  //hokje 2
  if (mouseY > 150 && mouseY < 350 && mouseX > 375 & mouseX < 575 && Playerturn == 1 && hokje2 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje2 = 2
    startBGTransition();
  }
  else if (mouseY > 150 && mouseY < 350 && mouseX > 375 & mouseX < 575 && Playerturn == 2 && hokje2 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje2 = 3
    startBGTransition();
  }
  //hokje 3
  if (mouseY > 150 && mouseY < 350 && mouseX > 650 & mouseX < 850 && Playerturn == 1 && hokje3 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje3 = 2
    startBGTransition();
  }
  else if (mouseY > 150 && mouseY < 350 && mouseX > 650 & mouseX < 850 && Playerturn == 2 && hokje3 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje3 = 3
    startBGTransition();
  }
  //hokje 4
  if (mouseY > 400 && mouseY < 600 && mouseX > 100 & mouseX < 300 && Playerturn == 1 && hokje4 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje4 = 2
    startBGTransition();
  }
  else if (mouseY > 400 && mouseY < 600 && mouseX > 100 & mouseX < 300 && Playerturn == 2 && hokje4 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje4 = 3
    startBGTransition();
  }

  //hokje 5
  if (mouseY > 400 && mouseY < 600 && mouseX > 375 & mouseX < 575 && Playerturn == 1 && hokje5 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje5 = 2
    startBGTransition();
  }
  else if (mouseY > 400 && mouseY < 600 && mouseX > 375 & mouseX < 575 && Playerturn == 2 && hokje5 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje5 = 3
    startBGTransition();
  }
  //hokje 6
  if (mouseY > 400 && mouseY < 600 && mouseX > 650 & mouseX < 850 && Playerturn == 1 && hokje6 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje6 = 2
    startBGTransition();
  }
  else if (mouseY > 400 && mouseY < 600 && mouseX > 650 & mouseX < 850 && Playerturn == 2 && hokje6 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje6 = 3
    startBGTransition();
  }
  //hokje7
  if (mouseY > 650 && mouseY < 850 && mouseX > 100 & mouseX < 300 && Playerturn == 1 && hokje7 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje7 = 2
    startBGTransition();
  }
  else if (mouseY > 650 && mouseY < 850 && mouseX > 100 & mouseX < 300 && Playerturn == 2 && hokje7 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje7 = 3
    startBGTransition();
  }
  //hokje 8
  if (mouseY > 650 && mouseY < 850 && mouseX > 375 & mouseX < 575 && Playerturn == 1 && hokje8 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje8 = 2
    startBGTransition();
  }
  else if (mouseY > 650 && mouseY < 850 && mouseX > 375 & mouseX < 575 && Playerturn == 2 && hokje8 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje8 = 3
    startBGTransition();
  }
  //hokje 9
  if (mouseY > 650 && mouseY < 850 && mouseX > 650 & mouseX < 850 && Playerturn == 1 && hokje9 == 1) {
    console.log("clicked.")
    Playerturn = 2
    hokje9 = 2
    startBGTransition();
  }
  else if (mouseY > 650 && mouseY < 850 && mouseX > 650 & mouseX < 850 && Playerturn == 2 && hokje9 == 1) {
    console.log("clicked.")
    Playerturn = 1
    hokje9 = 3
    startBGTransition();
  };






}

