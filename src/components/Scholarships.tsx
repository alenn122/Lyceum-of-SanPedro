import Tesda from "../assets/Tesda.png";
import Ched from "../assets/CHED.png";
import Peac from "../assets/peac.png";
import Ilsp from "../assets/ILSP.png";
import Tes from "../assets/TES.png";

interface ScholarshipProgram {
    name: string;
    note?: string; // optional sub-label, e.g. acronym expansion
}

interface ScholarshipProvider {
    key: string;
    name: string;
    fullName?: string;
    description?: string;
    programs: ScholarshipProgram[];
    imagePlaceholder: string; // placeholder image src
}

const SCHOLARSHIP_PROVIDERS: ScholarshipProvider[] = [
    {
        key: "tes",
        name: "TES",
        fullName: "Tertiary Education Subsidy",
        programs: [
            { name: "In collaboration with the Commission on Higher Education" },
        ],
        imagePlaceholder:
            Tes,
    },
    {
        key: "CHED",
        name: "CHED",
        fullName: "CHED Scholarship Programs",
        programs: [{ name: "Scholars under Priority Program of CHED" },
                    { name: "Student Financial Assistance Program (StuFap)" }
        ],
        imagePlaceholder:
            Ched,
    },
    {
        key: "peac",
        name: "PEAC",
        fullName: "Private Education Assistance Committee",
        programs: [
            { name: "Educational Service Contracting (ESC)" },
            { name: "Qualified Voucher Recipient (QVR)" },
        ],
        imagePlaceholder:
            Peac,
    },
    {
        key: "ilsp",
        name: "ILSP",
        fullName: "Iskolar ng Lungsod ng San Pedro",
        programs: [],
        imagePlaceholder:
            Ilsp,
    },
    {
        key: "tesda",
        name: "TESDA",
        fullName: "Technical Education and Skills Development Authority",
        programs: [{ name: "Training for Work Scholarship Program (TWSP)" }],
        imagePlaceholder:
            Tesda,
    },
];

function ScholarshipCard({ provider }: { provider: ScholarshipProvider }) {
    return (
        <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            {/* Image */}
            <div className="aspect-[3/2] w-full overflow-hidden bg-gray-100">
                <img
                    src={provider.imagePlaceholder}
                    alt={provider.fullName ?? provider.name}
                    className="h-full w-full object-fit transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <h3 className="text-base font-bold text-blue-900 sm:text-lg">{provider.name}</h3>
                {provider.fullName && (
                    <p className="mt-0.5 text-xs font-medium text-gray-500 sm:text-sm">
                        {provider.fullName}
                    </p>
                )}
                {provider.description && (
                    <p className="mt-2 text-xs text-gray-600 sm:text-sm">{provider.description}</p>
                )}

                {provider.programs.length > 0 && (
                    <ul className="mt-3 space-y-1.5 border-t border-gray-100 pt-3">
                        {provider.programs.map((program) => (
                            <li
                                key={program.name}
                                className="flex items-start gap-1.5 text-xs text-gray-600 sm:text-sm"
                            >
                                <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-500"
                                    aria-hidden="true"
                                />
                                {program.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default function Scholarships() {
    return (
        <section id="scholarships" className="bg-white">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                {/* Section heading */}
                <div className="mb-12 text-center">
                    <p className="text-sm font-bold uppercase tracking-wide text-yellow-500">
                        Government Scholarship
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-blue-900 sm:text-4xl">
                        Scholarship Programs
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-yellow-500" />
                    <p className="mx-auto mt-4 max-w-2xl text-[15px] text-gray-600">
                        Lyceum of San Pedro partners with national and local government
                        agencies to offer financial assistance programs for qualified
                        students.
                    </p>
                </div>

                {/* Provider cards */}
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
                    {SCHOLARSHIP_PROVIDERS.map((provider) => (
                        <ScholarshipCard key={provider.key} provider={provider} />
                    ))}
                </div>
            </div>
        </section>
    );
}