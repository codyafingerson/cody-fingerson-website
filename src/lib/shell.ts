import { about, jobs, projects, skillGroups } from "./portfolio";

const slug = (name: string) => `${name.toLowerCase().replaceAll(" ", "-")}.md`;
const files = new Map<string, string>([
    ["about.md", about.join("\n\n")],
    [
        "skills.json",
        JSON.stringify(
            Object.fromEntries(skillGroups.map((g) => [g.title, g.skills])),
            null,
            2,
        ),
    ],
]);
for (const p of projects)
    files.set(
        `projects/${slug(p.title)}`,
        [p.title, p.stack, p.description, p.href].filter(Boolean).join("\n"),
    );
for (const j of jobs)
    files.set(
        `experience/${slug(j.company)}`,
        [j.company, j.role, j.dates, j.story].join("\n"),
    );
const directories = ["", "projects", "experience"];
function resolve(cwd: string, path: string) {
    const parts =
        path.startsWith("/") || path.startsWith("~")
            ? []
            : cwd.split("/").filter(Boolean);
    for (const part of path.split("/")) {
        if (part === "..") parts.pop();
        else if (part && part !== "." && part !== "~") parts.push(part);
    }
    return parts.join("/");
}
const help = `whoami       Meet Cody
ls           List files and folders
cd projects  Change folder (cd .. to go back)
cat FILE     Read a file, e.g. cat about.md
pwd          Show current path
neofetch     Show system info
cosmo        Open the playground
cosmo CODE   Try cosmo output(6 * 7);
uptime       Time on site
history      Previous commands
clear        Clear screen
exit         Close terminal`;
export function shell(
    line: string,
    cwd: string,
    history: string[],
): { text: string; directory?: string } {
    const command = line.split(/\s/)[0];
    const arg = line.slice(command.length).trim();
    const path = resolve(cwd, arg);
    switch (command) {
        case "help":
            return { text: help };
        case "whoami":
            return {
                text: "Cody Fingerson\nIT Specialist at AdvicePay\nBozeman, Montana",
            };
        case "neofetch":
            return {
                text: `   _____ ______    cody@portfolio
  / ___// ____/    --------------
 / /   / /_        Location   Bozeman, MT
/ /___/ __/        Stack      Next.js + TypeScript
\\____/_/           Language   Cosmo
                   Dog        Rose`,
            };
        case "uptime":
            return {
                text:
                    "Session uptime: " +
                    Math.floor(performance.now() / 60000) +
                    "m " +
                    Math.floor((performance.now() / 1000) % 60) +
                    "s",
            };
        case "pwd":
            return { text: `/home/cody${cwd ? `/${cwd}` : ""}` };
        case "history":
            return { text: history.map((l, i) => `${i + 1}  ${l}`).join("\n") };
        case "sudo":
            return { text: "Permission denied. Only Rose has root access." };
        case "cd":
            return directories.includes(path)
                ? { text: "", directory: arg ? path : "" }
                : { text: `cd: no such directory: ${arg}` };
        case "ls": {
            if (files.has(path)) return { text: path };
            if (!directories.includes(path))
                return { text: `ls: no such directory: ${arg}` };
            const names = Array.from(files.keys())
                .filter((f) => f.split("/").slice(0, -1).join("/") === path)
                .map((f) => f.split("/").pop());
            return {
                text: [
                    ...names,
                    ...(path ? [] : directories.slice(1).map((d) => `${d}/`)),
                ].join("   "),
            };
        }
        case "cat":
            return {
                text: files.get(path) ?? "cat: choose a file listed by ls",
            };
        default:
            return {
                text: `${command}: command not found. Type help for commands.`,
            };
    }
}
