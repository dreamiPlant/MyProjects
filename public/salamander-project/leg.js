
console.log("leg.js loaded");

class Leg{
    constructor(side) {
        this.side = side;

        this.targetMax = createVector(0, 0);

        this.legLenght = 20;

        this.radius = 8;

        this.joint = createVector(300, 300);
        this.anchor = createVector(300, 300);
        this.fot = createVector(300,300);

        this.fromAnchorToJoint = createVector(0, 0);
        this.fromJointToFot = createVector(0, 0);

        this.outline = {}
    }

    run(segment) {
        this.getStats(segment)
        //this.drawChains()
        this.getOutline()
    }


    getStats(segment) {
        let tangent = segment.direction.copy();
        let normal = tangent.copy().rotate(HALF_PI * this.side);

        let dmax = this.legLenght;
        let dmayS1 = dmax/2;
        let dmayS2 = dmax/2;
        let leg = p5.Vector.dist(this.anchor, this.fot);

        this.anchor = p5.Vector.add(
            segment.position,
            normal.setMag(segment.radius / 2),
        )

        if (leg > dmax ) {
            this.fot = p5.Vector.add(
                this.joint,
                this.fromJointToFot.setMag(dmayS2)
            )
            //init
            this.fromAnchorToJoint = normal.copy().rotate((0.25 * PI * this.side))

            this.joint = p5.Vector.add(
                this.anchor,
                this.fromAnchorToJoint.setMag(dmayS1)
            )
            
            //init
            this.fromJointToFot = this.fromAnchorToJoint.copy()

            this.fot = p5.Vector.add(
                this.joint,
                this.fromJointToFot.setMag(dmayS2)
            )
            

            this.targetMax = this.fot;
        } else {
            let a = dmayS1;
            let b = dmayS2;
            let c = leg;

            let cosAngle = (a*a + c*c - b*b) / (2*a*c);
            let angle = Math.acos(constrain(cosAngle, -1, 1));
            let signedAngle = angle * this.side;

            let dir = p5.Vector.sub(this.fot, this.anchor).heading();

            let joint = createVector (
                this.anchor.x + a * Math.cos(dir - signedAngle),
                this.anchor.y + a * Math.sin(dir - signedAngle)
            )

            this.joint = joint;

            this.fromAnchorToJoint = p5.Vector.sub(this.joint, this.anchor)
            this.fromAnchorToJoint.setMag(dmayS1)
            this.fromJointToFot = p5.Vector.sub(this.fot, this.joint)
            this.fromJointToFot.setMag(dmayS2)
        }


    }

    drawChains() {
        fill(0);
        circle(this.anchor.x, this.anchor.y, 8);
        circle(this.joint.x, this.joint.y, 8)
        circle(this.fot.x, this.fot.y, 8)

        stroke(1)
        line(this.anchor.x, this.anchor.y, this.joint.x, this.joint.y)
        line(this.joint.x, this.joint.y, this.fot.x, this.fot.y)

        noStroke()
        fill(223, 72, 64);
        circle(this.targetMax.x, this.targetMax.y, 8)
    }

    drawLegs(){
        

    }

    getOutline(){
        let outline = [];
        outline.push(this.getOutlinePoints(this.fromAnchorToJoint, this.anchor,1))
        outline.push(this.getOutlinePoints(this.fromJointToFot, this.joint, 1))
        outline.push(this.getOutlinePoints(this.fromJointToFot, this.fot, 1))
 
        let dir = this.fromJointToFot.copy()
        dir.setMag(this.radius/2);
        let side = p5.Vector.add(this.fot, dir)

        
        outline.push({x: side.x, y:side.y})

        outline.push(this.getOutlinePoints(this.fromJointToFot, this.fot, -1))
        outline.push(this.getOutlinePoints(this.fromJointToFot, this.joint, -1))
        outline.push(this.getOutlinePoints(this.fromAnchorToJoint, this.anchor, -1))

        let dir2 = p5.Vector.mult(this.fromAnchorToJoint, createVector(-1,-1));
        dir2.setMag(this.radius*1.5);
        let start = p5.Vector.add(this.anchor, dir2)

        outline.push({x: start.x, y:start.y})

        this.outline = outline;
    }

    getOutlinePoints(vectorThrough, position, sign){
        let dir = createVector(sign * vectorThrough.y, sign * -vectorThrough.x);
        dir.setMag(this.radius/2);
        let side = p5.Vector.add(position, dir)

        return { x: side.x, y: side.y }
    } 



}