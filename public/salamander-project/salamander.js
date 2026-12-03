class Salamander extends Animal{
     constructor (){
        super();

        this.maxspeed = 3
        this.maxforce = 1

        this.wandertheta = 0.53;

        this.radius = 8;
        this.bodyLenght = 12;
        this.segmentdistance = 18;
 
        this.red = random (20,235);
        this.b = random (20,235);
        this.g = random (20,235);

        this.scale = 1; 
 
        this.bodyColor = color(this.red, this.b, this.g)
        this.finColor = color(random(255), random(255), random(255), 250)
        this.outlineColor = color(255, 240, 246)

        this.bodyVertexes = []

        this.eyeCenterLeft = createVector(0,0);
        this.eyeCenterRight = createVector(0,0);

        this.berryCount = 0;
        

        for (let i = 0; i < this.bodyLenght; i++) {
            this.bodySegments[i] = new Segement(this.position.x - (i * this.radius * 2), this.position.y - (i * this.radius * 2), this.radius, this.segmentdistance)
        }

        //Hier noch procedural shit nich hand written 
        this.bodySegments[0].radius = 40;
        this.bodySegments[1].radius = 20;
        this.bodySegments[2].radius = 35;
        this.bodySegments[3].radius = 40;
        this.bodySegments[4].radius = 40;
        this.bodySegments[5].radius = 35;
        this.bodySegments[6].radius = 30;
        this.bodySegments[this.bodySegments.length - 1].radius = 1;

        let forLeg1 = new Leg(1);

        this.forlegs = [
            new Leg (1), 
            new Leg (-1)  
        ]

        this.hindlegs = [
            new Leg (1), 
            new Leg (-1)  
        ]  
        
    }

    flock(swarm) {
        let seperation = this.seperate(swarm);
        let wander = this.wander();
 
        seperation.mult(1.5);
        wander.mult(1.5);

        this.applyForce(seperation);
        this.applyForce(wander);
    }

    drawAnimal(){
        push()
        translate(this.animalCenter.x, this.animalCenter.y)
        scale(this.scale)
        translate(-this.animalCenter.x, -this.animalCenter.y)

        colorMode(BLEND)
    
        this.updateLeg();

        fill(this.outlineColor )
        stroke(this.outlineColor)
        strokeWeight(2);
        //this.drawLegs(this.forlegs[0].outline)
        //this.drawLegs(this.forlegs[1].outline)
        //this.drawLegs(this.hindlegs[0].outline)
        //this.drawLegs(this.hindlegs[1].outline)

        fill(this.bodyColor)
        stroke(this.outlineColor)
        strokeWeight(2);
        this.drawBody()

        fill(248, 244, 227);
        noStroke();
        //this.drawEyes()
        pop()
    }

    updateLeg(){
        for (let forleg of this.forlegs){
            forleg.run(this.bodySegments[3]);
        }

        for (let hindleg of this.hindlegs){
            hindleg.run(this.bodySegments[5]);
        }
        
    }

    drawLegs(legOutline){

        let path = legOutline

        beginShape();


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
    
    drawBody() {

        for (let i = 1; i < this.bodyLenght; i++) {
            let segment = this.bodySegments[i];
            this.outlineLeft[i - 1] = segment.vertexPointsLeft;
            this.outlineRight[i - 1] = segment.vertexPointsRight;
        }

        let reversedOutlineRight = this.outlineRight.toReversed();
        let path = reversedOutlineRight.concat(this.outlineHead, this.outlineLeft);

        this.bodyVertexes = path;

        /* beginShape();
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
        endShape(CLOSE); */
    }

    drawEyes(){
        circle(this.eyeCenterLeft.x, this.eyeCenterLeft.y, 8)
        circle(this.eyeCenterRight.x, this.eyeCenterRight.y, 8)
    }

    getStatsHead() {
        let tangent = this.velocity.copy();
        tangent.normalize();
        tangent.setMag(this.segmentdistance);

        let offestHead = radians(100);
        let offset = radians(20);
        let offsetEyes = radians(40);

        let dirLeft = tangent.copy().rotate(-offestHead);
        dirLeft.setMag(this.bodySegments[0].radius / 2);
        let dirRight = tangent.copy().rotate(offestHead)
        dirRight.setMag(this.bodySegments[0].radius / 2);

        let dirOffestL = tangent.copy().rotate(offset);
        let dirOffestR = tangent.copy().rotate(-offset);

        dirOffestL.setMag(this.bodySegments[0].radius / 2);
        dirOffestR.setMag(this.bodySegments[0].radius / 2);

        let headLeft = p5.Vector.add(this.position, dirOffestL);
        let headRight = p5.Vector.add(this.position, dirOffestR);


        //Eyes
        let dirOffestEyesL = tangent.copy().rotate(offsetEyes);
        let dirOffestEyesR = tangent.copy().rotate(-offsetEyes);

        dirOffestEyesL.setMag(this.bodySegments[0].radius / 2);
        dirOffestEyesR.setMag(this.bodySegments[0].radius / 2);

        let eyesLeft = p5.Vector.add(this.position, dirOffestEyesL);
        let eyesRight = p5.Vector.add(this.position, dirOffestEyesR);

        let eyeDirectionLeft = p5.Vector.sub(this.position, eyesLeft);
        eyeDirectionLeft.setMag(6);
        let eyeDirectionRight = p5.Vector.sub(this.position, eyesRight);
        eyeDirectionRight.setMag(6);

        this.eyeCenterLeft = p5.Vector.add(eyesLeft, eyeDirectionLeft);
        this.eyeCenterRight = p5.Vector.add(eyesRight, eyeDirectionRight);
        //

        let head = p5.Vector.add(this.position, tangent);
        let sideLeft = p5.Vector.add(this.position, dirLeft)
        let sideRight = p5.Vector.add(this.position, dirRight)

        let outline = [
            { x: sideLeft.x, y: sideLeft.y },
            { x: eyesRight.x, y: eyesRight.y },
            { x: headRight.x, y: headRight.y },
            //{x: head.x, y: head.y}, 
            { x: headLeft.x, y: headLeft.y },
            { x: eyesLeft.x, y: eyesLeft.y },
            { x: sideRight.x, y: sideRight.y },
        ]

        this.outlineHead = outline;
    } 

    avoideObstacle(obstacle) {
        //leaves[i] = {x: random(width), y: random(height), r: random(1)}

       
        let sum = createVector()
        let count = 0;

        for (let o of obstacle){
            let obstaclePositon = createVector (o.x, o.y)
            let radius = 20 * o.r
            let d = p5.Vector.dist(this.position, obstaclePositon)
            if (d < radius){
                let diff = p5.Vector.sub(this.position, obstaclePositon)
                diff.normalize()

                let angle = random(-0.1, 0.1);
                diff.rotate(angle);

                diff.div(d)
                sum.add(diff)
                count++
            }
        }

        if (count > 0){
            sum.div(count);
            sum.setMag(this.maxspeed);

            let steer = p5.Vector.sub(sum, this.velocity);
            steer.limit(this.maxforce * 3);
            this.applyForce(steer)
        } 
    }

    catchStrawberry(berries){
        let closestIndex = null
        let closestBerry = 400;
        let catchDistance = 20

        for (let i = 0; i < berries.length; i++){
            let berryPosition = createVector(berries[i].x, berries[i].y);
            let dist = p5.Vector.dist(berryPosition, this.position);

            if (dist < closestBerry){
                closestBerry = dist; 
                closestIndex = i;
            } 
        }
        

        if (closestIndex !== null){
            if (closestBerry < catchDistance){
                berries.splice(closestIndex, 1);
                this.berryCount ++;
            } else {
            let berryPosition = createVector(berries[closestIndex].x, berries[closestIndex].y);
            let steer = createVector(0,0)
            steer = this.seek(berryPosition);
            this.applyForce(steer)
            }
        }
    }

}


