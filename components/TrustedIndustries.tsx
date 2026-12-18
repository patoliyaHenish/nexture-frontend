"use client";

import Image from "next/image";
import { Button, IconButton } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";

import oilGasImg from "@/app/assets/sector-oil-gas.jpg";
import machineToolImg from "@/app/assets/sector-machine-tool.jpg";
import automobileImg from "@/app/assets/sector-automobile.jpg";

const industries = [
  {
    name: "Oil & Gas Industry",
    detail: "Energy sector expertise",
    image: oilGasImg,
    href: "/products",
    icon: <LocalGasStationIcon className="!h-4 !w-4 !text-sky-600" />,
  },
  {
    name: "Machine Tool Industry",
    detail: "Engineering and tooling services",
    image: machineToolImg,
    href: "/products",
    icon: <PrecisionManufacturingIcon className="!h-4 !w-4 !text-sky-600" />,
  },
  {
    name: "Automobile Industry",
    detail: "Vehicle parts production",
    image: automobileImg,
    href: "/products",
    icon: <DirectionsCarIcon className="!h-4 !w-4 !text-sky-600" />,
  },
];

export default function TrustedIndustries() {
  return (
    <section className="w-full bg-white pb-4 pt-4 text-zinc-900 sm:pb-6 sm:pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wide text-sky-600 sm:text-sm">
                Industries We Serve
              </span>
              <span className="h-[1.5px] w-12 bg-sky-500/60" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Trusted by Leading Industries
            </h2>
          </div>

          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            className="!rounded-full !bg-sky-600 !px-6 !py-2.5 !text-sm !font-semibold !normal-case !text-white !shadow-sm hover:!bg-sky-700"
          >
            Read More
          </Button>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {industries.map((item) => (
            <div
              key={item.name}
              className="group block rounded-2xl transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Sector Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200/80 shadow-sm lg:aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Sector Details */}
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 transition-colors group-hover:text-sky-600 sm:text-xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-500">
                    {item.icon}
                    <span>{item.detail}</span>
                  </p>
                </div>

                <IconButton
                  aria-label={`Explore ${item.name}`}
                  className="!h-10 !w-10 !shrink-0 !border !border-zinc-300 !text-zinc-700 transition-colors group-hover:!border-sky-600 group-hover:!bg-sky-600 group-hover:!text-white"
                >
                  <NorthEastIcon className="!h-4 !w-4" />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
