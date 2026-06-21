import { useState, useEffect } from "react";
import { X } from "lucide-react";

const HISTORY_PREVIEW = `Lyceum of San Pedro (formerly Colegio de San Pedro, Inc.) traces its roots back to 1981 when it was established as Pacita Complex Learning Center, a nursery and kindergarten school. In 1986, the institution was renamed Colegio de San Pedro, Inc. and expanded its offerings to include a complete high school program.

In 1996, the school introduced a science-oriented curriculum and computer education for elementary and high school students, earning recognition as Colegio de San Pedro Special Science High School...`;

const HISTORY_FULL = [
    `Lyceum of San Pedro (formerly Colegio de San Pedro, Inc.) traces its roots back to 1981 when it was established as Pacita Complex Learning Center, a nursery and kindergarten school. In 1986, the institution was renamed Colegio de San Pedro, Inc. and expanded its offerings to include a complete high school program.`,
    `In 1996, the school introduced a science-oriented curriculum and computer education for elementary and high school students, earning recognition as Colegio de San Pedro Special Science High School. During the same year, the College Department was established, paving the way for the institution's strong foundation in computer and technology education. A modern five-story college building was constructed within the school's two-hectare campus to support its growing academic programs. Initially, the college offered Associate in Computer Secretarial and Associate in Computer Science programs, followed by courses in Computer Technician and Computer Programming.`,
    `Over the years, the institution gained full recognition from the Department of Education (DepEd), the Commission on Higher Education (CHED), and the Technical Education and Skills Development Authority (TESDA). Its graduates have built successful careers both locally and internationally, particularly in the fields of information technology and related industries.`,
    `In 2025, Colegio de San Pedro entered a new era when it became part of the Lyceum educational system through its acquisition by Lyceum of Alabang. This milestone marked the beginning of its transformation into Lyceum of San Pedro (LSP), strengthening its commitment to academic excellence, innovation, and holistic student development.`,
    `Today, Lyceum of San Pedro stands as a premier educational institution in Pacita Complex, San Pedro, Laguna, offering quality basic, tertiary, and technology-focused education. Guided by the values and standards of the Lyceum system, LSP continues to empower students with the knowledge, skills, and opportunities needed to succeed in a rapidly evolving global landscape.`,
];

function HistoryModal({ onClose }: { onClose: () => void }) {
    // Close on Escape key
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        // Lock background scroll while modal is open
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-modal-title"
        >
            <div
                className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl animate-modal-pop"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
                    <h3
                        id="history-modal-title"
                        className="text-xl font-bold text-blue-900"
                    >
                        Our History
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X className="h-5 w-5" strokeWidth={2.5} />
                    </button>
                </div>

                <div className="space-y-4 px-6 py-6 text-justify text-[15px] leading-relaxed text-gray-600">
                    {HISTORY_FULL.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function About() {
    const [showHistoryModal, setShowHistoryModal] = useState(false);

    return (
        <section id="about" className="bg-white">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                {/* Section heading */}
                <div className="mb-12 text-center">
                    <p className="text-sm font-bold uppercase tracking-wide text-yellow-500">
                        About Us
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-blue-900 sm:text-4xl">
                        Our Story
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-500" />
                </div>

                {/* History + Mission & Vision, side-by-side on desktop */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
                    {/* History — truncated preview + Read More */}
                    <div>
                        <h3 className="mb-4 text-2xl font-bold text-blue-900">
                            History
                        </h3>
                        <p className="whitespace-pre-line text-justify text-[15px] leading-relaxed text-gray-600">
                            {HISTORY_PREVIEW}
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowHistoryModal(true)}
                            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-900 transition-colors hover:text-yellow-500"
                        >
                            Read More
                            <span aria-hidden="true">&rarr;</span>
                        </button>
                    </div>

                    {/* Mission & Vision */}
                    <div className="space-y-4">
                        <div className="rounded-xl border border-gray-100 bg-blue-900/[0.03] p-6 sm:p-8">
                            <h3 className="mb-3 text-2xl font-bold text-blue-900">
                                Mission
                            </h3>
                            <p className="text-[15px] leading-relaxed text-gray-600">
                                Colegio de San Pedro, Inc. provides quality instruction through a relevant, industry-based, and dynamic curriculum that forms students to be competent, disciplined, sincere, and professional individuals.
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-yellow-500/[0.06] p-6 sm:p-8">
                            <h3 className="mb-3 text-2xl font-bold text-blue-900">
                                Vision
                            </h3>
                            <p className="text-[15px] leading-relaxed text-gray-600">
                                Colegio de San Pedro, Inc. aims to be the top choice in terms of academic education that produces globally competitive individuals who will be the future leaders and innovators in the industry and society.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {showHistoryModal && (
                <HistoryModal onClose={() => setShowHistoryModal(false)} />
            )}
        </section>
    );
}