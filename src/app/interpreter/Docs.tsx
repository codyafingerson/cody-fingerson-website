const lessons = [
    {
        title: "Run your first program",
        text: "Paste this into the editor and choose Run code. Each output call prints one line. End each statement with a semicolon. Cosmo ignores everything after // on the same line.",
        code: `output("Hello, Cosmo!"); // Hello, Cosmo!
output(2 + 3 * 4);       // 14
output((2 + 3) * 4);     // 20`,
    },
    {
        title: "Declare and update variables",
        text: "Use create once, then assign new values with =. Names are case-sensitive. A variable without an initial value starts as null. Use double quotes for strings. The + operator adds numbers or joins text when either side is a string.",
        code: `create score;
output(score);           // null
score = 10;
score = score + 5;
output("Score: " + score); // Score: 15`,
    },
    {
        title: "Choose a branch",
        text: "Compare values with == or != and numbers with <, <=, > or >=. Use “and” to require both conditions or “or” to accept either one. Negate a condition with not or !. Only false, null and 0 count as false in a condition. Even an empty string counts as true.",
        code: `create score = 15;
if (score >= 10 and score < 20) {
  output("Silver");
} else {
  output("Outside the silver range");
}`,
    },
    {
        title: "Repeat a step",
        text: "A while loop checks its condition before each pass. A for loop puts the starting value, condition and update together. The % operator gives the remainder after division. Here it picks out the even numbers.",
        code: `create left = 2;
while (left > 0) {
  output(left); // 2, then 1
  left = left - 1;
}

for (create i = 1; i <= 6; i = i + 1) {
  if (i % 2 == 0) output(i); // 2, 4, 6
}`,
    },
    {
        title: "Write a function",
        text: "Define a function with func before calling it. Supply one argument per parameter. A return ends the call and sends a value back to the caller. Without a return value, the result is null. Names declared inside a block stay local to that block.",
        code: `func distance(x, y) {
  create squared = x * x + y * y;
  return sqrt(squared);
}

output(distance(3, 4)); // 5`,
    },
    {
        title: "Keep state between calls",
        text: "A function can remember variables from the scope where you defined it. This is called a closure. Each call to makeCounter creates a separate count. Returning next without parentheses gives the caller the function itself.",
        code: `func makeCounter() {
  create count = 0;
  func next() {
    count = count + 1;
    return count;
  }
  return next;
}

create counter = makeCounter();
output(counter()); // 1
output(counter()); // 2`,
    },
];

const builtins = [
    ["add(a, b)", "Adds two numbers."],
    ["abs(n)", "Returns the absolute value of a number."],
    ["sqrt(n)", "Returns the square root of a nonnegative number."],
    ["random()", "Returns a number from 0 up to, but excluding, 1."],
    [
        "clock()",
        "Returns seconds since the Unix epoch, including fractional seconds.",
    ],
    ["length(text)", "Counts UTF-16 code units in a string."],
    [
        "substring(text, start, end)",
        'Uses zero-based positions and excludes the end. substring("Cosmo", 1, 4) returns "osm".',
    ],
    [
        "typeof(value)",
        'Returns the JavaScript type name. For example, typeof(42) returns "number" and typeof(null) returns "object".',
    ],
];

export default function Docs() {
    return (
        <details className="mt-4">
            <summary className="w-fit cursor-pointer font-medium text-blue-700 underline underline-offset-4 dark:text-blue-400">
                Cosmo docs
            </summary>
            <article className="my-5 max-w-3xl space-y-7 rounded-2xl border border-foreground/15 p-5 leading-7">
                <nav
                    aria-label="Cosmo documentation"
                    className="flex flex-wrap gap-x-5 gap-y-1 text-sm underline underline-offset-4"
                >
                    <a href="#guide">Language guide</a>
                    <a href="#builtins">Built-in functions</a>
                    <a href="#debugging">Debugging</a>
                    <a href="#editor">Go to editor</a>
                </nav>
                <h2 id="guide" className="text-2xl font-semibold">
                    Language guide
                </h2>
                {lessons.map(({ title, text, code }) => (
                    <section key={title} className="space-y-2">
                        <h3 className="text-lg font-semibold">{title}</h3>
                        <p className="text-foreground/80">{text}</p>
                        <pre className="overflow-x-auto rounded-xl bg-foreground/5 p-4 text-sm leading-6">
                            <code>{code}</code>
                        </pre>
                    </section>
                ))}
                <section id="builtins">
                    <h2 className="mb-3 text-2xl font-semibold">
                        Built-in functions
                    </h2>
                    <dl className="divide-y divide-foreground/10">
                        {builtins.map(([signature, description]) => (
                            <div
                                key={signature}
                                className="grid gap-1 py-3 sm:grid-cols-[15rem_1fr]"
                            >
                                <dt className="font-mono text-sm text-blue-700 dark:text-blue-400">
                                    {signature}
                                </dt>
                                <dd className="text-foreground/80">
                                    {description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
                <section id="debugging" className="space-y-3">
                    <h2 className="text-2xl font-semibold">Debugging</h2>
                    <p>
                        Each run starts fresh. If you see “Finished without
                        output,” wrap the value you want to inspect in{" "}
                        <code>output(...);</code>.
                    </p>
                    <p>
                        Try the first example in <strong>Tokens</strong> to see
                        the individual symbols and their line numbers. Switch to{" "}
                        <strong>Syntax tree</strong> to see how parentheses
                        change the grouping. <strong>JavaScript</strong> shows
                        the translation without running it.
                    </p>
                    <p>
                        For a syntax error, check the reported line and the one
                        above it for missing quotes, parentheses or semicolons.
                        If a loop hits the five-second timeout, check that its
                        condition can become false. Use <strong>Stop</strong> to
                        end a run early.
                    </p>
                </section>
            </article>
        </details>
    );
}
