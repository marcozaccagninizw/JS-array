//ESERCIZI JS-CICLI


// 1.Stampa i numeri da 1 a 10 usando un ciclo for.

// for (let i = 1; i <= 10; i++) {
//     console.log(i);

// }

// 2.Stampa i numeri da 1 a 10 usando un ciclo while.

// let counter = 1

// while (counter <= 10) {
//     console.log(counter);
//     counter++
// }



// 3.Chiedi un numero N all'utente. Stampa i numeri da 0 a N usando un ciclo for.

// const userNum = Number(prompt('Digita un numero'))

// for (let i = 0; i <= userNum; i++) {
//     console.log(i, typeof i);

// }

// 4.Chiedi un numero N all'utente. Stampa i numeri da 0 a N usando un ciclo while.

// const userNum = Number(prompt('Digita un numero'))
// let counter = 0

// while (counter <= userNum) {
//     console.log(counter, typeof counter);
//     counter++

// }

// 5.Stampa la tabellina del 5.

// for (let i = 1; i <= 10; i++) {
//     console.log(i * 5);

// }


// 6.Chiedi all'utente una parola e un numero N. Stampa quella parola N volte.

// const userWord = prompt('Scegli una parola')
// const userNum = Number(prompt('Digita un numero'))

// for (let i = 1; i <= userNum; i++) {
//     // Stampare anche la 'i' per visualizzare in colonna nel DevTools
//     console.log(i, userWord);
// }

// 7.Chiedi un numero N all'utente. Calcola la somma di tutti i numeri da 1 a N e stampa il risultato.

// const userNum = Number(prompt('Digita un numero'))
// let sum = 0

// for (let i = 1; i <= userNum; i++) {
//     sum += i;
// }

// console.log(sum);

// 8.Chiedi all'utente di inserire il prezzo di un prodotto. Continua a chiedere prezzi e sommarli al totale finchÃ© l'utente non inserisce "0" per terminare. Stampa il totale della spesa.

// let price = Number(prompt('Inserisci il prezzo del prodotto (0 per terminare)'))
// let sum = 0

// while (price !== 0) {
//     sum += price
//     price = Number(prompt('Inserisci il prezzo del prodotto (0 per terminare)'))
// }

// console.log(`Totale spesa: ${sum}€`)

// 9.L'utente ha 3 tentativi per indovinare la password. Stampa "Benvenuto" se riesce nei tentativi consentiti, altrimenti "Bloccato"

// const correctPassword = 'wordpass';
// let isCorrect = false;

// for (let i = 1; i <= 3; i++) {
//     const password = prompt(`Inserisci la password (tentativo ${i} di 3)`);
//     if (password === correctPassword) {
//         isCorrect = true;
//         break; // Esce dal ciclo se la password è corretta
//     }
// }

// if (isCorrect) {
//     console.log('Benvenuto!');
// } else {
//     console.log('Bloccato');
// }



// 10.Il computer pensa a un numero tra 1 e 100. L'utente indovina. Dopo ogni tentativo sbagliato, il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.`

// const randNum = Math.floor(Math.random() * 100 + 1)
// let userNum = Number(prompt('Inserisci un numero da 1 a 100'))

// while (userNum !== randNum) {
//     if (userNum > randNum) {
//         userNum = Number(prompt('Troppo alto. Riprova'));

//     } else if (userNum < randNum) {
//         userNum = Number(prompt('Troppo basso. Riprova'));

//     }
// } console.log('Corretto!');



// ESERCIZI JS-ARRAY

// 1.
// Crea un array vuoto.
// Chiedi per 6 volte all’utente di inserire un numero, se è dispari inseriscilo nell’array.

// const numbers = []

// for (let i = 0; i <= 6; i++) {
//     const userNum = Number(prompt('Digita un numero'))
//     if (userNum % 2 !== 0)
//         numbers.push(userNum)

// }

// console.table(numbers)

// 2.
// Dato l'array di numeri [10, 21, 6, 73, 9, 14, 44], crea un array con soli numeri pari

// const numbers = [10, 21, 6, 73, 9, 14, 44]
// const evenNumbers = []

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         evenNumbers.push(numbers[i])
//     }

// }

// console.table(numbers);
// console.table(evenNumbers)



// 3.
// Dato un array di temperature settimanali [19, 21, 18, 23, 25, 22, 20], trova il valore massimo e trova il valore minino

// const dataTemp = [19, 21, 18, 23, 25, 22, 20];
// let maxTemp = dataTemp[0];
// let minTemp = dataTemp[0];

// for (let i = 1; i < dataTemp.length; i++) {
//     if (dataTemp[i] > maxTemp) {
//         maxTemp = dataTemp[i];
//     }
//     if (dataTemp[i] < minTemp) {
//         minTemp = dataTemp[i];
//     }
// }

// console.log('Temperatura massima:', maxTemp);
// console.log('Temperatura minima:', minTemp);

// 4.
// Dato l'array di voti [6, 8, 4, 9, 5, 7, 10], calcolare la media dei voti.

// const voti = [6, 8, 4, 9, 5, 7, 10]
// let sum = 0

// for (let i = 0; i < voti.length; i++) {
//     sum += voti[i]

// }

// console.log(sum / voti.length)


// 5.
// Dato l'array ['Marco', 'Anna', 'Luca', 'Giulia', 'Tommaso'], crea un nuovo array con solo i nomi che hanno più di 4 lettere

// const names = ['Marco', 'Anna', 'Luca', 'Giulia', 'Tommaso']
// const longNames = []

// for (let i = 0; i < names.length; i++) {
//     if (names[i].length > 4) {
//         longNames.push(names[i]);
//     }
// }

// console.table(longNames)


// 6.
// Chiedi all'utente 5 numeri e salvali in un array. Alla fine calcola e stampa la somma di tutti i numeri inseriti.

// const numbers = []
// let sum = 0

// for (let i = 0; i < 5; i++) {
//     const userNums = Number(prompt('Digita un numero'))
//     numbers.push(userNums)
//     sum += userNums
// }

// console.table(numbers)
// console.log(sum)


// 7.
// Genera 10 numeri random e salvali in un array. I numeri nell'array devono essere univoci (non ci devono essere ripetizioni dello stesso numero all'interno dell'array)


// const numbers = []

// while (numbers.length < 10) {

//     const randNum = Math.floor(Math.random() * 100 + 1)
//     if (!numbers.includes(randNum)) {
//         numbers.push(randNum)
//     }

// }

// console.table(numbers)
// 8.
// Da un estratto conto bancario (array), estrai solo le ultime 3 transazioni effettuate.


// const transactions = [150, -30, -20, 500, -15, -200, 75];
// const lastThree = transactions.slice(-3);

// console.log('Ultime 3 transazioni:', lastThree);