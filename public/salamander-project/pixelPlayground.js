class PixelPlayground {
    constructor(width, height, pixelSize){
        this.colums = width / pixelSize; 
        this.rows = height / pixelSize; 

        this.pixelSize = pixelSize;

        this.colors = []
        this.init()

        this.color = color(68, random(180, 190), random(80,140))
        //this.color = color(68, 185, 110)
    }

    init(){
        let colors = []

        for (let x = 0- this.pixelSize/2; x < width; x += this.pixelSize*4){
            for (let y = 0-this.pixelSize/2; y< height; y += this.pixelSize*4){

                let c = color(68, random(180, 190), random(80,140))
                colors.push({ x, y, color: c });
            }
        }

        this.colors = colors;
    }

    drawBackground(){

        background(this.color)

        this.colors.forEach(p => {
            fill(p.color);
            stroke(173, 229, 191);
            strokeWeight(0);
            rect(p.x, p.y, this.pixelSize*4, this.pixelSize*4);
        }) 
    }

    draw(animal){
        this.drawLegs(animal)
        this.drawAnimal(animal.bodyVertexes)

        
        this.drawEyes(animal)

    }

    drawEyes(animal){
        let eyeLeft = animal.eyeCenterLeft
        
        let eyeRight = animal.eyeCenterRight

        for (let x = 0- this.pixelSize/2; x < width; x += this.pixelSize){
            for (let y = 0-this.pixelSize/2; y< height; y += this.pixelSize){ 

                if (eyeLeft.x > x && eyeLeft.x < x + this.pixelSize + this.pixelSize){
                    if (eyeLeft.y > y && eyeLeft.y < y + this.pixelSize + this.pixelSize){
                    fill(0)
                    rect(x, y, this.pixelSize);
                    }
                }
                if (eyeRight.x > x && eyeRight.x < x + this.pixelSize + this.pixelSize){
                    if (eyeRight.y > y && eyeRight.y < y + this.pixelSize + this.pixelSize){
                    fill(0)
                    rect(x, y, this.pixelSize);
                    }
                }
                
                

            }
        }

    }
    drawAnimal(vertexPoints){
        let path = vertexPoints;

        for (let x = 0- this.pixelSize/2; x < width; x += this.pixelSize){
            for (let y = 0-this.pixelSize/2; y< height; y += this.pixelSize){

                let cx = x + this.pixelSize * 0.5
                let cy = y + this.pixelSize * 0.5

                if (!this.pointInPolygon(cx,cy,path)) continue;
                
                if (!this.checkIfOutline(cx,cy,path)){
                    strokeWeight(0)
                    fill(animal.bodyColor)
                    rect(x, y, this.pixelSize);
                } else {
                    fill(animal.outlineColor)
                    rect(x, y, this.pixelSize);
                }  

            }
        }

    }

    drawBerry(x, y){

        push()
        translate(x,+y)
        translate(-this.pixelSize,-3*this.pixelSize)
        noStroke();
        fill(255, 240, 246)
        rect(-2*this.pixelSize, -this.pixelSize, this.pixelSize * 7, this.pixelSize*2);
        rect(-3*this.pixelSize, this.pixelSize, this.pixelSize * 9, this.pixelSize*3);
        rect(-2*this.pixelSize, this.pixelSize * 4, this.pixelSize * 7, this.pixelSize);
        rect(-this.pixelSize, this.pixelSize * 5, this.pixelSize * 5, this.pixelSize);
        rect(0, this.pixelSize * 6, this.pixelSize * 3, this.pixelSize);



        fill(255, 80, 111)
        rect(-this.pixelSize, 0, this.pixelSize * 5, this.pixelSize);
        rect(-2*this.pixelSize, this.pixelSize, this.pixelSize * 7, this.pixelSize*3);
        rect(-this.pixelSize, this.pixelSize * 4, this.pixelSize * 5, this.pixelSize);
        rect(0, this.pixelSize * 5, this.pixelSize * 3, this.pixelSize);


        rect(0, this.pixelSize * 5, this.pixelSize * 3, this.pixelSize);

        fill(255, 206, 160)
        rect(-this.pixelSize, this.pixelSize, this.pixelSize, this.pixelSize);
        rect(this.pixelSize, 3*this.pixelSize, this.pixelSize, this.pixelSize);
        rect(this.pixelSize * 3, this.pixelSize*2, this.pixelSize, this.pixelSize);
        
        pop()

       
    }

    drawSalamanderIcon(animalColor, berryCount, num){
        let p = this.pixelSize;
        let offset = p*40 * num;

        push()
        translate(p*20 + offset,height - p*20)
        fill(255, 240, 246)
        noStroke()
        rect(-p,-p,6*p,6*p)
        rect(-2*p,p,8*p,3*p)

        fill(animalColor)
        rect(0,0,4*p,4*p)
        rect(-p,p,6*p,3*p)

        textAlign(CENTER);
        textSize(16);
        stroke(255, 240, 246)
        strokeWeight(3)
        text('Caught Berries = ' + berryCount, 2*p, p*10)
        pop()


       
    }

    drawLeave(x, y, r){
    let p = this.pixelSize;
    let radius = r;

    let side = x
    push();
    translate(x, y);              // world position (center)
    rotate(PI * r);  
    scale(1*r)
    translate(-(p*6), -p);
    
    noStroke();
    fill(5, 121, 64);
    rect(0,0,p*11,p);
    rect(0,p,p*11,p);
    rect(p,-p,p*4,p);
    rect(p*2,-2*p,p*2,p);
    rect(p*6,-p,p*2,p);
    rect(p*5,-2*p,p*3,p);
    rect(p*4,-3*p,p*3,p);
    rect(p*8,-3*p,p*2,p);
    rect(p*9,-2*p,p*2,p*2);

    push();
    translate(0, p*3);
    scale(1, -1);
    rect(0,0,p*11,p);
    rect(p,-p,p*4,p);
    rect(p*2,-2*p,p*2,p);
    rect(p*6,-p,p*2,p);
    rect(p*5,-2*p,p*3,p);
    rect(p*4,-3*p,p*3,p);
    rect(p*8,-3*p,p*2,p);
    rect(p*9,-2*p,p*2,p*2);
    pop();

    fill(94, 207, 80);
    rect(p,p,p*9,p);
    rect(p*2,0,p,p);
    rect(p*7,0,p,p);
    rect(p*9,p*2,p,p);
    rect(p*3,p,p,p*2);
    rect(p*2,p*3,p,p);

    pop();

    /* noFill()
    strokeWeight(2)
    stroke(255, 80, 111)
    circle(x,y,40*r)
    noStroke();    */
}



    drawLegs(animal) {

        for (let leg of animal.forlegs){
            this.drawAnimal(leg.outline)
        }

        for (let leg of animal.hindlegs){
            this.drawAnimal(leg.outline)
        }
    }
    
    checkIfOutline(cx,cy,vertecs){
        let s = this.pixelSize;
        let path = vertecs;
        let edge = false;

        let neighbors = [
            [cx + s, cy],
            [cx - s, cy],
            [cx, cy + s],
            [cx, cy - s]
        ];

        
        for (let [nx, ny] of neighbors) {
            if (!this.pointInPolygon(nx, ny, path)) {
                edge = true;
                break;
            }
        }

        return edge;

    }

    checkVertex(x,y,vertecs){
        let filled = false;
        let path = vertecs;

        for (let v of path){
            if (v.x > x && v.x < x + this.pixelSize){
                if (v.y > y && v.y < y + this.pixelSize){
                    
                    console.log("filled")
                    return true;
                }
            }
        }

        return filled;

    }


    pointInPolygon(px, py,path){
        let inside = false; 

        for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
        let xi = path[i].x, yi = path[i].y;
        let xj = path[j].x, yj = path[j].y;

        let intersect =
            ((yi > py) !== (yj > py)) &&
            (px < (xj - xi) * (py - yi) / (yj - yi) + xi);

        if (intersect) inside = !inside;
    }
        return inside;
    }
}