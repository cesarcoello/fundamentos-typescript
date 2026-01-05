import type { Product } from './06-function-destructuring'
import { taxCalculation } from './06-function-destructuring'

const shoppingCcart: Product[] = [
    {
        description: 'Nokia',
        price: 100
    },
    {
        description: 'iPad',
        price: 250.0
    }
];

//Tax = 0.15
const [total, tax] = taxCalculation({
    products: shoppingCcart,
    tax : 0.15
});

console.log('Total', total);
console.log('Tax', tax);