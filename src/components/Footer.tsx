import { Developer } from "./developer/Developer";
import { PrivacySettingsButton } from "@/app/analytics";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";

const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const Footer = () => {
  return (
    <>
      <footer className="py-12 bg-primary text-primary-foreground dark:bg-black/40 dark:text-muted-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <Logo />
              <p className="text-primary-foreground/60 text-sm mt-2 max-w-xs dark:text-muted-foreground">
                Presentation equipment rental with full-service support in
                Portland, OR and Vancouver, WA.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 md:items-start">
                <PrivacySettingsButton className="cursor-pointer text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors dark:text-muted-foreground dark:hover:text-foreground" />
                <ThemeToggle />
              </div>
            </div>
            <div className="flex gap-12 text-sm">
              <div>
                <h2 className="font-semibold mb-3">Quick Links</h2>
                <ul className="space-y-2 text-primary-foreground/60 dark:text-muted-foreground">
                  {navItems.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="hover:text-primary-foreground transition-colors dark:hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-semibold mb-3">Service Area</h2>
                <ul className="space-y-2 text-primary-foreground/60 dark:text-muted-foreground">
                  <li>Portland, OR</li>
                  <li>Vancouver, WA</li>
                  <li>Metro Area</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 dark:border-muted-foreground/20 mt-10 pt-6 text-center text-xs text-primary-foreground/60 dark:text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Event Gear PDX. All rights reserved
            </p>
          </div>
        </div>
      </footer>
      <Developer />
    </>
  );
};

export default Footer;
