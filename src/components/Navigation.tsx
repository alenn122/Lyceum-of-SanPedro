import { useState, useEffect, useRef } from "react";
import { MapPin, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import LSP from "../assets/LSP.jpg";

interface DropdownItem {
    label: string;
    href: string;
}

interface DropdownGroup {
    heading: string;
    items: DropdownItem[];
}

interface NavItem {
    label: string;
    href: string;
    dropdown?: DropdownItem[]; // simple single-column dropdown
    megaMenu?: DropdownGroup[]; // grouped dropdown, left-aligned under trigger
}

const NAV_ITEMS: NavItem[] = [
    {
        label: "Home",
        href: "#",
    },
    {
        label: "About",
        href: "#about",
        dropdown: [
            { label: "History", href: "#about" },
            { label: "Mission & Vision", href: "#about" },
        ],
    },
    {
        label: "Admissions",
        href: "#admission",
        dropdown: [
            { label: "Pre-Elementary", href: "#admission-pre-elementary" },
            { label: "Elementary", href: "#admission-elementary" },
            { label: "Junior High School", href: "#admission-junior-high" },
            { label: "Senior High School", href: "#admission-senior-high" },
            { label: "College", href: "#admission-college" },
        ],
    },
    {
        label: "Academics",
        href: "#",
        megaMenu: [
            {
                heading: "Basic Education",
                items: [
                    { label: "Basic Education", href: "#" },
                    { label: "Senior High School", href: "#" },
                    { label: "Tech-Voc Education", href: "#" },
                ],
            },
            {
                heading: "Higher Education",
                items: [
                    { label: "Bachelor of Science in Information Technology", href: "#" },
                    { label: "Bachelor of Science in Psychology", href: "#" },
                    { label: "Bachelor of Science in Criminology", href: "#" },
                    { label: "Bachelor of Science in Accountancy", href: "#" },
                    { label: "Bachelor of Science in Accounting Information System", href: "#" },
                    { label: "Bachelor of Science in Office Administration", href: "#" },
                    { label: "Bachelor of Science in Entrepreneurship", href: "#" },
                    { label: "Associate in Computer Technology", href: "#" },
                    { label: "Associate in Computer Secretarial", href: "#" },
                ],
            },
        ],
    },
    {
        label: "Scholarships",
        href: "#scholarships",
    },
    {
        label: "Contact",
        href: "#footer",
    },
];

const TOP_BAR_LINKS = [
    { label: "Privacy Policy", href: "#" },
];

export default function Navigation() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
    const [isPinned, setIsPinned] = useState(false);

    // Height of the blue top bar — once scrollY passes this, pin the white nav.
    const topBarRef = useRef<HTMLDivElement>(null);
    const navHeightRef = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const topBarHeight = topBarRef.current?.offsetHeight ?? 0;
            setIsPinned(window.scrollY >= topBarHeight);
        };

        handleScroll(); // run once on mount in case page loads pre-scrolled
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileDropdown = (label: string) => {
        setMobileDropdown((prev) => (prev === label ? null : label));
    };

    return (
        <header>
            {/* Top utility bar — scrolls away normally, never pinned */}
            <div ref={topBarRef} className="bg-blue-900 text-gray-300 text-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-16 lg:px-32">
                    <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} />
                        <span className="font-xs font-semibold">
                            Phase 1A, Pacita Complex 1, San Pedro City, Laguna
                        </span>
                    </div>

                    <nav className="hidden items-center gap-2 md:flex">
                        {TOP_BAR_LINKS.map((link, idx) => (
                            <span key={link.label} className="flex items-center gap-2">
                                <a
                                    href={link.href}
                                    className="font-xs font-semibold hover:underline underline-offset-2"
                                >
                                    {link.label}
                                </a>
                                {idx < TOP_BAR_LINKS.length - 1 && (
                                    <span aria-hidden="true" className="text-white/60">
                                        |
                                    </span>
                                )}
                            </span>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Spacer: only rendered once pinned, so content below doesn't jump
          when the white nav switches from normal flow to fixed. */}
            {isPinned && <div style={{ height: navHeightRef.current }} />}

            {/* Main navigation — fixed to top once isPinned is true */}
            <div
                ref={(el) => {
                    if (el) navHeightRef.current = el.offsetHeight;
                }}
                className={`bg-white shadow-sm z-50 ${isPinned ? "fixed top-0 left-0 right-0" : "relative"
                    }`}
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                    <a href="#" className="flex items-center gap-2 shrink-0">
                        <img
                            src={LSP}
                            alt="LSP LOGO"
                            className="h-10 w-10 object-contain"
                        />
                        <span className="text-3xl font-bold tracking-tight text-yellow-500">
                            Lyceum of San Pedro
                        </span>
                    </a>

                    <nav className="hidden lg:flex lg:items-center lg:gap-8">
                        {NAV_ITEMS.map((item) => (
                            <div key={item.label} className="group relative">
                                <a
                                    href={item.href}
                                    className="flex items-center gap-1 text-[15px] font-semibold text-gray-700 transition-colors group-hover:text-blue-900"
                                >
                                    {item.label}
                                    {(item.dropdown || item.megaMenu) && (
                                        <ChevronDown
                                            className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                                            strokeWidth={2.5}
                                        />
                                    )}
                                </a>

                                {/* Simple single-column dropdown (About, Admissions) */}
                                {item.dropdown && (
                                    <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-hover:[&>div]:animate-fade-slide-down">
                                        <div className="min-w-[200px] overflow-hidden rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                                            {item.dropdown.map((sub) => (
                                                <a
                                                    key={sub.label}
                                                    href={sub.href}
                                                    className="block px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-900"
                                                >
                                                    {sub.label}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Grouped mega-menu (Academics) — left-aligned under its trigger, NOT page-centered */}
                                {item.megaMenu && (
                                    <div className="invisible absolute left-0 top-full w-[600px] pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-hover:[&>div]:animate-fade-slide-down">
                                        <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg">
                                            <div className="grid grid-cols-2 gap-x-6 px-5 py-5">
                                                {item.megaMenu.map((group) => (
                                                    <div key={group.heading}>
                                                        <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                                                            {group.heading}
                                                        </h3>
                                                        <ul className="space-y-0.5">
                                                            {group.items.map((sub) => (
                                                                <li key={sub.label}>
                                                                    <a
                                                                        href={sub.href}
                                                                        className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-900"
                                                                    >
                                                                        <ChevronRight
                                                                            className="h-3.5 w-3.5 shrink-0 text-blue-900"
                                                                            strokeWidth={2.5}
                                                                        />
                                                                        {sub.label}
                                                                    </a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            onClick={() => setMobileOpen((prev) => !prev)}
                            className="text-gray-700 lg:hidden"
                        >
                            {mobileOpen ? (
                                <X className="h-6 w-6" strokeWidth={2} />
                            ) : (
                                <Menu className="h-6 w-6" strokeWidth={2} />
                            )}
                        </button>
                    </div>
                </div>

                {mobileOpen && (
                    <nav className="border-t border-gray-100 bg-white lg:hidden animate-fade-slide-down">
                        <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
                            {NAV_ITEMS.map((item) => {
                                // Normalize both dropdown shapes into a flat list for mobile
                                const flatItems: DropdownItem[] =
                                    item.dropdown ??
                                    item.megaMenu?.flatMap((group) => group.items) ??
                                    [];

                                return (
                                    <div key={item.label} className="border-b border-gray-100 last:border-none">
                                        <button
                                            type="button"
                                            onClick={() => toggleMobileDropdown(item.label)}
                                            className="flex w-full items-center justify-between py-3 text-left text-[15px] font-semibold text-gray-700"
                                        >
                                            {item.label}
                                            {flatItems.length > 0 && (
                                                <ChevronDown
                                                    className={`h-4 w-4 transition-transform duration-200 ${mobileDropdown === item.label ? "rotate-180" : ""
                                                        }`}
                                                    strokeWidth={2.5}
                                                />
                                            )}
                                        </button>

                                        {flatItems.length > 0 && mobileDropdown === item.label && (
                                            <div className="pb-2 pl-3 animate-fade-slide-down">
                                                {item.megaMenu
                                                    ? item.megaMenu.map((group) => (
                                                        <div key={group.heading} className="mb-2">
                                                            <p className="px-1 py-1 text-xs font-bold uppercase tracking-wide text-gray-400">
                                                                {group.heading}
                                                            </p>
                                                            {group.items.map((sub) => (
                                                                <a
                                                                    key={sub.label}
                                                                    href={sub.href}
                                                                    className="block py-2 text-sm font-medium text-gray-600 hover:text-blue-900"
                                                                >
                                                                    {sub.label}
                                                                </a>
                                                            ))}
                                                        </div>
                                                    ))
                                                    : flatItems.map((sub) => (
                                                        <a
                                                            key={sub.label}
                                                            href={sub.href}
                                                            className="block py-2 text-sm font-medium text-gray-600 hover:text-blue-900"
                                                        >
                                                            {sub.label}
                                                        </a>
                                                    ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            <div className="flex flex-col gap-1 border-t border-gray-100 py-3">
                                {TOP_BAR_LINKS.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        className="py-1.5 text-sm font-medium text-gray-500 hover:text-blue-900"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}