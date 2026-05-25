import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ShieldUser, LogOut, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { CAFE, whatsappLink } from "@/lib/cafe";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const orderMessage = `Hi ${CAFE.name}! I'd like to place an order:\n\n`;

  async function handleSignOut() {
    await signOut();
    setOpen(false);
    void navigate({ to: "/" });
  }

  // lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Floating navbar */}
      <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.header
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="
            w-full max-w-7xl
            rounded-2xl
            border border-white/10
            bg-black/40
            backdrop-blur-2xl
            shadow-[0_10px_50px_rgba(0,0,0,0.45)]
          "
        >
          <div className="flex h-16 items-center justify-between px-5 md:px-7">
            {/* Logo */}
            <Link
              to="/"
              className="
                text-lg
                font-semibold
                tracking-wide
                text-white
              "
            >
              {CAFE.name}
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-8 lg:flex">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="
                    relative
                    text-sm
                    font-medium
                    text-white/65
                    transition-all
                    duration-300
                    hover:text-white
                  "
                  activeProps={{
                    className: "text-white",
                  }}
                  activeOptions={{
                    exact: l.to === "/",
                  }}
                >
                  {l.label}
                </Link>
              ))}

              {isAdmin && (
                <Link
                  to="/admin"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    text-purple-300
                    transition
                    hover:text-purple-200
                  "
                >
                  <ShieldUser className="h-4 w-4" />
                  Admin
                </Link>
              )}
            </nav>

            {/* Desktop actions */}
            <div className="hidden items-center gap-3 lg:flex">
              {user && (
                <button
                  onClick={handleSignOut}
                  className="
                    rounded-full
                    border border-white/10
                    p-2.5
                    text-white/60
                    transition-all
                    hover:border-white/20
                    hover:bg-white/5
                    hover:text-white
                  "
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}

              <a
                href={whatsappLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  hover:bg-white/90
                "
              >
                Order Now
              </a>
            </div>

            {/* Mobile trigger */}
            <button
              aria-label="Open Menu"
              onClick={() => setOpen(true)}
              className="
                inline-flex
                items-center
                justify-center
                rounded-xl
                border border-white/10
                bg-white/5
                p-2.5
                text-white
                transition
                hover:bg-white/10
                lg:hidden
              "
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </motion.header>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 26,
                stiffness: 260,
              }}
              className="fixed right-0 top-0 z-70 flex h-full w-[88%] max-w-sm flex-col border-l border-white/10 bg-black/90 backdrop-blur-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <div>
                  <p className="text-lg font-semibold text-white">{CAFE.name}</p>
                  <p className="text-sm text-white/40">Premium Coffee Experience</p>
                </div>

                <button
                  aria-label="Close Menu"
                  onClick={() => setOpen(false)}
                  className="
                    rounded-xl
                    border border-white/10
                    p-2
                    text-white/70
                    transition
                    hover:bg-white/10
                    hover:text-white
                  "
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Nav links */}
              <div className="flex-1 overflow-y-auto px-4 py-5">
                <div className="space-y-2">
                  {links.map((l, i) => (
                    <motion.div
                      key={l.to}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: i * 0.05,
                      }}
                    >
                      <Link
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className="
                          group
                          flex items-center justify-between
                          rounded-2xl
                          border border-transparent
                          px-4 py-4
                          text-white/75
                          transition-all
                          duration-300
                          hover:border-white/10
                          hover:bg-white/5
                          hover:text-white
                        "
                        activeProps={{
                          className: "bg-white/10 border-white/10 text-white",
                        }}
                        activeOptions={{
                          exact: l.to === "/",
                        }}
                      >
                        <span className="text-base font-medium">{l.label}</span>

                        <ChevronRight
                          className="
                            h-4 w-4
                            translate-x-0
                            opacity-50
                            transition-all
                            group-hover:translate-x-1
                            group-hover:opacity-100
                          "
                        />
                      </Link>
                    </motion.div>
                  ))}

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setOpen(false)}
                      className="
                        flex items-center gap-3
                        rounded-2xl
                        px-4 py-4
                        text-purple-300
                        transition
                        hover:bg-purple-500/10
                      "
                    >
                      <ShieldUser className="h-5 w-5" />
                      <span className="font-medium">Admin Panel</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Footer actions */}
              <div className="border-t border-white/10 p-5">
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="
                    flex w-full items-center justify-center
                    rounded-2xl
                    bg-white
                    px-5 py-4
                    text-sm
                    font-semibold
                    text-black
                    transition-all
                    hover:scale-[1.02]
                    hover:bg-white/90
                  "
                >
                  Order Now
                </a>

                {user && (
                  <button
                    onClick={handleSignOut}
                    className="
                      mt-3
                      flex w-full items-center justify-center gap-2
                      rounded-2xl
                      border border-white/10
                      px-5 py-4
                      text-sm
                      font-medium
                      text-white
                      transition-all
                      hover:bg-white/5
                    "
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
