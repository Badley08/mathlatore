import { CalculatorCore } from './calculator-core.js';

angular.module('MathLatorApp', [])
.controller('CalculatorCtrl', function() {
    const calc = new CalculatorCore();

    this.displayExpression = '';
    this.displayResult = '0';

    const updateDisplay = () => {
        this.displayExpression = calc.getDisplayExpression();
        this.displayResult = calc.getDisplayResult();
    };

    this.inputDigit = (digit) => {
        calc.inputDigit(digit);
        updateDisplay();
    };

    this.inputDecimal = () => {
        calc.inputDecimal();
        updateDisplay();
    };

    this.inputOperator = (op) => {
        calc.inputOperator(op);
        updateDisplay();
    };

    this.calculate = () => {
        const result = calc.calculate();
        this.displayResult = result;
        this.displayExpression = '';
    };

    this.clear = () => {
        calc.clear();
        updateDisplay();
    };

    this.toggleSign = () => {
        calc.toggleSign();
        updateDisplay();
    };

    this.percent = () => {
        calc.percent();
        updateDisplay();
    };
});
