"use client";

import { useEffect, useRef } from "react";
import { registerAudio } from "@/lib/audio";

export default function useRainAmbience() {

    const rainRef =
        useRef<HTMLAudioElement | null>(null);

    const windRef =
        useRef<HTMLAudioElement | null>(null);

    const carTimer =
        useRef<NodeJS.Timeout | null>(null);

    const tapTimer =
        useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {

    const rain = new Audio("/sounds/rain-glass.mp3");

    registerAudio(rain);

    rain.loop = true;
    rain.volume = .18;
    rain.preload = "auto";

    rainRef.current = rain;

    rain.play().catch(()=>{});

    const wind = new Audio("/sounds/wind1.mp3");

    registerAudio(wind);

    wind.loop = true;
    wind.volume = 0;
    wind.preload = "auto";

    windRef.current = wind;

    wind.play().catch(()=>{});

    scheduleTap();

    return () => {

        rain.pause();
        rain.currentTime = 0;

        wind.pause();
        wind.currentTime = 0;

        if (tapTimer.current) {
            clearTimeout(tapTimer.current);
        }

        if (carTimer.current) {
            clearTimeout(carTimer.current);
        }

    };

}, []);

    function scheduleTap(){

        const delay =

            12000 +

            Math.random()*18000;

        tapTimer.current =

            setTimeout(()=>{

                playTap();

                scheduleTap();

            },delay);

    }

    function playTap(){

        const tap =

            new Audio("/sounds/rain-tapping.mp3");

        tap.volume =

            .08 +

            Math.random()*.08;

        tap.play().catch(()=>{});

    }

    function setRainVolume(volume:number){

        if(!rainRef.current) return;

        rainRef.current.volume = volume;

    }

    function fadeTo(target:number){

        if(!rainRef.current) return;

        const rain = rainRef.current;

        const interval =

            setInterval(()=>{

                if(Math.abs(rain.volume-target)<0.01){

                    rain.volume = target;

                    clearInterval(interval);

                    return;

                }

                rain.volume +=

                    rain.volume<target

                    ?0.01

                    :-0.01;

            },35);

    }

    function fadeWind(target:number){

        if(!windRef.current) return;

        const wind = windRef.current;

        const interval = setInterval(()=>{

            if(Math.abs(wind.volume-target)<0.01){

                wind.volume=target;

                clearInterval(interval);

                return;

            }

            wind.volume +=

                wind.volume<target

                ?0.01

                :-0.01;

        },40);

    }

    function startCars(){

        stopCars();

        scheduleCar();

    }

    function stopCars(){

        if(carTimer.current){

            clearTimeout(carTimer.current);

        }

    }

    function scheduleCar(){

        const delay =

            20000 +

            Math.random()*70000;

        carTimer.current =

            setTimeout(()=>{

                playCar();

                scheduleCar();

            },delay);

    }

    function playCar(){

        const car =

            new Audio(

                Math.random()>.5

                ?"/sounds/car1.mp3"

                :"/sounds/car2.mp3"

            );

            registerAudio(car);

        car.volume=.12;

        car.play().catch(()=>{});

    }

    function playThunder(){

        const distance =
            Math.random();

        const delay =
            500 +
            distance * 1800;

        const volume =
            0.28 -
            distance * 0.16;

        setTimeout(()=>{

            const thunder =
                new Audio(

                    [
                        "/sounds/thunder1.mp3",
                        "/sounds/thunder2.mp3",
                        "/sounds/thunder3.mp3",
                    ][
                        Math.floor(
                            Math.random()*3
                        )
                    ]

                );
                registerAudio(thunder);

            thunder.volume = volume;

            thunder.play().catch(()=>{});

        },delay);

    }

    function stopAll(){

        rainRef.current?.pause();

        windRef.current?.pause();

        rainRef.current && (
            rainRef.current.currentTime = 0
        );

        windRef.current && (
            windRef.current.currentTime = 0
        );

        stopCars();

    }


    return{

        setRainVolume,

        fadeTo,

        fadeWind,

        startCars,

        stopCars,

        playThunder,

        stopAll,

    };

}