# Experiment 10 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 7, page 15.

1. What does await do, and why must the function be marked async?

   **Answer:** `await` pauses the current function until a promise finishes, while the page can still respond. Inside a regular JavaScript function, we use `async` to allow `await` and make the function return a promise.

2. Why do you need to check response.ok?

   **Answer:** `fetch()` can receive an error response like 404 without throwing an error. `response.ok` is true for status codes 200–299, so checking it helps us catch failed requests before using the data.

3. What is the Network tab showing you?

   **Answer:** The Network tab lists the requests the browser makes. For a weather search, I can check the city in the request URL, the status code, the response data and how long the request took.
