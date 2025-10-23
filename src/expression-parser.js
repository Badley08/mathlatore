export class ExpressionParser {
    static formatForDisplay(expr) {
        return expr
        .replace(/\*/g, '×')
        .replace(/\//g, '÷')
        .replace(/\^/g, '^');
    }

    static clean(expr) {
        return expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/');
    }
}
