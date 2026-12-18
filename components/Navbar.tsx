"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        className="!border-b !border-zinc-800 !bg-[#030b1a]/95 !backdrop-blur-md"
      >
        <Toolbar className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-12">
          <span className="cursor-default text-lg font-extrabold tracking-tight text-white sm:text-xl">
            NEXTURE <span className="text-sky-400">INDUSTRIES</span>
          </span>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) =>
              link.label === "Home" ||
              link.label === "About" ||
              link.label === "Contact" ? (
                <Button
                  key={link.label}
                  component={Link}
                  href={link.href}
                  className="!rounded-lg !px-4 !py-2 !text-sm !font-medium !normal-case !text-zinc-300 transition-colors hover:!bg-white/10 hover:!text-white"
                >
                  {link.label}
                </Button>
              ) : (
                <Button
                  key={link.label}
                  className="!rounded-lg !px-4 !py-2 !text-sm !font-medium !normal-case !text-zinc-300 transition-colors hover:!bg-white/10 hover:!text-white"
                >
                  {link.label}
                </Button>
              )
            )}
            <Button
              component={Link}
              href="/contact"
              variant="contained"
              className="!ml-2 !rounded-lg !bg-sky-500 !px-4 !py-2 !text-sm !font-semibold !normal-case !text-white !shadow-none hover:!bg-sky-400"
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <IconButton
              edge="end"
              color="inherit"
              aria-label="open navigation menu"
              onClick={toggleDrawer}
              className="!text-white"
            >
              <MenuIcon />
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{ zIndex: 1400 }}
        slotProps={{
          paper: {
            sx: {
              width: 288,
              bgcolor: "#04122b",
              color: "#ffffff",
            },
          },
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <span className="text-base font-bold tracking-tight text-white">
            NEXTURE <span className="text-sky-400">INDUSTRIES</span>
          </span>
          <IconButton
            onClick={toggleDrawer}
            aria-label="close navigation menu"
            sx={{ color: "#e4e4e7" }}
          >
            <CloseIcon />
          </IconButton>
        </div>

        <List className="px-3 py-4">
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding className="mb-1">
              {link.label === "Home" ||
              link.label === "About" ||
              link.label === "Contact" ? (
                <ListItemButton
                  component={Link}
                  href={link.href}
                  onClick={toggleDrawer}
                  sx={{
                    borderRadius: 2,
                    "&:hover": { bgcolor: "rgba(255, 255, 255, 0.1)" },
                  }}
                >
                  <ListItemText
                    primary={link.label}
                    slotProps={{
                      primary: {
                        sx: {
                          color: "#f4f4f5",
                          fontSize: "0.95rem",
                          fontWeight: 500,
                        },
                      },
                    }}
                  />
                </ListItemButton>
              ) : (
                <ListItemButton
                  onClick={toggleDrawer}
                  sx={{
                    borderRadius: 2,
                    "&:hover": { bgcolor: "rgba(255, 255, 255, 0.1)" },
                  }}
                >
                  <ListItemText
                    primary={link.label}
                    slotProps={{
                      primary: {
                        sx: {
                          color: "#f4f4f5",
                          fontSize: "0.95rem",
                          fontWeight: 500,
                        },
                      },
                    }}
                  />
                </ListItemButton>
              )}
            </ListItem>
          ))}
        </List>

        <div className="px-4 pt-2">
          <Button
            component={Link}
            href="/contact"
            variant="contained"
            fullWidth
            onClick={toggleDrawer}
            sx={{
              bgcolor: "#0ea5e9",
              color: "#ffffff",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              py: 1.25,
              "&:hover": { bgcolor: "#38bdf8" },
            }}
          >
            Get a Quote
          </Button>
        </div>
      </Drawer>
    </>
  );
}
