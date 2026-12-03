class Segement {
    constructor(x,y, r, d) {
        this.position = createVector (x,y)
        this.direction = createVector (0,0);

        this.angle = 0;

        this.radius = r;
        this.segementDistance = d;

        this.vertexPointsLeft = {}
        this.vertexPointsRight = {}
    }

    run (prevSegement, nextSegment, i){
        this.updateStats(prevSegement, nextSegment);
        this.checkConstrain(prevSegement, nextSegment, i);
        this.getOutlines();
    }

    draw(){
        circle(this.position.x, this.position.y, 10);
    }

    getOutlines(){
        let dirLeft = createVector(this.direction.y, -this.direction.x);
        dirLeft.setMag(this.radius / 2);

        let dirRight = createVector(-this.direction.y, this.direction.x)
        dirRight.setMag(this.radius / 2);

        let sideLeft = p5.Vector.add(this.position, dirLeft)
        let sideRight = p5.Vector.add(this.position, dirRight)

        this.vertexPointsLeft = { x: sideLeft.x, y: sideLeft.y }
        this.vertexPointsRight = { x: sideRight.x, y: sideRight.y }
    }

    updateStats(prevSegement, nextSegment){
        let desiredVel = p5.Vector.sub(this.position, prevSegement.position);
        desiredVel.setMag(this.segementDistance);
        
        let newPosition = p5.Vector.add(prevSegement.position, desiredVel);

        this.direction = desiredVel;
        this.position = newPosition;

        if (nextSegment){
            let toPrev = desiredVel.copy().mult(-1);
            let toNext = nextSegment.direction.copy();

            let angle = this.signedAngleBetween(toPrev, toNext);
            this.angle = angle;
        }
    }

    signedAngleBetween(v1, v2){
        let angle = v1.angleBetween(v2);
        let crossZ = v1.cross(v2).z || 1;
        //if crossZ = 1 > CCW;  crossZ = -1 CW 
        return angle * Math.sign(crossZ);
    }

    checkConstrain(prevSegement, nextSegment, i){
        if(prevSegement && i !== 1){
            let angle = prevSegement.angle;

            const minAngle = 5*PI/6; 
            const maxAngle = 7*PI /6;

            if (angle < minAngle || angle > maxAngle){
                let rotation = (angle < minAngle) ? (minAngle - angle) : (maxAngle - angle);

                let movedDirection = this.direction.copy();
                let sign = Math.sign(movedDirection.cross(prevSegement.direction).z || 1);
                movedDirection.rotate(sign*rotation);

                
                this.direction = movedDirection;
                this.position = p5.Vector.add(prevSegement.position, movedDirection);

                this.updateStats(prevSegement, nextSegment);
            }
        } 
    }  
   
}


