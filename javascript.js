/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

// Skriv koden for oppgave 2 her
const name = "julius";
let tlf = 12345678;
let isFlying = "false";
let primeNumbers = [1, 3, 5, 7, 11, 13];

console.log(`
    oppg 2
    navn: ${name}
    tfl: ${tlf}
    isFlying: ${isFlying}
    primeNumbers: ${primeNumbers}
            `);

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

// Skriv koden for oppgave 3 her
let sum1 = 100 - 12 / 3;
let sum2 = 4 * "2";
console.log(`
    oppg3
            sum1: ${sum1}
            sum2: ${sum2}
    sum1 += sum2: ${sum1 += sum2}
    sum1 -= sum2: ${sum1 -= sum2}
          ++sum1: ${++sum1}
          --sum2: ${--sum2}
  instant sum1++: ${sum1++}
  instant sum2--: ${sum2--}
    `);
console.log(`
  next call:
            sum1: ${sum1}
            sum2: ${sum2}
    `)

let msg = "hi";
let car = "volvo";
let flavor = "vanilla";

console.log(`
    String stuff
       msg += car: ${msg += car}
       msg -= car: ${msg -= car}
              msg: ${msg}
    msg += flavor: ${msg += flavor}
              msg: ${msg}
    `)


/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "Claptrap";
let userAge = 19;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

// Skriv koden for oppgave 4 her
console.log("oppg4")
if (userName != "" && 18 < userAge && !userIsBlocked) {
    userIsLoggedIn = true;
    console.log(`$Velkommen ${userName} (${userAge}) du er logget inn`);
} else {
    console.log(`bruker ${userName} er ${userAge > 18? "over": "under"} 18 og${userIsBlocked? "": "ikke"} blokkert`)
}
/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = false;

// Skriv koden for oppgave 5 her
let userTitle = userMale? "Mr.": "Mrs";
console.log(`
    oppg5
    Gratulerer ${userTitle} ${userName}!
    du har vunnet en ${car} til ${tlf}kr
    Hilsen ${name}-${flavor} Inc
    `)
