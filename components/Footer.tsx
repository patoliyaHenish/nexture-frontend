import Link from "next/link";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#030b1a] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand Info */}
          <div>
            <div className="border-l-4 border-sky-400 pl-3.5">
              <p className="text-lg font-extrabold tracking-wider text-sky-400">
                NEXTURE <span className="text-white">INDUSTRIES CO.</span>
              </p>
              <p className="text-xs font-medium tracking-[0.35em] text-zinc-400">
                VADODARA
              </p>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Precision Job Work &amp; Machine Manufacturing for Design &amp;
              Development. Your trusted manufacturing partner with 16+ years of
              experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-sky-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-sky-400"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-sky-400"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-sky-400"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-sky-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <LocationOnIcon className="!mt-0.5 !h-4 !w-4 !shrink-0 !text-sky-400" />
                <span>Vadodara, Gujarat, India</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="!mt-0.5 !h-4 !w-4 !shrink-0 !text-sky-400" />
                <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                  <span>+91 9033546728</span>
                  <span>/</span>
                  <span>+91 8460278762</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <EmailIcon className="!mt-0.5 !h-4 !w-4 !shrink-0 !text-sky-400" />
                <div className="flex flex-col gap-1">
                  <span className="break-all">
                    Info.nextureindustries@gmail.com
                  </span>
                  <span className="break-all">
                    Sales.nextureindustries@gmail.com
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
          &copy; 2026 Nexture Industries Co., Vadodara. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
