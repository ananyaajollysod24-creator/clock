function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(20);

  let hr = hour() % 12;
  let mn = minute();
  let sc = second();


  fill(100, 200, 255);
  let sSize = map(sc, 0, 60, 20, 200);
  ellipse(width/2, height/2 + 100, sSize);


  fill(100, 255, 150);
  let mSize = map(mn, 0, 60, 20, 200);
  ellipse(width/2, height/2, mSize);


  fill(255, 100, 150);
  let hSize = map(hr, 0, 12, 20, 200);
  ellipse(width/2, height/2 - 100, hSize);
}
