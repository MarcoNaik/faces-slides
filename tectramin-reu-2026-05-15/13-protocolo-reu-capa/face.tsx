import React from "react";
import { motion } from "motion/react";
import { blocks } from "./face.content.json";
import { TextContent } from "@/components/ui/text-content";
import { Icon } from "@/components/ui/icon";

export default function ProtocoloReuCapaFace() {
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
        <div className="hidden @lg:block text-2xl text-muted-foreground font-normal tabular-nums">13 / 14</div>
      </div>

      <div className="flex-1 grid grid-cols-1 @lg:grid-cols-2 gap-8 @lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-10 @lg:p-14 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="calendar-clock" size={20} className="text-primary" />
            </div>
            <TextContent
              content={blocks.weeklyTitle.content}
              className="text-3xl font-semibold text-foreground"
              data-content-keys={["weeklyTitle"]}
            />
          </div>

          <TextContent
            content={blocks.weeklyStat.content}
            className="text-4xl @xl:text-5xl text-foreground font-semibold tracking-[-0.02em] leading-none"
            data-content-keys={["weeklyStat"]}
          />

          <TextContent
            content={blocks.weeklyDesc.content}
            className="text-2xl text-muted-foreground font-normal mt-6 leading-snug"
            data-content-keys={["weeklyDesc"]}
          />

          <div className="mt-auto pt-8 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <TextContent
                content={blocks.weeklyMain.content}
                className="text-2xl text-foreground font-normal"
                data-content-keys={["weeklyMain"]}
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-muted-foreground/40 flex-shrink-0" />
              <TextContent
                content={blocks.weeklyAlt.content}
                className="text-2xl text-muted-foreground font-normal"
                data-content-keys={["weeklyAlt"]}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="bg-card border border-border rounded-2xl p-10 @lg:p-14 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="video" size={20} className="text-primary" />
            </div>
            <TextContent
              content={blocks.trainingTitle.content}
              className="text-3xl font-semibold text-foreground"
              data-content-keys={["trainingTitle"]}
            />
          </div>

          <TextContent
            content={blocks.trainingStat.content}
            className="text-3xl text-foreground font-semibold tracking-[-0.02em] leading-none"
            data-content-keys={["trainingStat"]}
          />

          <TextContent
            content={blocks.trainingDesc.content}
            className="text-2xl text-muted-foreground font-normal mt-6 leading-snug"
            data-content-keys={["trainingDesc"]}
          />
        </motion.div>
      </div>
    </div>
  );
}
