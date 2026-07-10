"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { registerAudio } from "@/lib/audio";
import { register } from "module";

const tracks = [
  {
    title: "Rain Study",
    artist: "hehe. radio",
    src: "/music/rain-study.mp3",
  },
  {
    title: "Night Coffee",
    artist: "hehe. radio",
    src: "/music/night-coffee.mp3",
  },
  {
    title: "Window Dreams",
    artist: "hehe. radio",
    src: "/music/window-dreams.mp3",
  },
];

type Props = {
  lampOn: boolean;
};

export default function Radio({
  lampOn,
}: Props) {
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [trackIndex, setTrackIndex] = useState(-1);

  useEffect(()=>{

      return()=>{

          audioRef.current?.pause();

          if(audioRef.current){

              audioRef.current.currentTime = 0;
          }

      };

  },[]);

  function nextTrack(e: React.MouseEvent) {
    e.stopPropagation();

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const next = trackIndex + 1;

    if (next >= tracks.length) {
      setTrackIndex(-1);
      audioRef.current = null;
      return;
    }

    const audio = new Audio(tracks[next].src);

    registerAudio(audio);

    audio.loop = true;
    audio.volume = 0.22;

    audio.play();

    audioRef.current = audio;

    setTrackIndex(next);
  }

  const current =
    trackIndex === -1
      ? {
          title: "Standby",
          artist: "Click to play",
        }
      : tracks[trackIndex];

  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={nextTrack}
      className="
      absolute
      left-40
      bottom-14
      z-40

      h-36
      w-48

      rounded-2xl

      border
      border-[#C79E66]

      bg-gradient-to-b
      from-[#F7E7C6]
      to-[#DAB885]

      shadow-2xl
      "
    >
      {/* Display */}

      <motion.div

        animate={{

            filter:

            lampOn

            ? "brightness(1)"

            : "brightness(1.45)",

            boxShadow:

            lampOn

            ? "0 0 0 rgba(0,0,0,0)"

            : "0 0 20px rgba(80,255,150,.28)",

        }}

        transition={{

            duration:.45,

        }}

        className="
        absolute

        left-1/2
        top-3

        w-36

        -translate-x-1/2

        rounded-md

        bg-neutral-900

        px-2
        py-1

        text-center
        "

    >
        <p
          className={`
          truncate

          text-[10px]

          font-semibold

          ${

          lampOn

          ? "text-green-400"

          : "text-green-300"

          }
          `}
          >
          {current.title}
        </p>

        <p 
          className={`
            truncate 
            
            text-[8px] 
            
            ${

            lampOn

            ? "text-neutral-400"

            : "text-neutral-200"

            }
          `}
          >
          {current.artist}
        </p>
        
      </motion.div>

      {/* Speakers */}

      <div className="absolute left-4 top-16 h-14 w-14 rounded-full border-4 border-[#8A6946] bg-[#B98A5A]" />

      <div className="absolute right-4 top-16 h-14 w-14 rounded-full border-4 border-[#8A6946] bg-[#B98A5A]" />

      {/* Cassette */}

      <div
        className="
        absolute

        left-1/2
        top-[58px]

        h-10
        w-20

        -translate-x-1/2

        rounded

        bg-[#3F3F46]
        "
      >
        <motion.div
          animate={
            trackIndex === -1
              ? {}
              : {
                  rotate: 360,
                }
          }
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear",
          }}
          className="
          absolute
          left-3
          top-2

          h-4
          w-4

          rounded-full

          bg-neutral-300
          "
        />

        <motion.div
          animate={
            trackIndex === -1
              ? {}
              : {
                  rotate: -360,
                }
          }
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear",
          }}
          className="
          absolute
          right-3
          top-2

          h-4
          w-4

          rounded-full

          bg-neutral-300
          "
        />
      </div>

      {/* Track Indicators */}

      <div
        className="
        absolute

        bottom-3
        left-1/2

        flex

        -translate-x-1/2

        gap-2
        "
      >
        {tracks.map((_, i) => (
          <div
            key={i}
            className={`
              h-2
              w-5
              rounded-full
              transition-all

              ${
                trackIndex === i
                  ? "bg-violet-500"
                  : "bg-neutral-300"
              }
            `}
          />
        ))}
      </div>
    </motion.button>
  );
}