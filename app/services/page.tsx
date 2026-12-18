"use client";

import Image from "next/image";
import Link from "next/link";
import bannerImg from "@/app/assets/banner.png";
import experienceImg from "@/app/assets/experience.jpg";
import inspectionImg from "@/app/assets/inspection.jpg";
import machineToolImg from "@/app/assets/sector-machine-tool.jpg";
import automobileImg from "@/app/assets/sector-automobile.jpg";
import contactImg from "@/app/assets/contact.jpg";
import { Button, Card, CardContent, Chip, Paper } from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const qualityPractices = [
  {
    title: "Drawing & Requirement Review",
    desc: "Thorough review of customer drawings, tolerances, and technical requirements before machining.",
    image: contactImg,
  },
  {
    title: "Process & Tooling Selection",
    desc: "Selection of optimal machining processes, cutting tools, and rigid work-holding methods.",
    image: machineToolImg,
  },
  {
    title: "In-Process Dimensional Checks",
    desc: "Continuous dimensional checks at critical machining stages to prevent deviations.",
    image: inspectionImg,
  },
  {
    title: "Final Quality Verification",
    desc: "Final dimensional verification against all applicable drawing and tolerance requirements.",
    image: experienceImg,
  },
  {
    title: "Careful Handling & Packing",
    desc: "Proper part identification, surface protection, and secure packing of finished components.",
    image: automobileImg,
  },
  {
    title: "Transparent Communication",
    desc: "Proactive customer communication regarding technical clarifications and delivery status.",
    image: bannerImg,
  },
];

const strengths = [
  "Advanced CNC & VMC Machining Facilities",
  "Skilled & Experienced Technical Team",
  "High-Precision Machining Capabilities",
  "Quality Assurance & Inspection",
  "On-Time Delivery Commitment",
  "Competitive Machining Rates",
  "Customer Satisfaction",
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-zinc-900">
      {/* Hero Section */}
      <section className="bg-[#04122b] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <Chip
            label="OUR SERVICES"
            size="small"
            className="!mb-4 !border !border-sky-400/40 !bg-sky-500/15 !px-1.5 !text-xs !font-bold !tracking-widest !text-sky-300"
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Quality &amp;{" "}
            <span className="text-sky-400">Manufacturing Services</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Disciplined CNC &amp; VMC machining, strict in-process quality
            checks, and dedicated engineering support for OEMs and industrial
            clients.
          </p>
        </div>
      </section>

      {/* Quality & Manufacturing Practices */}
      <section className="bg-white pb-4 pt-10 sm:pb-6 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <VerifiedUserIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Quality &amp; Manufacturing Practices
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {qualityPractices.map((practice) => (
              <Card
                key={practice.title}
                elevation={0}
                className="group !overflow-hidden !rounded-2xl !border !border-zinc-200/90 !bg-white !shadow-sm transition-all duration-200 hover:!-translate-y-1 hover:!border-sky-400 hover:!shadow-md"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={practice.image}
                    alt={practice.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="!p-5">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon className="!h-5 !w-5 !shrink-0 !text-sky-600" />
                    <h3 className="text-base font-bold text-zinc-900">
                      {practice.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {practice.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-white pb-4 pt-4 sm:pb-6 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <EngineeringIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Our Core Strengths
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {strengths.map((item) => (
                <Paper
                  key={item}
                  elevation={0}
                  className="flex items-center gap-2.5 !rounded-xl !border !border-zinc-200 !bg-slate-50/70 !px-4 !py-3.5 text-xs font-semibold text-zinc-800 sm:text-sm"
                >
                  <CheckCircleIcon className="!h-4 !w-4 !shrink-0 !text-sky-600" />
                  <span>{item}</span>
                </Paper>
              ))}
            </div>

            <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-zinc-200/80 shadow-lg shadow-sky-950/5 lg:col-span-5 lg:min-h-full">
              <Image
                src={experienceImg}
                alt="Nexture Industries Core Strengths & CNC/VMC Facilities"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer & Industry Support */}
      <section className="bg-white pb-10 pt-4 sm:pb-14 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#04122b] via-[#071f44] to-[#0a2a5e] p-8 text-white shadow-xl sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-2 text-sky-400">
                  <SupportAgentIcon className="!h-6 !w-6" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Customer &amp; Industry Support
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Partner With Nexture Industries Co.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  We welcome enquiries from OEMs, engineering companies, machine
                  builders, fabrication units, maintenance teams, and industrial
                  customers looking for CNC/VMC machining job work. Share your
                  component drawings, material details, required quantity, and
                  inspection criteria for technical review and quotation.
                </p>
              </div>

              <Button
                component={Link}
                href="/contact"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                className="!shrink-0 !rounded-xl !bg-sky-500 !px-7 !py-3 !text-sm !font-semibold !normal-case !text-white !shadow-md !shadow-sky-500/25 hover:!bg-sky-400"
              >
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
