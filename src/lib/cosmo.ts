import { JavaScriptCompiler } from "./compiler/Compiler";
import { Interpreter } from "./interpreter/Interpreter";
import { ReturnException } from "./interpreter/ReturnException";
import { RuntimeError } from "./interpreter/RuntimeError";
import { Parser } from "./parser/Parser";
import { Scanner } from "./scanner/Scanner";

export type Mode = "Output" | "Tokens" | "Syntax tree" | "JavaScript";

export function processCosmo(source: string, mode: Mode) {
    if (!source.trim()) throw new Error("Enter a program first.");
    if (source.length > 50000)
        throw new Error("Programs are limited to 50,000 characters.");
    const scanner = new Scanner(source);
    const tokens = scanner.scanTokens();
    if (!tokens) throw new Error(scanner.errors.join("\n"));
    if (mode === "Tokens")
        return tokens
            .map((t) => [t.line, t.type, t.lexeme].join("   "))
            .join("\n");
    const parser = new Parser(tokens);
    const statements = parser.parse();
    if (!statements)
        throw new Error(parser.errors.map((e) => e.message).join("\n"));
    if (mode === "Syntax tree") return JSON.stringify(statements, null, 2);
    if (mode === "JavaScript")
        return new JavaScriptCompiler().compile(statements);
    let output = "";
    const interpreter = new Interpreter((line) => {
        if (output.length + line.length > 100000)
            throw new Error("Output limit reached.");
        output += `${line}\n`;
    });
    try {
        interpreter.interpret(statements);
    } catch (error) {
        if (error instanceof RuntimeError)
            throw new Error(`Line ${error.token.line}: ${error.message}`);
        if (error instanceof ReturnException)
            throw new Error("Return is only valid inside a function.");
        throw error;
    }
    return output || "Finished without output.";
}
