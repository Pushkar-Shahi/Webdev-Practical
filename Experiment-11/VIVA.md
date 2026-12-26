# Experiment 11 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 8, page 18.

1. Why do you need JSON.stringify before saving an array?

   **Answer:** `localStorage` stores text. `JSON.stringify()` turns an array into JSON text so `JSON.parse()` can rebuild the array when we load it.

2. Why is try/catch around JSON.parse important?

   **Answer:** If the saved text is invalid JSON, `JSON.parse()` throws an error. `try/catch` lets the app recover and use a default value, like the light theme in the reference code.

3. Why is localStorage not suitable for a login token?

   **Answer:** JavaScript running on the site can read `localStorage`. If a harmful script runs, it could steal the token and use the person’s login. [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html#local-storage)
