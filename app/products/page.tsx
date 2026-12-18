"use client";

import Image from "next/image";
import Link from "next/link";
import inspectionImg from "@/app/assets/inspection.jpg";
import bannerImg from "@/app/assets/banner.png";
import experienceImg from "@/app/assets/experience.jpg";
import machineToolImg from "@/app/assets/sector-machine-tool.jpg";
import automobileImg from "@/app/assets/sector-automobile.jpg";
import oilGasImg from "@/app/assets/sector-oil-gas.jpg";
import contactImg from "@/app/assets/contact.jpg";
import { Button, Card, CardContent, Chip, Paper } from "@mui/material";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import StraightenIcon from "@mui/icons-material/Straighten";
import VerifiedIcon from "@mui/icons-material/Verified";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const services = [
  {
    title: "CNC Turning & Precision Turning",
    desc: "High-accuracy OD/ID turning, facing, grooving, threading, and boring job work.",
    image: bannerImg,
  },
  {
    title: "VMC Milling & Profile Machining",
    desc: "Precision vertical milling, pocketing, and complex 3D profile machining.",
    image: machineToolImg,
  },
  {
    title: "Drilling, Tapping, Reaming & Boring",
    desc: "Accurate hole-making and finishing operations to tight tolerances.",
    image: experienceImg,
  },
  {
    title: "Heavy Component Machining",
    desc: "Robust machining support for large and heavy industrial parts.",
    image: oilGasImg,
  },
  {
    title: "Industrial Component Machining",
    desc: "Precision parts for pumps, valves, machinery, and process industries.",
    image: automobileImg,
  },
  {
    title: "Fabrication Component Machining",
    desc: "Post-fabrication machining for structural and welded assemblies.",
    image: machineToolImg,
  },
  {
    title: "Die & Mold Machining",
    desc: "Precision tooling, die plates, and mold components.",
    image: inspectionImg,
  },
  {
    title: "Customized Component Manufacturing",
    desc: "Tailor-made parts built to your exact engineering specifications.",
    image: experienceImg,
  },
  {
    title: "Prototype & Batch Production",
    desc: "Flexible support from single prototypes to recurring batch quantities.",
    image: bannerImg,
  },
  {
    title: "Machining as per Customer Drawings",
    desc: "Strict adherence to CAD drawings, tolerances, and material specs.",
    image: contactImg,
  },
  {
    title: "Complex Component Machining",
    desc: "Multi-setup, high-precision engineering components.",
    image: experienceImg,
  },
  {
    title: "Industrial & Engineering Job Work",
    desc: "Reliable end-to-end CNC & VMC job work under one roof.",
    image: automobileImg,
  },
];

const inspectionTools = [
  "0–300mm Linear Scale Vernier Caliper",
  "0–300mm Dial Type Vernier Caliper",
  "0–200mm Dial Depth Vernier Caliper",
  "Outside Micrometers (0–200mm Range)",
  "Dial Bore Gauges (18–160mm Range)",
  "Thread Gauge & 1–25mm Radius Gauge",
  "0–25mm Plunger & 0–1mm Poppet Dial Indicators",
  "Degree Protractor & 90° Std Angle",
];

const strengths = [
  "Customer drawing and specification-oriented machining",
  "CNC and VMC job-work capability under one service provider",
  "Focus on dimensional accuracy and process discipline",
  "Support for prototype as well as batch requirements",
  "Practical manufacturing coordination and technical communication",
  "Commitment to quality, delivery, and customer satisfaction",
];

export default function ProductsPage() {
  return (
    <div className="bg-white text-zinc-900">
      {/* Hero Section */}
      <section className="bg-[#04122b] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <Chip
            label="PRODUCTS & SERVICES"
            size="small"
            className="!mb-4 !border !border-sky-400/40 !bg-sky-500/15 !px-1.5 !text-xs !font-bold !tracking-widest !text-sky-300"
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Precision Machining &amp;{" "}
            <span className="text-sky-400">Engineering Solutions</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Comprehensive CNC Turning, VMC Milling, custom component
            manufacturing, and quality-assured job work tailored to your
            technical drawings.
          </p>
        </div>
      </section>

      {/* Key Services & Capabilities */}
      <section className="bg-white pb-4 pt-10 sm:pb-6 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <PrecisionManufacturingIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Key Services &amp; Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card
                key={service.title}
                elevation={0}
                className="group !overflow-hidden !rounded-2xl !border !border-zinc-200/90 !bg-white !shadow-sm transition-all duration-200 hover:!-translate-y-1 hover:!border-sky-400 hover:!shadow-md"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="!p-5">
                  <h3 className="text-base font-bold text-zinc-900">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Inspection Facilities */}
      <section className="bg-white pb-4 pt-4 sm:pb-6 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <StraightenIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Inspection &amp; Quality Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {inspectionTools.map((tool) => (
                <Paper
                  key={tool}
                  elevation={0}
                  className="flex items-center gap-2.5 !rounded-xl !border !border-zinc-200 !bg-slate-50/70 !px-4 !py-3.5 text-xs font-semibold text-zinc-800 sm:text-sm"
                >
                  <VerifiedIcon className="!h-4 !w-4 !shrink-0 !text-sky-600" />
                  <span>{tool}</span>
                </Paper>
              ))}
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-zinc-200/80 shadow-lg shadow-sky-950/5 lg:col-span-5 lg:min-h-full">
              <Image
                src={inspectionImg}
                alt="Precision Inspection & Metrology Facilities at Nexture Industries"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us + CTA */}
      <section className="bg-white pb-10 pt-4 sm:pb-14 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#04122b] via-[#071f44] to-[#0a2a5e] p-8 text-white shadow-xl sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Why Work With Nexture Industries Co.
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {strengths.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircleIcon className="!mt-0.5 !h-4 !w-4 !shrink-0 !text-sky-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
                <p className="mb-3 text-sm text-sky-200">
                  Have a drawing or requirement ready?
                </p>
                <Button
                  component={Link}
                  href="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  className="!rounded-xl !bg-sky-500 !px-7 !py-3 !text-sm !font-semibold !normal-case !text-white !shadow-md !shadow-sky-500/25 hover:!bg-sky-400"
                >
                  Request a Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
