import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { controls } from "./face.controls.json";
import { TextContent } from "@/components/ui/text-content";

export default function PortadaFace() {
  const alignment = controls.alignment?.value ?? "Izquierda";
  const isCenter = alignment === "Centro";

  const alignClass = isCenter ? "items-center text-center" : "items-start text-left";

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col justify-between p-12 @lg:p-24">
      <div className="flex justify-between">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex items-center gap-3"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
          <TextContent
            content={blocks.eyebrow.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["eyebrow"]}
          />
        </motion.div>
      </div>

      <div className={`flex-1 flex flex-col justify-center ${alignClass} gap-6 @lg:gap-8`}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <TextContent
            content={blocks.title.content}
            className="text-7xl @md:text-8xl @xl:text-[180px] font-bold tracking-[-0.04em] leading-[0.9] text-foreground"
            data-content-keys={["title"]}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4"
        >
          {!isCenter && <div className="h-px w-24 bg-border" />}
          <TextContent
            content={blocks.subtitle.content}
            className="text-3xl @lg:text-4xl text-muted-foreground font-normal"
            data-content-keys={["subtitle"]}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex justify-end items-end"
      >
        <div className="hidden @lg:flex items-center gap-3 text-muted-foreground">
          <div className="h-px w-16 bg-border" />
          <span className="text-2xl font-mono tabular-nums">01 / 12</span>
        </div>
      </motion.div>
    </div>
  );
}
