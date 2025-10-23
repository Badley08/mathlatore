import { ExpressionParser } from './expression-parser.js';
import { Evaluator } from './evaluator.js';

export class CalculatorCore {
    constructor() {
        this.reset();
    }

    reset() {
        this.currentInput = '0';
        this.expression = '';
        this.lastResult = null;
        this.awaitingOperand = false;
    }

    inputDigit(digit) {
        if (this.awaitingOperand) {
            this.currentInput = digit;
            this.awaitingOperand = false;
        } else {
            this.currentInput = this.currentInput === '0' ? digit : this.currentInput + digit;
        }
    }

    inputDecimal() {
        if (this.awaitingOperand) {
            this.currentInput = '0.';
            this.awaitingOperand = false;
        } else if (!this.currentInput.includes('.')) {
            this.currentInput += '.';
        }
    }

    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);

        if (this.lastResult === null) {
            this.lastResult = inputValue;
        } else if (!this.awaitingOperand) {
            const result = Evaluator.evaluate(this.expression + this.currentInput);
            if (result === 'Error') {
                this.reset();
                return 'Error';
            }
            this.lastResult = parseFloat(result);
            this.currentInput = String(this.lastResult);
        }

        this.expression = this.lastResult + nextOperator;
        this.awaitingOperand = true;
    }

    calculate() {
        if (this.expression === '') return this.currentInput;

        const fullExpr = this.expression + this.currentInput;
        const result = Evaluator.evaluate(fullExpr);
        this.lastResult = result === 'Error' ? null : parseFloat(result);
        this.expression = '';
        this.awaitingOperand = true;
        return result;
    }

    clear() {
        this.reset();
    }

    toggleSign() {
        this.currentInput = String(-parseFloat(this.currentInput));
    }

    percent() {
        const value = parseFloat(this.currentInput);
        this.currentInput = String(value / 100);
    }

    getDisplayExpression() {
        return ExpressionParser.formatForDisplay(this.expression);
    }

    getDisplayResult() {
        return this.currentInput;
    }
}
