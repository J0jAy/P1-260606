let x = []
let y = []
let speedX = []
let speedY = []
let size = []
let shape = []
let colors = []

let started = false

function setup() {
  createCanvas(1000, 800)
  background(0)

  // kleuren
  for (let i = 0; i < 10; i++) {
    colors.push(color(random(255), random(255), random(255)))
  }
}

function draw() {
  background(0)

  if (started == false) {
    return
  }

  for (let i = 0; i < 100; i++) {

    // beweging
    x[i] = x[i] + speedX[i]
    y[i] = y[i] + speedY[i]

    // Als buiten beeld
    if (x[i] < 0) {
      x[i] = width
    }

    if (x[i] > width) {
      x[i] = 0
    }

    if (y[i] < 0) {
      y[i] = height
    }

    if (y[i] > height) {
      y[i] = 0
    }

    // kleur
    let kleur = random(colors)

    stroke(kleur)
    fill(kleur)
    strokeWeight(2)

    // lijn
    if (shape[i] == 0) {
      line(
        x[i],
        y[i],
        x[i] + 30,
        y[i]
      )
    }

    // cirkel
    if (shape[i] == 1) {
      ellipse(
        x[i],
        y[i],
        size[i],
        size[i]
      )
    }
  }
}

function keyPressed() {

  if (keyCode == BACKSPACE) {

    // alles leegmaken
    x = []
    y = []
    speedX = []
    speedY = []
    size = []
    shape = []

    // nieuwe vormen
    for (let i = 0; i < 100; i++) {
      x.push(random(width))
      y.push(random(height))
      speedX.push(random(-2, 2))
      speedY.push(random(-2, 2))
      size.push(random(5, 20))
      shape.push(int(random(2)))
    }

    started = true
  }
}