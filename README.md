# WestCoast Education - Proof of Concept
Detta är en modern webbplattform för kursbokningar, byggd med Vanilla JavaScript (ES6 Moduler) och TypeScript för administrationsdelen. 

## Kom igång
För att testa applikationen lokalt behöver du starta API-servern (databasen).
1. Öppna terminalen i projektmappen.
2. Kör kommandot: `npx json-server --watch db.json`
3. Öppna systemet via t.ex. VS Code Live Server (`localhost:5500`).

## Testkonton
### Kundinloggning (För att testa bokningar)
- **E-post:** `test@test.se`
- **Lösenord:** `123`
*(Går även bra att registrera ett nytt konto på inloggningssidan).*

### Administratör
- Länk finns i sidfoten: "Admin Dashboard" -> "Admin inloggning".
- **Användarnamn:** `admin`
- **Lösenord:** `123`

## Utvecklingsdetaljer 
### TypeScript
Administrationsdelen (`src/scripts/pages/admin.ts`) är skriven i TypeScript och inkluderar strikt typning för t.ex. kursuppladdning. För att kompilera koden, kör:
`npx tsc -w`

### TDD & Vitest
Modulen för att validera nyskapade kurser är skriven enligt _Test Driven Development_. 
För att köra testerna lokalt:
`npm run test`