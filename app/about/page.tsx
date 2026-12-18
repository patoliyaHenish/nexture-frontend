"use client";

import { Avatar, Card, CardContent, Chip, Divider, Paper } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import FactoryIcon from "@mui/icons-material/Factory";
import GroupsIcon from "@mui/icons-material/Groups";
import VerifiedIcon from "@mui/icons-material/Verified";
import PersonIcon from "@mui/icons-material/Person";
import AssignmentIcon from "@mui/icons-material/Assignment";
import TuneIcon from "@mui/icons-material/Tune";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import BusinessIcon from "@mui/icons-material/Business";

const leadership = [
  {
    name: "Bhavesh Khunt",
    role: "Proprietor — Sales Head",
    description:
      "Leading client partnerships, technical enquiries, and business growth across Gujarat's industrial hubs.",
  },
  {
    name: "Bhavyang Modi",
    role: "Care Taker — Plant Head",
    description:
      "Overseeing CNC/VMC production, process planning, quality inspection, and on-time delivery.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Enquiry & Drawing Review",
    desc: "Understand component details, material, quantity, and tolerance requirements.",
    icon: <AssignmentIcon className="!h-5 !w-5 !text-sky-600" />,
  },
  {
    step: "02",
    title: "Process Planning",
    desc: "Decide machining sequence, work holding, tooling, and inspection approach.",
    icon: <TuneIcon className="!h-5 !w-5 !text-sky-600" />,
  },
  {
    step: "03",
    title: "Machining Execution",
    desc: "Carry out CNC/VMC operations as per approved requirements.",
    icon: <BuildCircleIcon className="!h-5 !w-5 !text-sky-600" />,
  },
  {
    step: "04",
    title: "Inspection",
    desc: "Verify critical dimensions using calibrated measuring instruments.",
    icon: <FactCheckIcon className="!h-5 !w-5 !text-sky-600" />,
  },
  {
    step: "05",
    title: "Delivery",
    desc: "Prepare completed components with careful packing for customer dispatch.",
    icon: <LocalShippingIcon className="!h-5 !w-5 !text-sky-600" />,
  },
];

const equipment = [
  {
    type: "CNC Turning Machine",
    make: "ACE Designer (Bengaluru)",
    model: "Super Jobber 10LM",
    ops: "OD/ID turning, facing, grooving, threading, and boring.",
  },
  {
    type: "VMC Machining Center",
    make: "Cosmos Impex India Pvt. Ltd. (Vadodara)",
    model: "CVM 1160",
    ops: "Milling, drilling, tapping, pocketing, and profile machining.",
  },
  {
    type: "Automatic Hinge Type Bandsaw",
    make: "Universal Machine Tools (Bhavnagar)",
    model: "SMMT-03-HD",
    ops: "Precision raw material cutting.",
  },
  {
    type: "Pillar Type Vertical Drilling Machine",
    make: "Marsel (Rajkot)",
    model: "Standard Industrial",
    ops: "Accurate vertical drilling operations.",
  },
  {
    type: "Manual Adjustable Fork Stacker",
    make: "Nilkamal (Ahmedabad)",
    model: "NKMSA1016 (1500mm / 1600kg)",
    ops: "Safe heavy material handling.",
  },
];

