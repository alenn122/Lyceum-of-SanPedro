import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface RequirementGroup {
    label: string; // "New Students" / "Transferees" etc.
    requirements: string[];
}

interface AdmissionLevel {
    key: string;
    label: string; // tab label
    groups: RequirementGroup[];
}

const ADMISSION_LEVELS: AdmissionLevel[] = [
    {
        key: "pre-elementary",
        label: "Pre-Elementary",
        groups: [
            {
                label: "New Students",
                requirements: [
                    'PSA Birth Certificate (Photocopy)',
                    'Baptismal Certificate (Photocopy)',
                    'Four (4) copies recent ID picture "1x1" (White Background)',
                ],
            },
            {
                label: "Transferees",
                requirements: [
                    'PSA Birth Certificate (Photocopy)',
                    'Baptismal Certificate (Photocopy)',
                    'Four (4) copies recent ID picture "1x1" (White Background)',
                    "Certificate of Good Moral Character from previous school",
                    "Report Card / Form 138 (Original copy)",
                ],
            },
        ],
    },
    {
        key: "elementary",
        label: "Elementary",
        groups: [
            {
                label: "New Students",
                requirements: [
                    'PSA Birth Certificate (Photocopy)',
                    'Baptismal Certificate (Photocopy)',
                    'School Form 9 (Report Card)',
                    'Certificate of Good Moral Character',
                    'Four (4) copies recent ID picture "1x1" (White Background)',
                ],
            },
            {
                label: "Transferees",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "Baptismal Certificate (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    "Certificate of Good Moral Character",
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
        ],
    },
    {
        key: "junior-high",
        label: "Junior High School",
        groups: [
            {
                label: "New Students",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "Baptismal Certificate (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    "Certificate of Good Moral Character",
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
            {
                label: "Transferees",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    'Honorable Dismissal',
                    "Certificate of Good Moral Character",
                    'ESC Certificate (if Applicable)',
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
        ],
    },
    {
        key: "senior-high",
        label: "Senior High School",
        groups: [
            {
                label: "New Students",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    'Honorable Dismissal',
                    "Certificate of Good Moral Character",
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                    'ESC Certificate (if Applicable)',
                    'QVA Certificate (for new ESC Grantee)',
                ],
            },
            {
                label: "Transferees",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    'Honorable Dismissal',
                    "Certificate of Good Moral Character",
                    'ESC Certificate (if Applicable)',
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
        ],
    },
    {
        key: "college",
        label: "College",
        groups: [
            {
                label: "New Students",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "Diploma (Photocopy)",
                    "School Form 9 (Report Card)",
                    "School Form 10 (Permanent Record)",
                    "Certificate of Good Moral Character",
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
            {
                label: "Transferees",
                requirements: [
                    "PSA Birth Certificate (Photocopy)",
                    "Transcript of Records",
                    'Honorable Dismissal',
                    "Certificate of Good Moral Character",
                    'Four (4) copies Recent ID picture "1x1" (White Background)',
                ],
            },
        ],
    },
];

function RequirementAccordion({ group }: { group: RequirementGroup }) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="overflow-hidden rounded-lg border border-yellow-500">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between bg-blue-900 px-5 py-3.5 text-left transition-colors  hover:bg-yellow-500 "
            >
                <span className="font-bold text-white hover:text-blue-900">{group.label}</span>
                <ChevronDown
                    className={`h-5 w-5 shrink-0 text-blue-900 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2.5}
                />
            </button>

            <div
                className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="overflow-hidden">
                    <ul className="space-y-2.5 px-5 py-4">
                        {group.requirements.map((req, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2.5 text-[15px] text-white"
                            >
                                <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-500"
                                    aria-hidden="true"
                                />
                                {req}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default function Admission() {
    const [activeTab, setActiveTab] = useState(ADMISSION_LEVELS[0].key);
    const activeLevel =
        ADMISSION_LEVELS.find((level) => level.key === activeTab) ??
        ADMISSION_LEVELS[0];

    // Sync active tab with the URL hash, e.g. "#admission-senior-high"
    // selects the Senior High School tab. Runs on mount and whenever the
    // hash changes (clicking a nav link while already on this page fires
    // a hashchange event even if the page doesn't navigate/reload).
    useEffect(() => {
        const syncTabFromHash = () => {
            const hash = window.location.hash.replace("#admission-", "");
            const matched = ADMISSION_LEVELS.find((level) => level.key === hash);
            if (matched) {
                setActiveTab(matched.key);
                // Give the DOM a tick to render the matched tab before scrolling,
                // so the scroll position lands correctly on first load.
                requestAnimationFrame(() => {
                    document
                        .getElementById("admission")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                });
            }
        };

        syncTabFromHash(); // run once on mount in case the page loads with a hash
        window.addEventListener("hashchange", syncTabFromHash);
        return () => window.removeEventListener("hashchange", syncTabFromHash);
    }, []);

    return (
        <section id="admission" className=" bg-blue-900">
            <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                {/* Section heading */}
                <div className="mb-10 text-center">
                    <p className="text-sm font-bold uppercase tracking-wide text-yellow-500">
                        Admission
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                        Admission Requirements
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-500" />
                </div>

                {/* Level tabs */}
                <div
                    role="tablist"
                    aria-label="Education levels"
                    className="mb-8 flex flex-wrap justify-center gap-2"
                >
                    {ADMISSION_LEVELS.map((level) => (
                        <button
                            key={level.key}
                            type="button"
                            role="tab"
                            aria-selected={activeTab === level.key}
                            onClick={() => {
                                setActiveTab(level.key);
                                window.history.replaceState(
                                    null,
                                    "",
                                    `#admission-${level.key}`
                                );
                            }}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 sm:px-5 sm:text-[15px] ${
                                activeTab === level.key
                                    ? "bg-yellow-500 text-blue-900 shadow-md"
                                    : "bg-white text-gray-600 hover:bg-yellow-500 hover:text-blue-900"
                            }`}
                        >
                            {level.label}
                        </button>
                    ))}
                </div>

                {/* Active tab content — accordions per student type */}
                <div
                    key={activeLevel.key}
                    className="space-y-4 animate-fade-slide-down"
                >
                    <h3 className="text-xl font-bold text-blue-900">
                        {activeLevel.label} Requirements
                    </h3>
                    {activeLevel.groups.map((group) => (
                        <RequirementAccordion key={group.label} group={group} />
                    ))}
                </div>
            </div>
        </section>
    );
}