
let div = 0;
let somma = 0;

for(let i = 1; i <= 20; i++){

    if(i % 2 == 0){
        console.log(`Numero pari: ${i}`);
        
    }else{
        somma += i;
        div++; 
    }
}

let media = somma / div;
console.log(`La media dei numeri dispari è ${media}`);
