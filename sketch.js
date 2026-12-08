let current = "start";
var buttonStartX = 400;
var buttonStartY = 425;
var buttonGenerateX = 400;
var buttonGenerateY = 425;
var restartText = 575;
var buttonRandomX = 400;
var buttonRandomY = 525;
var returnX = 400;
var returnY = 525;
var optionsX = 75;
var optionsY = 500;
var downloadX = 725;
var downloadY = 500;


//foods//
let proteins = [];
let carbs = [];
let vegetables = [];

let salmon, eggs, chicken, steak, rice, ramen, potatoes;
let broccoli, carrots, greenBeans, bellPeppers;
let optionsIcon, downloadIcon, backgroundImage;

let pickedProtein = "";
let pickedCarb = "";
let pickedvegetables = "";

async function setup() {
  createCanvas(800, 600);
  pixelDensity(2);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  imageMode(CENTER);
  textSize(16);

  ///load the fonts I want to use
  const fontsReady = Promise.all([
    document.fonts.load("48px revla-serif"),
    document.fonts.load("bold 36px revla-serif"),
    document.fonts.load("8px montserrat"),
  ]);

  ///load all the images at once so they load faster
  [
    salmon,
    eggs,
    chicken,
    steak,
    rice,
    ramen,
    potatoes,
    broccoli,
    carrots,
    greenBeans,
    bellPeppers,
    optionsIcon,
    downloadIcon,
    backgroundImage
  ] = await Promise.all([
    loadImage("images/salmon.png"),
    loadImage("images/eggs.png"),
    loadImage("images/chicken.png"),
    loadImage("images/steak.png"),
    loadImage("images/rice.png"),
    loadImage("images/ramen.png"),
    loadImage("images/fried-potatoes.png"),
    loadImage("images/broccoli.png"),
    loadImage("images/carrots.png"),
    loadImage("images/green-beans.png"),
    loadImage("images/bell-peppers.png"),
    loadImage("images/options.png"),
    loadImage("images/download.png"),
    loadImage("images/background.png")
  ]);

  await fontsReady; // ready up the fonts

  proteins = [
    { name: "Salmon", img: salmon, enabled: true },
    { name: "Eggs", img: eggs, enabled: true },
    { name: "Chicken", img: chicken, enabled: true },
    { name: "Steak", img: steak, enabled: true },
  ];

  carbs = [
    { name: "Rice", img: rice, enabled: true },
    { name: "Ramen", img: ramen, enabled: true },
    { name: "Potatoes", img: potatoes, enabled: true },
  ];

  vegetables = [
    { name: "Broccoli", img: broccoli, enabled: true },
    { name: "Carrots", img: carrots, enabled: true },
    { name: "Green Beans", img: greenBeans, enabled: true },
    { name: "Bell Peppers", img: bellPeppers, enabled: true },
  ];
}

function draw() {
  drawBackground();
  textFont("montserrat");
  fill(1, 7, 71);
  if (current === "start") {
    drawStart();
  } else if (current === "introduction") {
    drawIntroduction();
  } else if (current === "plate") {
    drawPlate();
  } else if (current === "options") {
    drawOptions();
  }
}

function keyPressed() {
  // restart from anywhere except start
  if (key === " " && current !== "start") {
    current = "start";
    return; // stop here so nothing else runs this keypress
  }
  if ((key === "O" || key === "o") && current !== "options") {
    current = "options";
  }
  if (key === ENTER && current === "options") {
    current = "plate";
  }
if ((key === "E" || key === "e") && current === "plate" && pickedProtein !== "") {
  exportMeal();
}
}

function isOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}

function mousePressed() {
  if (current === "start") {
    if (isOver(buttonStartX, buttonStartY, 300, 100)) current = "introduction";
  } else if (current === "introduction") {
    if (isOver(buttonGenerateX, buttonGenerateY, 275, 75)) current = "plate";
  } else if (current === "plate") {
    if (isOver(buttonRandomX, buttonRandomY, 250, 50)) {
      pickedProtein = random(proteins.filter((p) => p.enabled));
      pickedCarb = random(carbs.filter((p) => p.enabled));
      pickedvegetables = random(vegetables.filter((p) => p.enabled));
    } else if (isOver(optionsX, optionsY + 30, 100, 100)) {
      current = "options";
    } else if (isOver(downloadX, downloadY + 30, 100, 100) && pickedProtein !== "") {
      exportMeal();
    }
  } else if (current === "options") {
    if (isOver(returnX, returnY, 175, 50)) {
      current = "plate";
    } else {
      toggleRow(proteins);
      toggleRow(carbs);
      toggleRow(vegetables);
    }
  }
}

function drawStart() {
  push();
  textSize(32);
  text("Welcome to", width / 2, 125);
  pop();

  push();
  textSize(120);
  textFont("revla-serif");
  text("Last Chance", width / 2, 200);
  pop();

  push();
  textSize(69);
  textFont("revla-serif");
  text("Bar & Grill", width / 2, 300);
  pop();

  fill(1, 7, 71); // navy button
  noStroke();
  rect(buttonStartX, buttonStartY, 300, 100, 8);
  fill(255); // white text
  text("Click to Start", buttonStartX, buttonStartY);
}


