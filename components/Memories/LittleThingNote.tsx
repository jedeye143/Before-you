"use client";

import { motion } from "framer-motion";
import { LittleThingItem } from "@/types/story";

interface LittleThingNoteProps {
  item: LittleThingItem;
  index: number;
}

/**
 * Renders an ordinary moment as a tactile handwritten note, sticky note,
 * postcard, or polaroid.
 */
export function LittleThingNote({ item, index }: LittleThingNoteProps) {
  const formatStyles: Record<LittleThingItem["format"], string> = {
    sticky:
      "bg-[#f7ecc8] border-[#e6d6a3] shadow-[0_12px_28px_-12px_rgba(80,65,40,0.25)]",
    postcard:
      "bg-[#fffdf9] border-[#dfd3c3] shadow-[0_14px_30px_-14px_rgba(43,37,34,0.2)]",
    polaroid:
      "bg-[#fffdf9] border-[#e8dfd4] pb-7 shadow-[0_16px_32px_-14px_rgba(43,37,34,0.22)]",
    handwritten:
      "bg-[#faf4ea] border-[#e4d8c8] shadow-[0_12px_28px_-12px_rgba(43,37,34,0.18)]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotate: `${item.tilt}deg` }}
      whileHover={{ y: -5, rotate: 0, transition: { duration: 0.35 } }}
      className={`paper-texture relative rounded-sm border p-6 transition-shadow duration-300 ${formatStyles[item.format]}`}
    >
      {/* Subtle translucent washi tape on top */}
      <div
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-14 bg-[#e5b8b0]/55 rotate-1 rounded-[1px]"
      />

      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#8c7a6b] mb-3">
        <span>{item.category}</span>
        {item.timestamp && <span>{item.timestamp}</span>}
      </div>

      {item.format === "polaroid" && (
        <div className="mb-4 w-full overflow-hidden rounded-[2px] bg-[#ebe3d6] flex items-center justify-center">
          {item.imageSrc ? (
            <img
              src={item.imageSrc}
              alt={item.title}
              loading="lazy"
              className="w-full h-auto max-h-72 object-contain"
            />
          ) : (
            <div className="py-8">
              <span className="font-serif italic text-sm text-[#7a6b5e]">
                {item.title}
              </span>
            </div>
          )}
        </div>
      )}

      {item.format !== "polaroid" && (
        <h3 className="font-serif text-lg text-[#2b2522] mb-2">{item.title}</h3>
      )}

      <p className="text-sm leading-relaxed text-[#524740] font-light">
        {item.note}
      </p>
    </motion.div>
  );
}
