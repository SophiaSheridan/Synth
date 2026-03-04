let angle = 0;
let osc;
let started = false;

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  background(3, 5, 10);

  // synth
  osc = new p5.Oscillator('sine');
}

function draw() {

  // Ghost trail background
  background(3, 5, 10, 25);

  // Drifting unstable centre
  translate(
    width / 2 + 40 * sin(frameCount * 0.2),
    height / 2 + 40 * cos(frameCount * 0.15)
  );

  let layers = 4;

  for (let j = 0; j < layers; j++) {

    push();
    rotate(angle * (0.2 + j * 0.1));

    let step = random(8, 18);

    for (let i = 0; i < 360; i += step) {

      push();
      rotate(i);

      // Organic interference
      let noiseOffset = noise(i * 0.05, frameCount * 0.02);
      let radius = 100 + j * 30 + 60 * noiseOffset;

      stroke(random(100, 255), random(100, 255), random(150, 255), 80);
      strokeWeight(random(0.5, 2));

      line(0, 0, radius, 0);

      pop();
    }

    pop();
  }

  angle += 0.15;

  // Mouse after click
  if (started) {

    // Pitch left to right
    let freq = map(mouseX, 0, width, 80, 900);

    // Volume from bottom to top
    let volume = map(mouseY, height, 0, 0, 0.3);

    osc.freq(freq);
    osc.amp(volume, 0.1);
  }
}


function mousePressed() {
  if (!started) {
    userStartAudio();
    osc.start();
    started = true;
  }
}