let fish;
let swarm = [];

let button;
let canvas;

let w = window.innerWidth;
let h = window.innerHeight;

let pixelPlayground;

let pixelSize = 4;
let colums;
let rows;
let leaves = [];
let berries = []

function setup() {
    canvas = createCanvas(800, 600)
    canvas.parent('canvas')

    button = createButton('add Salamander')
    button.parent('ui')
    button.addClass('salamander-btn')

    button.mousePressed(() => {
        swarm.push(new Salamander)
    })

    pixelPlayground = new PixelPlayground(800, 600, pixelSize);
    swarm.push(new Salamander)

    for (let i = 0; i < 10; i++) {
        leaves[i] = { x: random(width), y: random(height), r: random(1, 2) }
    }

}

function draw() {

    pixelPlayground.drawBackground()

    for (let animal of swarm) {
        animal.run(swarm);
        animal.avoideObstacle(leaves);
        animal.catchStrawberry(berries);
    } 

    if (mouseIsPressed) {
        pixelPlayground.drawBerry(mouseX, mouseY)
    }

   

    for (animal of swarm) {
        pixelPlayground.draw(animal) 
    }

    for (let leave of leaves) {
        pixelPlayground.drawLeave(leave.x, leave.y, leave.r)
    } 

    for (let i = 0; i < swarm.length; i++) {
        pixelPlayground.drawSalamanderIcon(swarm[i].bodyColor, swarm[i].berryCount, i)
    } 

    for (let berry of berries) {
        pixelPlayground.drawBerry(berry.x, berry.y)
    }

    if (frameCount % 120 === 0) {
        setBerry(leaves);
    }

}

function setBerry(leaves) {

    let noSpace = true;
    let berry;
    while (noSpace) {
        berry = { x: random(width), y: random(height) }
        noSpace = false;
        for (let leave of leaves) {
            if (berry.x < leave.x + 40 * leave.r && berry.x > leave.x - 40*leave.r){
                if (berry.x < leave.x + 40 * leave.r && berry.y > leave.y - 40*leave.r){
                    noSpace = true;
                    break;
                }
            }
            
        }
    }
    berries.push(berry)



}

function keyPressed() {
    for (let i = 0; i < 10; i++) {
        leaves[i] = { x: random(width), y: random(height), r: random(1, 2) }
    }
}
