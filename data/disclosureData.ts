import { DisclosureContent } from "@/components/modals/DisclosureModal";

export const disclosureData: DisclosureContent[] = [
    {
        id: "regulatory",
        title: "Regulatory Requirements",
        description:
            "We operate under strict legal and regulatory frameworks designed to ensure the safety, integrity, and fairness of our financial services. Our compliance infrastructure includes:",
        items: [
            {
                title: "KYC & AML Procedures:",
                description:
                    "Rigorous identity verification and anti-money laundering controls.",
            },
            {
                title: "Regulatory Reporting:",
                description:
                    "Comprehensive reporting and disclosure obligations to financial authorities.",
            },
            {
                title: "Governance & Oversight:",
                description:
                    "Ongoing audits, supervisory controls, and adherence to securities laws and fiduciary standards.",
            },
        ],
    },
    {
        id: "investor-protection",
        title: "Investor Protection",
        description:
            "Investor confidence is built on trust and that begins with robust safeguards at every level of our operations. We maintain:",
        items: [
            {
                title: "Suitability & Best Execution:",
                description:
                    "Ensuring investment recommendations and trade executions are aligned with clients' objectives and in their best interests.",
            },
            {
                title: "Asset Safeguarding:",
                description:
                    "Client assets are held with regulated custodians and protected under applicable investor protection schemes.",
            },
            {
                title: "Risk Disclosure:",
                description:
                    "All investments involve risk, including the potential loss of principal. We encourage clients to fully understand these risks and consult with licensed professionals before investing.",
            },
        ],
    },
    {
        id: "disclosures",
        title: "Disclosures",
        description:
            "Our legal and regulatory documents provide detailed information about our services, obligations, and policies. We encourage all clients to review these materials before investing:",
        items: [
            {
                title: "Form ADV Brochure (GEN INVEST LLC):",
                description:
                    "Comprehensive details about our advisory services and regulatory status.",
            },
            {
                title: "Terms of Use:",
                description:
                    "Legal terms governing your access to and use of our platforms.",
            },
            {
                title: "Privacy Policy:",
                description:
                    "How we collect, protect, and use your personal data.",
            },
        ],
    },
    {
        id: "security",
        title: "Security",
        description:
            "Protecting your data and assets is our top priority. Our multi-layered security approach includes:",
        items: [
            {
                title: "Data Encryption:",
                description:
                    "End-to-end encryption for all sensitive data transmission and storage using industry-standard protocols.",
            },
            {
                title: "Access Controls:",
                description:
                    "Multi-factor authentication, role-based permissions, and continuous monitoring to prevent unauthorized access.",
            },
            {
                title: "Regular Audits:",
                description:
                    "Independent security assessments, penetration testing, and compliance reviews to maintain the highest security standards.",
            },
        ],
    },
];