function drawIntroduction() {
  push();
  textSize(32);
  textFont("revla-serif");
  text("Introduction", width / 2, 100);
  pop();

  push();
  text(
    "Here, your meal is based on chance.\n\n Tired of picking meals for dinner? Then this generator is for you. You can jump right in and generate a meal. Or, you can press 'o' at any time to change your options. Don't eat meat? You can change your generator so it will only pull from your preferred proteins.\n\n Writing a story or creating a game? This generator can help keep the meals in your narrative fresh and reduce repetition.",
    width / 2,
    250,
    600,
    400
  );
  pop();
  //// button
  fill(1, 7, 71); // blue button
  noStroke();
  rect(buttonGenerateX, buttonGenerateY, 275, 75, 8);
  fill(255); // black text
  text("I'm ready for my meal!", width / 2, buttonGenerateY);
  ///return to start
  push();
  fill(0);
  textSize(10);
  text("SPACEBAR: Go back to the start screen", width / 2, restartText);
  pop();
}

function drawPlate() {
 push();
  textAlign(LEFT);
  textFont("revla-serif");
  textSize(60);
 text("Last Chance", 25,50);
  textSize(32);
  text("Bar & Grill", 25,100);
  pop();

  push();
  textAlign(RIGHT);
  textFont("revla-serif");
  textSize(32);
 text("Designed By", width-25,50);
  textSize(42);
  text("Alissa Barendse", width-25,100);
  pop();
  /// plate drawing
  push();
  stroke(149, 170, 173);
  fill(195, 220, 224);
  strokeWeight(1);
  circle(width / 2, 225, 400);
  circle(width / 2, 225, 300);
  pop();

  push();
  textSize(32);
  textFont("revla-serif");
  if (pickedProtein !== "") {
    image(pickedCarb.img, width / 2, 235, 400, 400);
    image(pickedvegetables.img, width / 2, 235, 400, 400);
    image(pickedProtein.img, width / 2, 235, 400, 400);
    text(
      pickedProtein.name +
        " with " +
        pickedCarb.name +
        " and " +
        pickedvegetables.name,
      width / 2,
      465
    );
  }
  pop();

  ///options
  circle(optionsX, optionsY, 50);
  text("Customize\nOptions", optionsX, optionsY + 50);
  push();
  fill(255);
  textSize(48);
  image(optionsIcon, optionsX, optionsY, 40,40);
  pop();

    ///options
 if (pickedProtein !== "") {
  circle(downloadX, downloadY, 50);
  text("Download\nMeal", downloadX, downloadY + 50);
  image(downloadIcon, downloadX, downloadY, 40, 40);
     push();
  fill(255);
  image(downloadIcon, downloadX,downloadY, 40,40);
  pop();
}
  


  ///button
  fill(1, 7, 71); // blue button
  noStroke();
  rect(buttonRandomX, buttonRandomY, 250, 50, 4);
  fill(255); // white text
  text("🎲 Generate Random Meal", buttonRandomX, buttonRandomY);
  ///return to start
  textFont("montserrat");
  push();
  textSize(10);
  fill(0);
  text("SPACEBAR: Go back to the start screen", width / 2, restartText);
  pop();
}

function drawOptions() {
  background(255, 255, 255, 100);
  push();
  textSize(36);
  textFont("revla-serif");
  text("Customize Your Meal Generator", width / 2, 75);
  pop();

  text("At least one option is required in each row", width / 2, 115);
  drawRow("Select Protein", proteins, 190);
  drawRow("Select Base", carbs, 310);
  drawRow("Select Vegetables", vegetables, 430);

  //return to meal generator
  fill(1, 7, 71); // blue button
  rect(returnX, returnY, 175, 50, 4);
  fill(255);
  text("Save Settings", returnX, returnY);

  ///return to start
  textFont("montserrat");
  push();
  fill(0);
  textSize(10);
  text("SPACEBAR: Go back to the start screen", width / 2, restartText);
  pop();
}

///draws the rows of food options on the Options list
function drawRow(title, list, y) {
  push();
  textAlign(LEFT, CENTER);
  text(title, 80, y);
  pop();

  for (let i = 0; i < list.length; i++) {
    let item = list[i];
    item.x = 330 + i * 120; // each tile 120px to the right of the last
    item.y = y;

    if (!item.enabled) tint(255, 60); // faded when switched off
    image(item.img, item.x, item.y, 80, 80);
    noTint();

    push();
    fill(item.enabled ? [1, 7, 71] : 150); // blue if on, grey if off
    textSize(12);
    text((item.enabled ? "✓ " : "x ") + item.name, item.x, item.y + 48);
    pop();
  }
}

///makes the toggle functionality for the toggle page
function toggleRow(list) {
  for (let item of list) {
    if (isOver(item.x, item.y, 80, 80)) {
      let onCount = list.filter((p) => p.enabled).length;
      if (item.enabled && onCount === 1) return; // keep at least one on
      item.enabled = !item.enabled; // flip the switch
    }
  }
}

function drawBackground() {
  push();
  background(208, 187, 153);
  image(backgroundImage, width / 2, height / 2, width, height);
  stroke(173, 154, 121);
  for (let y = 25; y < height; y += 100) {
    line(0, y, width, y);
  }
  pop();
}


function exportMeal() {
  let pg = createGraphics(500, 500); // invisible 500x500 canvas
  pg.imageMode(CENTER);
  pg.stroke(149, 170, 173);
  pg.fill(195, 220, 224);
  pg.circle(250, 250, 480);
  pg.circle(250, 250, 360);
  pg.image(pickedCarb.img, 250, 260, 480, 480);
  pg.image(pickedvegetables.img, 250, 260, 480, 480);
  pg.image(pickedProtein.img, 250, 260, 480, 480);
  let fileName = (pickedProtein.name + "-with-" + pickedCarb.name + "-and-" + pickedvegetables.name).replaceAll(" ", "-");
  save(pg, fileName + ".png");
  pg.remove(); // clean up the invisible canvas
}