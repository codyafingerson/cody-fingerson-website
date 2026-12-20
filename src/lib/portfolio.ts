import {
    Braces,
    Cloud,
    LockKeyhole,
    Monitor,
    Server,
    ShieldCheck,
    Terminal,
} from "lucide-react";
export const projects = [
    {
        title: "Riskpane",
        icon: ShieldCheck,
        stack: "Next.js · PostgreSQL",
        description:
            "Riskpane gives teams a place to review software before they buy it. They can see who signed off on a vendor and track new security issues after approval.",
    },
    {
        title: "Home lab",
        icon: Server,
        stack: "Linux · Windows Server",
        description:
            "I run a small network of Linux and Windows servers at home. It's where I try things like setting up my own DNS server or restoring a machine from a backup.",
    },
    {
        title: "Cosmo",
        href: "/interpreter",
        icon: Braces,
        stack: "TypeScript · React",
        description:
            "Cosmo is a small programming language I built in TypeScript. Its editor lets you see how the interpreter reads your code, right down to the way it groups the parts of an expression.",
    },
];

export const skillGroups = [
    {
        title: "Systems Administration",
        icon: Monitor,
        skills: [
            "Linux",
            "Windows Server",
            "Active Directory",
            "macOS",
            "Addigy",
            "Omnicell",
            "Google Workspace",
            "Atlassian",
        ],
    },
    {
        title: "Security & Identity",
        icon: LockKeyhole,
        skills: [
            "SSO",
            "MFA",
            "RBAC",
            "ThreatDown EDR",
            "SOC 2",
            "Access Reviews",
        ],
    },
    {
        title: "Cloud & Networking",
        icon: Cloud,
        skills: [
            "AWS",
            "GCP",
            "Docker",
            "DNS",
            "TCP/IP",
            "WireGuard",
            "Wireshark",
        ],
    },
    {
        title: "Software & Automation",
        icon: Terminal,
        skills: [
            "Python",
            "Bash",
            "PowerShell",
            "TypeScript",
            "Java",
            "C#",
            "SQL",
            "PostgreSQL",
            "Git",
            "GitHub Actions",
            "REST APIs",
        ],
    },
];

export const jobs = [
    {
        company: "AdvicePay",
        dates: "2024 - Present",
        role: "IT Specialist",
        story: "I joined AdvicePay as an IT intern and now work as an IT specialist. I troubleshoot endpoints, support and configure our SaaS applications, and use our MDM to manage and update Macs. I also support SOC 2 compliance and develop internal software to automate IT operations.",
    },
    {
        company: "Wavelength Electronics",
        dates: "2022 - 2024",
        role: "Electromechanical Technician & Software Engineering Intern",
        story: "I started on the manufacturing floor, testing electronics. Automating part of the calibration process led to an engineering internship, where I built a C# application that saved technicians hours of manual measurements.",
    },
    {
        company: "Livingston HealthCare",
        dates: "Oct 2019 - Jun 2021",
        role: "Certified Pharmacy Technician (CPhT)",
        story: "I was the pharmacy's go-to person for Omnicell automated medication dispensing cabinets. I had full administrative access, managed user accounts, and resolved dispensing errors to help keep medications available. I also helped prepare sterile IV medications, including monoclonal antibodies.",
    },
];

export const about = [
    "I've always been curious about how computers and technology work. That curiosity followed me into my job at Livingston HealthCare, where I worked as a pharmacy technician and became the go-to person for anything related to our Omnicell cabinets, from managing user access to troubleshooting technical issues.",
    "Even outside of work, I enjoy writing code and experimenting with technology. When I'm not behind a computer, you'll usually find me taking photos or spending time with my partner and our dog, Rose.",
];
