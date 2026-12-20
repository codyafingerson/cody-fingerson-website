type Post = {
    slug: string;
    title: string;
    date: string;
    description: string;
};

export const websiteUpdate: Post = {
    slug: "website-update",
    title: "I rebuilt my website",
    date: "2026-12-17",
    description:
        "A tour of the new portfolio, the Cosmo playground, and the little terminal I tucked into the footer.",
};

export const riskpaneAnnouncement: Post = {
    slug: "riskpane-announcement",
    title: "Announcing Riskpane",
    date: "2026-12-18",
    description:
        "I built Riskpane to help teams review software before they buy it and track new vulnerabilities after approval.",
};

export const posts: Post[] = [riskpaneAnnouncement, websiteUpdate];
