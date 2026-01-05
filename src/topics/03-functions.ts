function addNumbers( a: number, b: number):number{
    return a + b;
}

const addNumbersArrow = (a: number, b: number): string => {
    return `${a + b}`;
}

const multiply = (firstNumber: number, secondNumber?: number, base: number = 2) => {
    return firstNumber * base;
}

// const result: number = addNumbers(2,3);
// const resultTwo: string = addNumbersArrow(7,8);
// const resultMultiply = multiply(5);
// console.log({result, resultTwo, resultMultiply});

interface Character {
    name: string,
    hp: number;
    showHp: () => void
}

const healCharacter = ( character: Character, amount: number ):void => {
    character.hp += amount;
}

const strider: Character = {
    name: 'Strider',
    hp: 50,
    showHp(){
        console.log(`Puntos de vida ${ this.hp }`)
    }
};

healCharacter(strider, 20);

strider.showHp();