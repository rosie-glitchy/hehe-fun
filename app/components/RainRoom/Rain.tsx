"use client";

import { useEffect, useRef } from "react";

export default function Rain() {

    const canvasRef =
        useRef<HTMLCanvasElement>(null);

    useEffect(() => {

        const canvas =
            canvasRef.current;

        if(!canvas) return;

        const ctx =
            canvas.getContext("2d");

        if(!ctx) return;

        let width =
            canvas.offsetWidth;

        let height =
            canvas.offsetHeight;

        canvas.width = width;
        canvas.height = height;

        window.addEventListener("resize",resize);

        function resize() {

            const c = canvasRef.current;

            if (!c) return;

            width = c.offsetWidth;
            height = c.offsetHeight;

            c.width = width;
            c.height = height;
        }

        const drops =
            Array.from({length:180}).map(()=>({

                x:Math.random()*width,

                y:Math.random()*height,

                length:
                    10+Math.random()*18,

                speed:
                    2+Math.random()*8,

                opacity:
                    .15+Math.random()*.25,

                thickness:
                    0.6+Math.random()*1.5

            }));

        let frame:number;

        function draw(){

            ctx.clearRect(
                0,
                0,
                width,
                height
            );

            drops.forEach(drop=>{

                ctx.beginPath();

                ctx.strokeStyle=
                    `rgba(255,255,255,${drop.opacity})`;

                ctx.lineWidth=1.2;

                ctx.lineWidth=drop.thickness;

                ctx.moveTo(
                    drop.x,
                    drop.y
                );

                ctx.lineTo(
                    drop.x-4,
                    drop.y+drop.length
                );

                ctx.stroke();

                drop.y+=drop.speed;

                drop.x-=0.25;

                if(drop.y>height){

                    drop.y=-20;

                    drop.x=
                        Math.random()*width;

                }

            });

            frame=
                requestAnimationFrame(draw);

        }

        draw();

        return ()=>{

            cancelAnimationFrame(frame);

            window.removeEventListener(
                "resize",
                resize
            );

        };

    },[]);

    return(

        <canvas

            ref={canvasRef}

            className="
            absolute
            inset-0
            h-full
            w-full
            pointer-events-none
            "

        />

    );

}