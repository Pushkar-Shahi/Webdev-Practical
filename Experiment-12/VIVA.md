# Experiment 12 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 9, page 21.

1. What is a serverless function, and why use one instead of calling the AI service directly from the browser?

   **Answer:** A serverless function is code that a hosting provider runs when a request arrives. The browser sends the message to the function, which calls the AI service and returns the reply. This keeps the API key on the server. Our demo uses a fixed reply.

2. What is an environment variable and why do we use one for secrets?

   **Answer:** An environment variable is a named setting that a program reads when it runs. We can store an API key in the server’s settings so the key stays out of the code we push to GitHub.

3. What is a system prompt?

   **Answer:** A system prompt gives the AI instructions about its role and how to reply. For example, a task helper could be told to suggest one small next step in simple words.

4. How does your site update when you push to GitHub?

   **Answer:** If a hosting service is connected to the GitHub branch, it can automatically build and publish the new version after a push. Without that setup, the push only updates the files on GitHub.
