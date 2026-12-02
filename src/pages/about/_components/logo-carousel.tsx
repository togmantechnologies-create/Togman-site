import { motion } from "motion/react";
import { Section, SectionHeading } from "@/components/site/section.tsx";

const LOGOS = [
  { name: "Selar", src: "https://hercules-cdn.com/file_EVfBsN0JqUfXqjhJMh0M0K22" },
  { name: "SEEPCO (Sterling Oil)", src: "https://hercules-cdn.com/file_Aher8Yb64x7TiOBWUcJmGnyo" },
  { name: "Barracuda Resto Pub", src: "https://hercules-cdn.com/file_ZD2mk7HHq4NzK59ssC0Qrkxi" },
  { name: "Huawei", src: "https://hercules-cdn.com/file_ErlyS3kzr6230qqVKJVHG4r8" },
  { name: "Grandstream", src: "https://hercules-cdn.com/file_rDuefthj5ijCwHlefSY4gmmN" },
  { name: "Ivagloh International", src: "https://hercules-cdn.com/file_12hbOU6xpcZrBYXLv47jNEAL" },
  { name: "Hikvision", src: "https://hercules-cdn.com/file_V2pqij9LRkx87v0JHB3wRt0P" },
  { name: "Ring Tech Global", src: "https://hercules-cdn.com/file_TEPbja93fVT1kmSn0To2JN2A" },
  { name: "Client logo", src: "https://hercules-cdn.com/file_uw63E0TTUjT1fiCCNTtVMxK9" },
  { name: "IBM", src: "https://hercules-cdn.com/file_SAUZslo9a5IrZQmiqQ18U9gx" },
  { name: "Schneider Electric", src: "https://hercules-cdn.com/file_2tqJr5xp8eToiw3SciE2ipij" },
] as const;

// The list is rendered twice so shifting by -50% loops seamlessly.
const TRACK = [...LOGOS, ...LOGOS];

export default function LogoCarousel() {
  return (
    <Section id="trusted-by" className="overflow-hidden">
      <SectionHeading
        eyebrow="Trusted by"
        title="Clients & Partners We Work With"
        align="center"
      />
      <div className="relative pt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.ul
          className="flex w-max gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {TRACK.map((logo, i) => (
            <li
              key={`${logo.src}-${i}`}
              aria-hidden={i >= LOGOS.length}
              className="flex h-28 w-48 shrink-0 items-center justify-center rounded-xl border bg-white p-4 shadow-sm md:h-32 md:w-56"
            >
              <img
                src={logo.src}
                alt={i >= LOGOS.length ? "" : logo.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}
