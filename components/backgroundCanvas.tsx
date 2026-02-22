"use client"
import { useEffect, useRef, useState} from "react";
import p5 from "p5";

export default function BackgroundCanvas(){
    const sketchRef = useRef<HTMLDivElement>(null);

    

    useEffect (() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const isDark = mediaQuery.matches

        const w = window.innerWidth;
        const h = window.innerHeight;
        let myP5: p5;

        let background;

        if (isDark){
            background = "#0a0a0a"
        } else (
            background = "#ededed"
        )

        const sketch = (p: p5) => {
            p.setup = () => {
                p.createCanvas(w, h);
                p.background(background);
            }

            p.draw = () => {
                 p.fill(255, 0, 0);
                p.circle(p.mouseX, p.mouseY, 50);
            }

            p.mouseClicked = () => {
                p.background(background);
            }
        }

        if (sketchRef.current){
            myP5 = new p5(sketch, sketchRef.current)
        }

        return () => {
            myP5.remove()
        }
    }, []);
    
    return(
        <div ref={sketchRef}></div>
    )
}