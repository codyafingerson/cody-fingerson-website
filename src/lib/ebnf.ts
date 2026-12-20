export const cosmoEBNF = `program ::= { declaration };
declaration ::= variable_declaration
              | function_declaration
              | statement;
variable_declaration ::= "create" identifier [ "=" expression ] ";";
function_declaration ::= "func" identifier "(" [ parameter_list ] ")" block;
parameter_list ::= identifier { "," identifier };

statement ::= expression_statement
            | output_statement
            | if_statement
            | while_statement
            | for_statement
            | return_statement
            | block;
expression_statement ::= expression ";";
output_statement ::= "output" "(" expression ")" ";";
if_statement ::= "if" "(" expression ")" statement [ "else" statement ];
while_statement ::= "while" "(" expression ")" statement;
for_statement ::= "for" "(" for_initializer [ expression ] ";" [ expression ] ")" statement;
return_statement ::= "return" [ expression ] ";";
block ::= "{" { declaration } "}";
for_initializer ::= variable_declaration
                  | expression_statement
                  | ";";

expression ::= assignment;
assignment ::= identifier "=" assignment | logical_or;
logical_or ::= logical_and { "or" logical_and };
logical_and ::= equality { "and" equality };
equality ::= comparison { ( "==" | "!=" ) comparison };
comparison ::= term { ( ">" | ">=" | "<" | "<=" ) term };
term ::= factor { ( "+" | "-" ) factor };
factor ::= unary { ( "*" | "/" | "%" ) unary };
unary ::= ( "-" | "not" | "!" ) unary
        | call;
call ::= primary { "(" [ argument_list ] ")" };
argument_list ::= expression { "," expression };
primary ::= identifier
          | number
          | string
          | "true"
          | "false"
          | "null"
          | "(" expression ")";

identifier ::= IDENTIFIER;
number ::= NUMBER;
string ::= STRING;
IDENTIFIER ::= /[a-zA-Z_][a-zA-Z0-9_]*/;
NUMBER ::= /[0-9]+(\\.[0-9]+)?/;
STRING ::= /"([^"\\\\]|\\\\.)*"/;
reserved_keywords ::= "create" | "func" | "return" | "if" | "else" | "while" | "for"
                    | "output" | "true" | "false" | "null" | "and" | "or" | "not";`;
