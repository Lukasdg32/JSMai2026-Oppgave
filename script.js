/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Sjekker om et tall er et oddetall eller et partall
function myReturnFunction(tall) {
    if (tall % 2 === 1) {
        return "Oddetall";
    } else {
        return "Partall";
    }
}

console.log(myReturnFunction(4));
console.log(myReturnFunction(7));


/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Gjør teksten om til store bokstaver og letter til "!"
function myFunction (text) {
    return text.toUpperCase() + "!";
}

console.log(myFunction("Dette er kult"));


/*********************to*********************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Gir en hilsen basert på tiden av døgnet, gir en feilmelding hvis tiden er ugyldig
function timeFunction(name, time) {
    if (time >= 0 && time <= 5) {
    return "God natt " + name;
}
if (time >= 6 && time <= 11) {
    return "God morgen " + name;
}
if (time >= 12 && time <= 17) {
    return "God dag " + name;
}
if (time >= 18 && time <= 23) {
    return "God kveld " + name;
}
if (time > 23 || time < 0) {
    return "Ugyldig tid";
}
}

console.log(timeFunction("John", 12));

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Fjerner første og siste element fra arrayet
function arrayFunction(colors) {
    return colors.slice(1, -1);
}
console.log(arrayFunction(["Rød", "Grønn", "Blå", "Gul"]));
console.log(arrayFunction(["En", "To", "Tre", "Fire", "Fem", "Seks"]));

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Fjerner mellomrom og erstatter ordet "vanskelig" med "gøy"
function textFunction (text) {
    return text.trim() .replace("vanskelig", "gøy")
}

console.log(textFunction("    JavaScript er vanskelig      "));
console.log(textFunction("    Det er vanskelig å bruke metoder    "));

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Manipulerer arrayet med ulike array-metoder
items.shift();
items[2] = "Linjal";
items.splice(0, 2, "Markeringspenn");

console.log(items.join(" | "));

/******************************************************************************
******************************************************************************/