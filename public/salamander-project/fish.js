class Fish extends Animal {
    constructor (){
        super();

        this.radius = 10;
        this.bodyLenght = 9;
        this.segmentdistance = 18;
 
        this.red = random (20,235);
        this.b = random (20,235);
        this.g = random (20,235);

        this.scale = (random(0.5,1)); 


        this.bodyColor = color(this.red, this.b, this.g)
        this.finColor = color(random(255), random(255), random(255), 250)
        this.outlineColor = color(this.red+random(20), this.b+random(20), this.g+random(20))
        
        /* this.bodyColor = color(58, 80, 107)
        this.finColor = color(255, 255, 255, 250)
        this.outlineColor = color(28, 37, 65) */

        for (let i = 0; i < this.bodyLenght; i++) {
            this.bodySegments[i] = new Segement(this.position.x + (i * this.r * 2), this.position.y + (i * this.r * 2), this.r, this.segmentdistance)
        }

        //Hier noch procedural shit nich hand written 
        this.bodySegments[0].radius = 40;
        this.bodySegments[1].radius = 45;
        this.bodySegments[2].radius = 45;
        this.bodySegments[3].radius = 40;
        this.bodySegments[4].radius = 35;
        this.bodySegments[5].radius = 30;
        this.bodySegments[6].radius = 25;
        this.bodySegments[this.bodySegments.length - 1].radius = 1;
    }

    drawAnimal(){
        push()
        translate(this.animalCenter.x, this.animalCenter.y)
        scale(this.scale)
        translate(-this.animalCenter.x, -this.animalCenter.y)

        this.drawBodyOrnaments()
        this.drawBody()
        this.drawEyes()
        this.drawUpperFins()

        pop()
    }

    drawBodyOrnaments(){
        fill(this.finColor)
        stroke(this.outlineColor)
        strokeWeight(2);
        let angle2 = this.bodySegments[2].direction.heading();
        push()
        translate(this.bodySegments[2].vertexPointsLeft.x, this.bodySegments[2].vertexPointsLeft.y)
        rotate(angle2-2.5)
        ellipse(0,0, 20, 40)
        pop()

        push()
        translate(this.bodySegments[2].vertexPointsRight.x, this.bodySegments[2].vertexPointsRight.y)
        rotate(angle2+2.5)
        ellipse(0,0, 20, 40)
        pop()

        let angle5 = this.bodySegments[5].direction.heading();
        push()
        translate(this.bodySegments[5].vertexPointsLeft.x, this.bodySegments[5].vertexPointsLeft.y)
        rotate(angle5-2.5)
        ellipse(0,0, 10, 20)
        pop()

        push()
        translate(this.bodySegments[5].vertexPointsRight.x, this.bodySegments[5].vertexPointsRight.y)
        rotate(angle5+2.5)
        ellipse(0,0, 10, 20)
        pop()
    }
    
    drawBody() {

        for (let i = 1; i < this.bodyLenght; i++) {
            let segment = this.bodySegments[i];
            this.outlineLeft[i - 1] = segment.vertexPointsLeft;
            this.outlineRight[i - 1] = segment.vertexPointsRight;
        }

        let reversedOutlineRight = this.outlineRight.toReversed();
        let path = reversedOutlineRight.concat(this.outlineHead, this.outlineLeft);

       

        beginShape();
        fill(this.bodyColor)
        stroke(this.outlineColor)
        strokeWeight(2);
        vertex(path[0].x, path[0].y);

        for (let i = 1; i < path.length; i++) {
            let prev = path[i - 1];
            let curr = path[i];

            let dx = curr.x - prev.x
            let dy = curr.y - prev.y

            let c1x = prev.x + dx * 0.33;
            let c1y = prev.y + dy * 0.33;

            let c2x = prev.x + dx * 0.66;
            let c2y = prev.y + dy * 0.66;

            bezierVertex(prev.x, prev.y, c1x, c1y, c2x, c2y, curr.x, curr.y)
        }
        endShape(CLOSE);
    }

    drawEyes(){
        fill(248, 244, 227);
        noStroke();
        circle(this.eyeCenterLeft.x, this.eyeCenterLeft.y, 8)
        circle(this.eyeCenterRight.x, this.eyeCenterRight.y, 8)
    }

    drawUpperFins(){
        beginShape();
        fill(this.finColor)
        stroke(this.outlineColor)
        strokeWeight(2);
        curveTightness(0);
        curveVertex(this.bodySegments[3].position.x, this.bodySegments[3].position.y)
        curveVertex(this.bodySegments[1].position.x, this.bodySegments[1].position.y)
        curveVertex(this.bodySegments[2].position.x, this.bodySegments[2].position.y)
        curveVertex(this.bodySegments[3].position.x, this.bodySegments[3].position.y)
        curveVertex(this.bodySegments[1].position.x, this.bodySegments[1].position.y)
        endShape(CLOSE);


        push()
        beginShape();
        translate(this.bodySegments[this.bodySegments.length-2].position.x, this.bodySegments[this.bodySegments.length-2].position.y)
        let angle = this.bodySegments[this.bodySegments.length-1].direction.heading();
        rotate(angle)
        curveTightness(-0.2);
        curveVertex(0, 0)
        curveVertex(0, 0)
        curveVertex(40,-10)
        curveVertex(40, 10)
        curveVertex(0, 0)
        curveVertex(0, 0)
        endShape(CLOSE);
        pop()
    }
    
}