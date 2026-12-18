"use client";

import Image from "next/image";
import experienceImg from "@/app/assets/experience.jpg";
import { Button, Card, CardContent, Chip } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import EngineeringIcon from "@mui/icons-material/Engineering";
import VerifiedIcon from "@mui/icons-material/Verified";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const highlights = [
  {
    value: "16+",
    label: "Years of Experience",
    description: "Proven expertise in the machine tools industry",
    icon: <WorkspacePremiumIcon className="!h-7 !w-7 !text-white" />,
  },
  {
    value: "CNC & VMC",
    label: "Precision Job Work",
    description: "High-accuracy turning, milling, and complex components",
    icon: <PrecisionManufacturingIcon className="!h-7 !w-7 !text-white" />,
  },
  {
    value: "Custom",
    label: "Machine Manufacturing",
    description: "End-to-end design and development solutions",
    icon: <EngineeringIcon className="!h-7 !w-7 !text-white" />,
  },
  {
    value: "100%",
    label: "Quality & Trust",
    description: "Strict inspection and reliable on-time delivery",
    icon: <VerifiedIcon className="!h-7 !w-7 !text-white" />,
  },
];

export default function Experience() {
  return (
    <section className="relative w-full overflow-hidden bg-white pb-4 pt-10 text-zinc-900 sm:pb-6 sm:pt-14">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-8">
          <Chip
            label="OUR LEGACY"
            size="small"
            className="!border !border-sky-200 !bg-sky-50 !px-1.5 !text-xs !font-bold !tracking-widest !text-sky-700"
          />
        </div>

        {/* Main 2-Column Content: Cards (Left) + Image (Right) */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Cards Grid */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:col-span-7">
            {highlights.map((item) => (
              <Card
                key={item.label}
                elevation={0}
                className="group relative !overflow-hidden !rounded-2xl !border !border-zinc-200/80 !bg-white !shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:!-translate-y-1.5 hover:!border-sky-400 hover:!shadow-[0_20px_40px_rgba(2,132,199,0.12)]"
              >
                {/* Top Accent Bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 to-blue-600 opacity-80 transition-opacity group-hover:opacity-100" />

                <CardContent className="!p-4 sm:!p-6">
                  <div className="mb-3 inline-flex rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 p-2.5 shadow-md shadow-sky-500/20 sm:mb-5 sm:p-3">
                    {item.icon}
                  </div>

                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
                    {item.value}
                  </p>
                  <h3 className="mt-1 text-xs font-bold text-sky-700 sm:mt-1.5 sm:text-base">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:mt-2 sm:text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right-Side Image */}
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-zinc-200/80 shadow-xl shadow-sky-950/10 lg:col-span-5 lg:min-h-full">
            <Image
              src={experienceImg}
              alt="Precision CNC and VMC machined components at Nexture Industries"
              fill
              className="object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#04122b] via-[#071f44] to-[#0a2a5e] px-6 py-6 text-white shadow-lg shadow-sky-950/10 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-base font-bold text-white sm:text-lg">
              Looking for a reliable precision machining partner?
            </p>
            <p className="mt-0.5 text-xs text-sky-200/90 sm:text-sm">
              Serving industrial clients across Vadodara &amp; Gujarat with
              certified quality.
            </p>
          </div>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            className="!shrink-0 !rounded-xl !bg-sky-500 !px-6 !py-2.5 !text-sm !font-semibold !normal-case !text-white !shadow-md !shadow-sky-500/25 hover:!bg-sky-400"
          >
            Request a Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
