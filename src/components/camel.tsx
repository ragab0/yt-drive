"use client";
import Image from "next/image";
import TravelerStatic from "@/constants/traveler-static";
import TravelerGif from "@/constants/traveler.gif";
import { motion } from "motion/react";

export function Camel() {
  return (
    <motion.div
      className="text-fg h-16 w-[100px] group translate-x-[40%]"
      aria-hidden={true}
      animate={{ y: [0, -0.5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <TravelerStatic
        width={70}
        height={100}
        className="w-full h-full pointer-events-none dark:invert group-hover:opacity-0 scale-120"
      />
      <Image
        alt="Traveler Camel"
        src={TravelerGif}
        width={40}
        height={50}
        className="absolute inset-0 m-auto object-contain pointer-events-none hidden group-hover:block"
      />
    </motion.div>
  );
}
