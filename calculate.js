import { sum, substact, multiply, division } from "./math.js";

const OPERATIONS = {
    sum: '+',
    substact: '-',
    multiply: '*',
    division: '/',
};

export const calculate = ({a, b, operation}) => {
    let result = null;
    
    switch (operation) {
        case OPERATIONS.sum:
            result = sum(a, b);
            break;

        case OPERATIONS.substact:
            result = substact(a, b);
            break;

        case OPERATIONS.multiply:
            result = multiply(a, b);
            break;
        
        case OPERATIONS.division:
            result = division(a, b);
            break;
        default:
            break;
    };
    
    return result;

};
