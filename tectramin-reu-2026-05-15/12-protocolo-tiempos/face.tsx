import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";

export default function ProtocoloTiemposFace() {
  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col p-12 @lg:p-20">
      <div className="flex items-end justify-between mb-14">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-3"
          >
            <div className="h-px w-10 bg-primary" />
            <TextContent
              content={blocks.eyebrow.content}
              className="text-2xl text-muted-foreground font-normal"
              data-content-keys={["eyebrow"]}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <TextContent
              content={blocks.heading.content}
              className="text-5xl @md:text-6xl @xl:text-7xl font-semibold tracking-[-0.03em] leading-none text-foreground"
              data-content-keys={["heading"]}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TextContent
              content={blocks.subheading.content}
              className="text-2xl @xl:text-3xl text-muted-foreground font-normal mt-5 leading-snug"
              data-content-keys={["subheading"]}
            />
          </motion.div>
        </div>
        <div className="hidden @lg:block text-2xl text-muted-foreground font-normal tabular-nums">12 / 14</div>
      </div>

      <div className="flex-1 grid grid-cols-1 @lg:grid-cols-2 gap-8 @lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-10 @lg:p-14 flex flex-col"
        >
          <TextContent
            content={blocks.blockLabel.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["blockLabel"]}
          />
          <TextContent
            content={blocks.blockTime.content}
            className="text-5xl @xl:text-6xl text-foreground font-semibold mt-6 tracking-[-0.03em] leading-none"
            data-content-keys={["blockTime"]}
          />
          <div className="mt-8 h-px w-16 bg-border" />
          <TextContent
            content={blocks.blockDesc.content}
            className="text-2xl text-muted-foreground font-normal mt-8 leading-snug"
            data-content-keys={["blockDesc"]}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="bg-card border border-border rounded-2xl p-10 @lg:p-14 flex flex-col"
        >
          <TextContent
            content={blocks.nonBlockLabel.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["nonBlockLabel"]}
          />
          <TextContent
            content={blocks.nonBlockTime.content}
            className="text-5xl @xl:text-6xl text-foreground font-semibold mt-6 tracking-[-0.03em] leading-none"
            data-content-keys={["nonBlockTime"]}
          />
          <div className="mt-8 h-px w-16 bg-border" />
          <TextContent
            content={blocks.nonBlockDesc.content}
            className="text-2xl text-muted-foreground font-normal mt-8 leading-snug"
            data-content-keys={["nonBlockDesc"]}
          />
        </motion.div>
      </div>
    </div>
  );
}
