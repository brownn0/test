/*
 * Responsive Neon Rainbow Hand Trails using ml5.js
 */

let handPose;
let video;
let hands = [];
let trails = [];
let hueShift = 0; // For rainbow cycling

function preload() {
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100); // Use HSB for rainbow effect

  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();

  handPose.detectStart(video, gotHands);
  background(0);
}

function draw() {
  // Semi-transparent black background for fading trails
  background(0, 0, 0, 20);

  // Rainbow cycling
  hueShift = (hueShift + 2) % 360;

  if (hands.length > 0) {
    let currentPoints = [];

    for (let i = 0; i < hands.length; i++) {
      let hand = hands[i].keypoints;
      currentPoints.push({ points: hand, hue: hueShift });
    }

    trails.push(currentPoints);
    if (trails.length > 30) {
      trails.shift();
    }
  } else {
    trails = [];
  }

  // Draw rainbow trails
  for (let t = 0; t < trails.length; t++) {
    let fadeFactor = map(t, 0, trails.length, 20, 100);

    for (let h = 0; h < trails[t].length; h++) {
      let handData = trails[t][h];
      let hue = (handData.hue + t * 5) % 360;

      for (let j = 0; j < handData.points.length; j++) {
        let point = handData.points[j];

        // Neon Glow Effect
        noFill();
        for (let glow = 3; glow > 0; glow--) {
          stroke(hue, 100, 100, fadeFactor / glow);
          strokeWeight(glow * 8);
          ellipse(point.x, point.y, 8 + glow * 6);
        }
      }
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  video.size(windowWidth, windowHeight);
  background(0);
}

function gotHands(results) {
  hands = results;
}

