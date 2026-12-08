\# playwright-login-tests



\## English



Automated login tests written with Playwright and TypeScript for the public demo site https://the-internet.herokuapp.com/login.



\### What is tested

\- valid credentials lead to the secure area

\- invalid username shows an error and stays on /login

\- invalid password shows an error and stays on /login

\- empty fields show the username error

\- logout returns to /login with a confirmation message



\### How to run

1\. Install Node.js

2\. `npm install`

3\. `npx playwright install chromium`

4\. `npx playwright test` (add `--headed` to see the browser)



On failure a trace is saved. Open it with `npx playwright show-trace <path to trace.zip>`.



\## Українською



Автотести логіну на Playwright і TypeScript для публічного демо-сайту https://the-internet.herokuapp.com/login.



\### Що перевіряється

\- валідний логін веде в захищену зону

\- невірний логін показує помилку, залишаємось на /login

\- невірний пароль показує помилку, залишаємось на /login

\- порожні поля показують помилку про логін

\- вихід повертає на /login з повідомленням



\### Як запустити

1\. Встановити Node.js

2\. `npm install`

3\. `npx playwright install chromium`

4\. `npx playwright test` (з `--headed`, щоб бачити браузер)



Якщо тест падає, зберігається trace. Відкрити: `npx playwright show-trace <шлях до trace.zip>`.