const clients = [
  {
    name: "J.P Industries (Ankleshwar)",
    initials: "JP",
    logoUrl: "https://www.google.com/s2/favicons?domain=jpel.in&sz=128",
  },
  {
    name: "Jaiko Industries (Ankleshwar)",
    initials: "JI",
    logoUrl: "https://www.google.com/s2/favicons?domain=jpel.in&sz=128",
  },
  {
    name: "Santo Engineering Co. Pvt. Ltd. (Palej)",
    initials: "SE",
    logoUrl: "https://www.google.com/s2/favicons?domain=santo.in&sz=128",
  },
  {
    name: "Dharma Engineering (Ankleshwar)",
    initials: "DE",
    logoUrl: "https://www.google.com/s2/favicons?domain=dharmaengg.com&sz=128",
  },
  {
    name: "Auro Pumps Pvt. Ltd. (Palej)",
    initials: "AP",
    logoUrl: "https://www.google.com/s2/favicons?domain=auropumps.com&sz=128",
  },
  {
    name: "Sai Ram Engineering Work (Surat)",
    initials: "SR",
  },
  {
    name: "Excel Enterprise (Surat)",
    initials: "EE",
  },
  {
    name: "Uma Ice (Ankleshwar)",
    initials: "UI",
  },
  {
    name: "Radhe Pumps (Ankleshwar)",
    initials: "RP",
  },
  {
    name: "S.R Engineering (Surat)",
    initials: "SR",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-zinc-900">
      {/* Hero Banner */}
      <section className="bg-[#04122b] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <Chip
            label="ABOUT US"
            size="small"
            className="!mb-4 !border !border-sky-400/40 !bg-sky-500/15 !px-1.5 !text-xs !font-bold !tracking-widest !text-sky-300"
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Nexture <span className="text-sky-400">Industries Co.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            An Indian engineering and manufacturing service company based in
            Vadodara, Gujarat, specializing in CNC &amp; VMC machining job work
            and industrial engineering solutions. We understand each
            customer&apos;s drawing, technical requirements, and delivery
            expectations—executing every job with dimensional accuracy,
            workmanship, and consistent communication.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white pb-4 pt-10 sm:pb-6 sm:pt-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-12">
          <Card
            elevation={0}
            className="!rounded-2xl !border !border-zinc-200 !bg-white !shadow-sm"
          >
            <CardContent className="!p-7">
              <div className="mb-4 inline-flex rounded-xl bg-sky-100 p-3">
                <VisibilityIcon className="!h-6 !w-6 !text-sky-600" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900">Our Vision</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                To become a trusted machining partner for industries by
                delivering reliable, accurate, and value-driven manufacturing
                solutions.
              </p>
            </CardContent>
          </Card>

          <Card
            elevation={0}
            className="!rounded-2xl !border !border-zinc-200 !bg-white !shadow-sm"
          >
            <CardContent className="!p-7">
              <div className="mb-4 inline-flex rounded-xl bg-sky-100 p-3">
                <TrackChangesIcon className="!h-6 !w-6 !text-sky-600" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900">Our Mission</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                To provide high-quality focused CNC and VMC machining services
                through disciplined manufacturing practices, skilled technical
                execution, and customer-oriented service.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Leadership */}
      <section className="pb-4 pt-4 sm:pb-6 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <GroupsIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Leadership Team
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {leadership.map((person) => (
              <Card
                key={person.name}
                elevation={0}
                className="!rounded-2xl !border !border-zinc-200 !bg-zinc-50/70"
              >
                <CardContent className="flex items-start gap-4 !p-6">
                  <Avatar className="!h-12 !w-12 !bg-sky-600 !text-white">
                    <PersonIcon />
                  </Avatar>
                  <div>
                    <p className="text-lg font-extrabold text-zinc-900">
                      {person.name}
                    </p>
                    <p className="text-sm font-semibold text-sky-600">
                      {person.role}
                    </p>
                    <p className="mt-2 text-sm text-zinc-600">
                      {person.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Work Process */}
      <section className="bg-white pb-4 pt-4 sm:pb-6 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <h2 className="mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Our Job Work Process
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((item) => (
              <Paper
                key={item.step}
                elevation={0}
                className="!rounded-2xl !border !border-zinc-200 !bg-white !p-5 !shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-sky-600">
                    {item.step}
                  </span>
                  <div className="rounded-lg bg-sky-50 p-1.5">{item.icon}</div>
                </div>
                <Divider className="!my-3" />
                <h3 className="text-base font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {item.desc}
                </p>
              </Paper>
            ))}
          </div>
        </div>
      </section>

      {/* Production Equipment & Plant Capacity */}
      <section className="pb-4 pt-4 sm:pb-6 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <PrecisionManufacturingIcon className="!h-6 !w-6 !text-sky-600" />
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Production Equipment &amp; Facility
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-semibold text-sky-800">
              <FactoryIcon className="!h-4 !w-4 !text-sky-600" />
              <span>
                600 Sq. Meter Plant &bull; Day &amp; Night Shift &bull; 8
                Employees
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {equipment.map((eq) => (
              <Card
                key={eq.type}
                elevation={0}
                className="!rounded-2xl !border !border-zinc-200 !bg-white !shadow-sm"
              >
                <CardContent className="!p-6">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
                      {eq.make}
                    </p>
                    <SettingsSuggestIcon className="!h-5 !w-5 !text-sky-600" />
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-zinc-900">
                    {eq.type}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-zinc-500">
                    Model: {eq.model}
                  </p>
                  <p className="mt-3 text-sm text-zinc-600">{eq.ops}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Valuable Clients */}
      <section className="bg-white pb-12 pt-4 sm:pb-14 sm:pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 flex items-center gap-2.5">
            <VerifiedIcon className="!h-6 !w-6 !text-sky-600" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Current Valuable Clients
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {clients.map((client) => (
              <Paper
                key={client.name}
                elevation={0}
                className="flex flex-col items-center justify-center gap-2.5 !rounded-2xl !border !border-zinc-200 !bg-white !p-3.5 text-center text-xs font-semibold text-zinc-800 !shadow-sm transition-all hover:!-translate-y-0.5 hover:!border-sky-300 hover:!shadow-md sm:gap-3 sm:!p-5 sm:text-sm"
              >
                <Avatar
                  src={client.logoUrl}
                  alt={client.name}
                  className="!h-12 !w-12 !border !border-zinc-200 !bg-sky-50 !text-sm !font-bold !text-sky-700"
                  slotProps={{
                    img: { className: "object-contain p-1.5" },
                  }}
                >
                  {client.initials}
                </Avatar>
                <span>{client.name}</span>
              </Paper>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
