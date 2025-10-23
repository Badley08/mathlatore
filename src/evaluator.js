export class Evaluator {
    static evaluate(expr) {
        if (!expr.trim()) return '0';

        try {
            // Sécurité : n'autoriser que des chiffres, opérateurs basiques, décimales, parenthèses
            if (!/^[0-9+\-*/(). ]+$/.test(expr)) {
                throw new Error('Invalid characters');
            }

            // Évaluation sécurisée sans `eval`
            const result = Function('"use strict"; return (' + expr + ')')();
            if (typeof result !== 'number' || !isFinite(result)) {
                throw new Error('Invalid result');
            }

            // Formater le résultat
            if (Number.isInteger(result)) return String(result);
            return parseFloat(result.toFixed(10)).toString();
        } catch (e) {
            return 'Error';
        }
    }
}
