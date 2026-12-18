"use client";

import { useState } from "react";
import Image from "next/image";
import contactImg from "@/app/assets/contact.jpg";
import experienceImg from "@/app/assets/experience.jpg";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  MenuItem,
  TextField,
} from "@mui/material";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

type RoleType = "buyer" | "supplier" | null;

const serviceOptions = [
  "CNC Turning",
  "VMC Machining",
  "Precision Components",
  "Machine Manufacturing for Design & Development",
  "Die & Mold Machining",
];

export default function ContactPage() {
  const [role, setRole] = useState<RoleType>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSubmitted(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("company") || formData.get("name"),
      company: formData.get("company") || formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email") || "Not provided",
      service: formData.get("service"),
      message:
        role === "buyer"
          ? `Role: Buyer | Industry: ${formData.get("industry") || "-"} | Drawing: ${formData.get("drawing") || "-"} | Qty: ${formData.get("qty") || "-"} | Details: ${formData.get("details") || "-"}`
          : `Role: Supplier | Industry/Expertise: ${formData.get("industry") || "-"}`,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to send inquiry");
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setRole(null);
    setSubmitted(false);
    setError("");
  };

  return (
    <div className="bg-white text-zinc-900">
      {/* Hero Section */}
      <section className="bg-[#04122b] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <Chip
            label="CONTACT US"
            size="small"
            className="!mb-4 !border !border-sky-400/40 !bg-sky-500/15 !px-1.5 !text-xs !font-bold !tracking-widest !text-sky-300"
          />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Build{" "}
            <span className="text-sky-400">Precision Together</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Reach out to Nexture Industries Co., Vadodara for CNC &amp; VMC
            machining job work, custom machine manufacturing, or supplier
            partnerships.
          </p>

          {/* Quick Contact Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071f44]/70 p-5">
              <PhoneIcon className="!mt-0.5 !h-5 !w-5 !text-sky-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Phone
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  +91 9033546728 / +91 8460278762
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071f44]/70 p-5">
              <EmailIcon className="!mt-0.5 !h-5 !w-5 !text-sky-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Email
                </p>
                <p className="mt-1 break-all text-sm font-medium text-white">
                  Info.nextureindustries@gmail.com
                </p>
                <p className="break-all text-sm font-medium text-zinc-300">
                  Sales.nextureindustries@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#071f44]/70 p-5">
              <LocationOnIcon className="!mt-0.5 !h-5 !w-5 !text-sky-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Vadodara, Gujarat, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer / Supplier Inquiry Section */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
              Let us know your Requirements
            </h2>
            <p className="mt-2 text-sm text-zinc-600 sm:text-base">
              Choose Buyer or Supplier to submit an Inquiry
            </p>
          </div>

          {!role ? (
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
              {/* I am Buyer */}
              <Card
                elevation={0}
                onClick={() => setRole("buyer")}
                className="group cursor-pointer !rounded-2xl !border !border-zinc-200 !bg-white !shadow-sm transition-all duration-300 hover:!-translate-y-1.5 hover:!border-sky-500 hover:!shadow-xl hover:!shadow-sky-900/10"
              >
                <CardContent className="flex flex-col items-center justify-center !p-8 text-center">
                  <div className="mb-4 rounded-2xl bg-sky-50 p-4 transition-colors group-hover:bg-sky-600">
                    <ShoppingCartCheckoutIcon className="!h-10 !w-10 !text-sky-600 transition-colors group-hover:!text-white" />
                  </div>
                  <h3 className="text-xl font-extrabold text-zinc-900">
                    I am Buyer
                  </h3>
                </CardContent>
              </Card>

              {/* I am Supplier */}
              <Card
                elevation={0}
                onClick={() => setRole("supplier")}
                className="group cursor-pointer !rounded-2xl !border !border-zinc-200 !bg-white !shadow-sm transition-all duration-300 hover:!-translate-y-1.5 hover:!border-sky-500 hover:!shadow-xl hover:!shadow-sky-900/10"
              >
                <CardContent className="flex flex-col items-center justify-center !p-8 text-center">
                  <div className="mb-4 rounded-2xl bg-sky-50 p-4 transition-colors group-hover:bg-sky-600">
                    <WarehouseIcon className="!h-10 !w-10 !text-sky-600 transition-colors group-hover:!text-white" />
                  </div>
                  <h3 className="text-xl font-extrabold text-zinc-900">
                    I am Supplier
                  </h3>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Desktop-Only Left Image (different for Buyer vs Supplier) */}
              <div className="relative hidden overflow-hidden rounded-2xl border border-zinc-200/80 shadow-lg shadow-sky-950/5 lg:col-span-4 lg:block">
                <Image
                  src={role === "buyer" ? contactImg : experienceImg}
                  alt={
                    role === "buyer"
                      ? "Buyer reviewing precision components with engineer"
                      : "CNC and VMC manufacturing facility for suppliers"
                  }
                  fill
                  className="object-cover object-center"
                />
              </div>

              <Card
                elevation={0}
                className="!rounded-2xl !border !border-zinc-200 !bg-white !shadow-lg !shadow-sky-950/5 lg:col-span-8"
              >
              <CardContent className="!p-6 sm:!p-10">
                <h3 className="mb-6 text-xl font-extrabold text-zinc-900 sm:text-2xl">
                  {role === "buyer"
                    ? "Registering you as a Buyer"
                    : "Registering you as a Supplier"}
                </h3>

                {submitted && (
                  <Alert severity="success" className="!mb-6 !rounded-xl">
                    Thank you! Your{" "}
                    {role === "buyer" ? "Buyer" : "Supplier"} inquiry has been
                    sent. Our team will contact you shortly.
                  </Alert>
                )}

                {error && (
                  <Alert severity="error" className="!mb-6 !rounded-xl">
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {role === "buyer" ? (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextField
                          name="company"
                          label="Company Name"
                          size="small"
                          required
                          fullWidth
                        />
                        <TextField
                          name="phone"
                          label="Phone Number"
                          size="small"
                          required
                          fullWidth
                        />
                        <TextField
                          name="email"
                          label="Email ID (Optional)"
                          type="email"
                          size="small"
                          fullWidth
                        />
                        <TextField
                          name="industry"
                          label="Industry Type"
                          size="small"
                          fullWidth
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextField
                          name="service"
                          select
                          label="Service / Supplier Required For"
                          size="small"
                          defaultValue=""
                          required
                          fullWidth
                          className="sm:col-span-2"
                        >
                          {serviceOptions.map((opt) => (
                            <MenuItem key={opt} value={opt}>
                              {opt}
                            </MenuItem>
                          ))}
                        </TextField>
                        <TextField
                          name="drawing"
                          label="Product / Part Drawing"
                          size="small"
                          fullWidth
                        />
                        <TextField
                          name="qty"
                          label="Product / Part Qty"
                          size="small"
                          fullWidth
                        />
                      </div>

                      <TextField
                        name="details"
                        label="Product / Part Details"
                        multiline
                        rows={3}
                        fullWidth
                      />
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextField
                          name="name"
                          label="Company / Person Name"
                          size="small"
                          required
                          fullWidth
                        />
                        <TextField
                          name="phone"
                          label="Phone Number"
                          size="small"
                          required
                          fullWidth
                        />
                        <TextField
                          name="email"
                          label="Email ID (Optional)"
                          type="email"
                          size="small"
                          fullWidth
                        />
                        <TextField
                          name="industry"
                          label="Industry Type / Expertise"
                          size="small"
                          fullWidth
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextField
                          name="service"
                          select
                          label="Buyer / Customer Required For"
                          size="small"
                          defaultValue=""
                          required
                          fullWidth
                        >
                          {serviceOptions.map((opt) => (
                            <MenuItem key={opt} value={opt}>
                              {opt}
                            </MenuItem>
                          ))}
                        </TextField>
                        <div className="flex flex-col justify-center">
                          <label className="mb-1 text-xs font-medium text-zinc-600">
                            Attach Company Profile / Resume
                          </label>
                          <input
                            type="file"
                            className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700 file:mr-3 file:rounded-md file:border-0 file:bg-sky-600 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white hover:file:bg-sky-700"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outlined"
                      startIcon={<ArrowBackIcon />}
                      onClick={handleBack}
                      className="!rounded-full !border-zinc-300 !px-6 !py-2 !text-sm !font-semibold !normal-case !text-zinc-700 hover:!border-zinc-400 hover:!bg-zinc-100"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      endIcon={<SendIcon />}
                      className="!rounded-full !bg-sky-600 !px-7 !py-2 !text-sm !font-semibold !normal-case !text-white !shadow-sm hover:!bg-sky-700"
                    >
                      {loading ? "Sending..." : "Submit"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
