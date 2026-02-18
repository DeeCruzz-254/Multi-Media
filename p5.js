/* SPC 2208 CAT 1 – Samuel Mbugua
   Responsive Multimedia System with p5.js
*/

let myMovie, myMusic, xPos = 0;
let showIcon = false;
let iconTimer = 0;

function preload() {
  myMusic = loadSound('Joel Lwaga - Olodumare (Official Lyric Video).mp3');
  myMovie = createVideo(['The_Originals_360P_S05_EP01.mp4']);
}

function setup() {
  let container = document.getElementById('canvas-parent');
  let w = container.offsetWidth;
  let canvas = createCanvas(w, w * 0.5625); // 16:9 ratio
  canvas.parent('canvas-parent');

  myMovie.hide();
  myMovie.loop();
}

function windowResized() {
  let container = document.getElementById('canvas-parent');
  resizeCanvas(container.offsetWidth, container.offsetWidth * 0.5625);
}

function draw() {
  background(0);

  // Draw video filling the canvas
  if (myMovie) image(myMovie, 0, 0, width, height);

  // Animated progress bar
  fill(37, 99, 255, 220);
  noStroke();
  rect(xPos, height - 6, width * 0.18, 4, 3);
  xPos += 5;
  if (xPos > width) xPos = -(width * 0.18);

  // Subtle top edge glow line
  let t = frameCount * 0.02;
  for (let i = 0; i < 3; i++) {
    let alpha = map(i, 0, 3, 180, 40);
    stroke(0, 212, 255, alpha);
    strokeWeight(i === 0 ? 2 : 1);
    line(0, i * 2, width, i * 2);
  }
  noStroke();

  // Play/Pause icon overlay
  if (showIcon && millis() < iconTimer) {
    drawIcon();
  }
}

function drawIcon() {
  let cx = width / 2, cy = height / 2;
  // Backdrop circle
  fill(0, 0, 0, 160);
  noStroke();
  circle(cx, cy, 70);
  // Border ring
  stroke(0, 212, 255, 200);
  strokeWeight(2);
  noFill();
  circle(cx, cy, 70);
  noStroke();
  // Icon shape
  fill(255);
  if (myMovie.elt.paused) {
    // Pause bars
    rect(cx - 13, cy - 14, 9, 28, 2);
    rect(cx + 4, cy - 14, 9, 28, 2);
  } else {
    // Play triangle
    triangle(cx - 8, cy - 16, cx - 8, cy + 16, cx + 18, cy);
  }
}

function toggleVideo() {
  if (myMovie.elt.paused) { myMovie.play(); }
  else { myMovie.pause(); }
  showIcon = true;
  iconTimer = millis() + 900;
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    toggleVideo();
  }
}

function keyPressed() {
  if (key === 'p' || key === 'P') toggleVideo();
}
