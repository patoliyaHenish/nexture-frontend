"use client";

import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BuildIcon from "@mui/icons-material/Build";
import ChairIcon from "@mui/icons-material/Chair";
import SettingsIcon from "@mui/icons-material/Settings";
import LayersIcon from "@mui/icons-material/Layers";

const capabilities = [
  {
    capacity: "2500Mn T",
    label: "Component Manufacturing",
    icon: <PrecisionManufacturingIcon className="!h-8 !w-8 !text-sky-600" />,
  },
  {
    capacity: "2000Mn T",
    label: "Automobile Component",
    icon: <DirectionsCarIcon className="!h-8 !w-8 !text-sky-600" />,
  },
  {
    capacity: "1500Mn T",
    label: "Tool Manufacturing",
    icon: <BuildIcon className="!h-8 !w-8 !text-sky-600" />,
  },
  {
    capacity: "2000Mn T",
    label: "Furniture Component",
    icon: <ChairIcon className="!h-8 !w-8 !text-sky-600" />,
  },
  {
    capacity: "1000Mn T",
    label: "Casting Component",
    icon: <SettingsIcon className="!h-8 !w-8 !text-sky-600" />,
  },
  {
    capacity: "1000Mn T",
    label: "Surface Treatment",
    icon: <LayersIcon className="!h-8 !w-8 !text-sky-600" />,
  },
];

export default function ManufacturingCapabilities() {
  return (
    <section className="w-full bg-white pb-10 pt-4 text-zinc-900 sm:pb-14 sm:pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[1.5px] w-8 bg-sky-500/70" />
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            <span className="text-xs font-semibold tracking-wide text-sky-600 sm:text-sm">
              Our Capacity
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            Our Manufacturing Capabilities
          </h2>
        </div>

        {/* Oval Capability Cards */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {capabilities.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col items-center justify-center rounded-full border border-zinc-200/90 bg-slate-50/70 px-4 py-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400 hover:bg-white hover:shadow-lg hover:shadow-sky-900/5"
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>

              <span className="my-3 h-6 w-px bg-zinc-300" />

              <p className="text-base font-extrabold text-sky-600 sm:text-lg">
                {item.capacity}
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-zinc-700 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
