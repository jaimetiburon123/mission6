# 5 a-side (Next.js)

Mission M6 · Final Boss: Next.js — Web Development I.

Online: https://mission6-two.vercel.app/

## How to use

1. Open the link above, or open a terminal in the project folder, run npm install (only the first time) and npm run dev, and open http://localhost:3000.
2. The app is the complete website of 5 a-side, the league from Missions 4 and 5. It has these pages:
   - Home: what the league offers and how it works.
   - Teams: all the teams, the spots left (the league has 8) and a filter by level.
   - Each team's page: its details and buttons to mark it as paid or delete it.
   - Register: the form to sign up a team. Competitive teams must give a phone number.
3. The moon/sun button switches between light and dark mode and remembers the choice.
4. The app has its own API in /api/teams: it lists, creates, changes and deletes teams. It answers 200, 201, 400 (wrong data), 404 (that team doesn't exist) or 409 (league full or name taken).
5. If a team doesn't exist you see an "Offside!" page, and if something breaks you see an error page with a button to try again.

Known limitations: the teams are kept in the server's memory, there is no database. New teams disappear when the server restarts, and on Vercel a new team can be missing if there are many visits at the same time. There is also no login, so anyone can mark a team as paid or delete it.

## Tests

Run npm run test:run. There are 27 tests with Vitest and React Testing Library: the league rules and their limits (4, 5, 10 and 11 players), the API, the form and the delete button.

Regression test: if a competitive team forgot both the shirt colour and the phone, the form only complained about the colour.

- Red: the test expected errors in shirtColour and phone, and only received shirtColour.
- Why: Zod can skip the phone rule when another field is wrong, for example when no colour is chosen.
- Green: now that rule always runs, so both errors appear together. The test stays so the bug can't come back.

## Use of AI

I used claude code as a coding agent: it wrote the code and I supervised it. We worked in 5 steps. Before each step it explained what it was going to do and it only started when I agreed. After each step I made the commit and the push.

Instructions I gave it:

- Make the final version of the 5 a-side league, using the same steps as in the previous missions.
- Follow the slides of Unit 6, and Unit 7 for the tests.
- Check the website online after deploying it.

Where it got things wrong and how it was caught:

1. All the tests were green, but on Vercel a new team's page said that the team didn't exist. It was caught by registering a team on the real website. On Vercel the pages and the API have separate memories, so now the pages ask the API for the teams.
2. After registering, the menu covered the top of the new page. There were no errors in the code, it was caught by using the page and looking at a screenshot.
3. The first version of the regression test was green before fixing the bug, so it wasn't testing it. It was caught because the test has to be red first.
4. To check that the tests really work, the agent broke the code on purpose. The first time nothing turned red, because its script wasn't breaking anything. It was repeated correctly and the tests caught the 14 mistakes.

These mistakes were found in the checks that the agent did after each step. I decided what to do with the important one: it gave me two ways to fix the Vercel problem and I chose one (see the Autopsy).

## Autopsy

1. I decided that the pages ask our own API for the teams, and to keep the teams in memory. The alternative that I discarded was adding a real database: teams would never disappear, but it is another service to set up and the slides accept this limitation if it is explained.

2. I decided to put the filter of the teams in the address (/teams?level=casual). The alternative that I discarded was saving it in the browser with useState, but then the list would need 'use client', and the link couldn't be shared with the filter already chosen.
