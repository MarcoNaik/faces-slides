import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";

export default function ProtocoloCanalesFace() {
  const channels = blocks.channels.rows;

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col p-12 @lg:p-20">
      <div className="flex items-end justify-between mb-12">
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
        <div className="hidden @lg:block text-2xl text-muted-foreground font-normal tabular-nums">11 / 14</div>
      </div>

      <div className="flex-1 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-[1fr_1fr] gap-x-12 pb-5 border-b border-border"
        >
          <TextContent
            content={blocks.colModuleTitle.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["colModuleTitle"]}
          />
          <TextContent
            content={blocks.colOwnerTitle.content}
            className="text-2xl text-muted-foreground font-normal"
            data-content-keys={["colOwnerTitle"]}
          />
        </motion.div>

        <div className="flex-1 flex flex-col justify-center">
          {channels.map((ch, i) => (
            <motion.div
              key={ch.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
              className="grid grid-cols-[1fr_1fr] gap-x-12 py-6 border-b border-border"
            >
              <TextContent
                content={ch.name}
                className="text-3xl text-foreground font-normal"
                data-content-keys={[`channels.rows.${i}.name`]}
              />
              <TextContent
                content={ch.owner}
                className="text-3xl text-muted-foreground font-normal"
                data-content-keys={[`channels.rows.${i}.owner`]}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="pt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2"
        >
          <TextContent
            content={blocks.coreNoteLabel.content}
            className="text-xl text-muted-foreground font-normal"
            data-content-keys={["coreNoteLabel"]}
          />
          <TextContent
            content={blocks.coreNoteNames.content}
            className="text-xl text-foreground font-normal"
            data-content-keys={["coreNoteNames"]}
          />
        </motion.div>
      </div>
    </div>
  );
}
