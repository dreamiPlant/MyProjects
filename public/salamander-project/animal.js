class Animal {
    constructor() {
        this.position = createVector(random(200, 400), random(200, 400))
        this.velocity = createVector(0, 0)
        this.acceleration = createVector(3, 0);

        this.maxspeed = 1
        this.maxforce = 0.5

        this.wandertheta = 0.1;
        this.wanderChange = 1;

        this.r = 10;
        this.bodyLenght = 0;
        this.segmentdistance = 0;
        this.animalLenght = 0;
        this.animalCenter = createVector(0,0)

        this.eyeCenterLeft = createVector(0, 0);
        this.eyeCenterRight = createVector(0, 0);

        this.bodySegments = [];
        this.bodyPoints = [];

        this.outlineLeft = [];
        this.outlineRight = [];
        this.outlineHead = [];

    }

    run(swarm) {
        this.wander()
        this.flock(swarm)

        this.update()
        this.updateBody()
        this.checkEdges()

        this.getStatsHead();
        this.drawAnimal()
        //this.drawBodyChain()
    }

    update() {
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.maxspeed);
        this.position.add(this.velocity);
        this.bodySegments[0].position.add(this.velocity);
        this.bodySegments[0].direction = this.velocity;
        this.acceleration.mult(0);

        this.getBodySize()
    }

    applyForce(f) {
        this.acceleration.add(f)
    }

    flock(swarm) {
        let seperation = this.seperate(swarm);
        let alignment = this.align(swarm);
        let cohesion = this.choere(swarm);
        let wander = this.wander();

 
        seperation.mult(1.5);
        alignment.mult(0.5);
        cohesion.mult(0.5);
        wander.mult(1.0 );

        this.applyForce(seperation);
        //this.applyForce(alignment);
        //this.applyForce(cohesion);
        this.applyForce(wander);
    }

    updateBody() {
        for (let i = 1; i < this.bodyLenght; i++) {
            this.bodySegments[i].run(this.bodySegments[i - 1],this.bodySegments[i + 1], i)
        } 
    }

    drawBodyChain() {
        fill(0)
        for (let i = 1; i < 4; i++) {
            this.bodySegments[i].draw()
        }
        fill(223, 72, 64)
        this.bodySegments[0].draw()
    }

    getStatsHead() {
        let tangent = this.velocity.copy();
        tangent.normalize();
        tangent.setMag(this.segmentdistance);

        let offset = radians(20);
        let offsetEyes = radians(60);

        let dirLeft = createVector(tangent.y, -tangent.x);
        dirLeft.setMag(this.bodySegments[0].radius / 2);
        let dirRight = createVector(-tangent.y, tangent.x)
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

    getBodySize() {
        let animalLenght = 0;
        for (let segment of this.bodySegments){
            animalLenght += segment.radius/2;
        }
        this.animalLenght = animalLenght;
        let mid = Math.floor(this.bodySegments.length / 2)
        this.animalCenter = this.bodySegments[mid].position;

        fill(96, 108, 56, 20)
        //circle(this.animalCenter.x, this.animalCenter.y, this.animalLenght )
        fill(96, 108, 56, 20)
        //circle(this.animalCenter.x, this.animalCenter.y, this.animalLenght *2 )
    }

    choere(swarm) {
        let sum = createVector();
        let count = 0;

        let sphereOfInfluence = this.animalLenght * 2;

        for (let other of swarm) {
            let d = p5.Vector.dist(this.animalCenter, other.animalCenter);
            if (this !== other && d < sphereOfInfluence && d > this.animalLenght) {
                sum.add(other.animalCenter);
                count++
            }
        }

        if (count > 0) {
            sum.div(count);
            return this.seek(sum);
        } else {
            return createVector(0, 0)
        }

    }

    align(swarm) {
        let sum = createVector();
        let count = 0;

        let sphereOfInfluence = this.animalLenght * 2;

        for (let other of swarm) {
            let d = p5.Vector.dist(this.animalCenter, other.animalCenter);
            if (this !== other && d < sphereOfInfluence) {
                sum.add(other.velocity);
                count++;
            }
        }

        if (count > 0) {
            sum.setMag(this.maxspeed);
            let steer = p5.Vector.sub(sum, this.velocity);
            steer.limit(this.maxforce);
            return steer;
        } else {
            return createVector(0, 0)
        }
    }

    seperate(swarm) {
        let desiredSeperation = this.animalLenght /2 ;
        let count = 0;
        let sum = createVector();

        for (let other of swarm) {
            let d = p5.Vector.dist(this.animalCenter, other.animalCenter);

            if (this !== other && d <= 0){
                sum.add(p5.Vector.random2D());
                count++;
            } else if (this !== other && d < desiredSeperation && d > 0) {
                let diff = p5.Vector.sub(this.position, other.position);
                diff.normalize();
                diff.div(d);
                sum.add(diff);
                count++;
            } 
        }

        if (count > 0) {
            sum.div(count);
            sum.setMag(this.maxspeed);

            let steer = p5.Vector.sub(sum, this.velocity);
            steer.limit(this.maxforce);
            return steer;
        } else {
            return createVector(0, 0);
        }
    }

    wander() {
        let wandererR = 30;
        let wandererD = 60;
        let change = 0.1;
        this.wandertheta += random(-change, change);

        let circlePos = this.velocity.copy();
        circlePos = circlePos.normalize();
        circlePos = circlePos.mult(wandererD)
        circlePos = circlePos.add(this.position);

        let h = this.velocity.heading();
        h = h + random(-change, change);


        let targetPosX = wandererR * cos(h);
        let targetPosY = wandererR * sin(h);
        let circleOffset = createVector(targetPosX, targetPosY);

        let target = p5.Vector.add(circlePos, circleOffset);

        if (mouseIsPressed){
            let mouse = createVector(mouseX, mouseY);
            return this.seek(mouse);
        } else {
            return this.seek(target);
        }
        
    }


    seek(target) {
        let desired = p5.Vector.sub(target, this.position);
        desired.mult(0.05);
        desired.setMag(this.maxspeed);

        let steer = p5.Vector.sub(desired, this.velocity);
        steer.limit(this.maxforce);
        return steer;
    }

    checkEdges() {
        let offset = this.bodySegments[0].radius;
        let desired = null;

        if (this.position.x < offset/2) {
            desired = createVector(this.maxspeed, this.velocity.y);

        } else if (this.position.x > width - offset/2) {
            desired = createVector(-this.maxspeed, this.velocity.y);

        }
        if (this.position.y < offset/2) {
            desired = createVector(this.velocity.x, this.maxspeed);

        } else if (this.position.y > height - offset/2) {
            desired = createVector(this.velocity.x, -this.maxspeed);
        }
 
        if (desired !== null) {
            desired.normalize();
            desired.mult(this.maxspeed);
            let steer = p5.Vector.sub(desired, this.velocity);
            steer.limit(this.maxforce - 0.2);
            this.applyForce(steer);
        }
    }

    
    

}

