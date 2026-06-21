import { Mail, MapPin, Phone } from "lucide-react";
import LSP from "../assets/LSP.jpg";

const QUICK_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Admission", href: "#admission" },
    { label: "Academics", href: "#" },
    { label: "Scholarships", href: "#scholarships" },
    { label: "Contact", href: "#contact" },
];

// PLACEHOLDER — replace with LSP's actual social media URLs
const SOCIAL_LINKS = [
    { label: "Facebook", href: "https://www.facebook.com/LSP1981official", Icon: Mail },
];

const MAP_EMBED_SRC =
    "https://www.google.com/maps?q=Lyceum+of+San+Pedro,+Phase+1A,+Pacita+Complex+1,+San+Pedro+City,+Laguna&output=embed";

export default function Footer() {
    return (
        <footer className="bg-blue-900 text-gray-300">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Logo + tagline */}
                    <div>
                        <a href="#home" className="flex items-center gap-2">
                            <img
                                src={LSP}
                                alt="LSP Logo"
                                className="h-12 w-12 rounded-full object-contain bg-white p-1"
                            />
                            <span className="text-xl font-bold tracking-tight text-yellow-500">
                                Lyceum of San Pedro
                            </span>
                        </a>
                        <p className="mt-4 text-sm leading-relaxed text-gray-300/90">
                            Empowering students with the knowledge, skills, and
                            opportunities needed to succeed in a rapidly evolving global
                            landscape.
                        </p>

                        {/* Social icons */}
                        <div className="mt-5 flex items-center gap-3">
                            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-yellow-500 hover:text-blue-900"
                                >
                                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-yellow-500">
                            Quick Links
                        </h3>
                        <ul className="space-y-2.5">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-300/90 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-yellow-500">
                            Contact Us
                        </h3>
                        <ul className="space-y-3 text-sm text-gray-300/90">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" strokeWidth={2} />
                                <span>
                                    Phase 1A, Pacita Complex 1, San Pedro City, Laguna 4023
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 shrink-0 text-yellow-500" strokeWidth={2} />
                                <a href="tel:+6328475535" className="hover:text-white">
                                    09171905556
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 shrink-0 text-yellow-500" strokeWidth={2} />
                                <a href="tel:+6328475535" className="hover:text-white">
                                    (02)7116-4804
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 shrink-0 text-yellow-500" strokeWidth={2} />
                                {/* PLACEHOLDER — confirm official email */}
                                <a href="mailto:info@lsp.edu.ph" className="hover:text-white">
                                    info@lsp.edu.ph
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Embedded Google Map */}
                    <div>
                        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-yellow-500">
                            Find Us
                        </h3>
                        <div className="overflow-hidden rounded-lg border border-white/10">
                            <iframe
                                src={MAP_EMBED_SRC}
                                width="100%"
                                height="180"
                                style={{ border: 0 }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Lyceum of San Pedro location map"
                                className="grayscale-[20%]"
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
                    <p className="text-xs text-gray-400">
                        &copy; {new Date().getFullYear()} Lyceum of San Pedro. All rights
                        reserved. || Designed and Developed by Jonathan Allen Mina
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                        <a href="#" className="hover:text-white">
                            Privacy Policy
                        </a>
                        <span aria-hidden="true">|</span>
                        <a href="#" className="hover:text-white">
                            Terms of Use
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}