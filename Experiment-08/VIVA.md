# Experiment 08 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 5, page 11.

1. What is event delegation and why do you need it here?

   **Answer:** Event delegation means one parent listens for events from its children. Here, the task list checks which checkbox or delete button was clicked. This also works for newly added tasks.

2. Why is the task data kept in an array instead of reading it back from the page?

   **Answer:** The array keeps every task, even when a filter hides some of them. The program can update the array and redraw the list without losing hidden tasks.

3. Why is putting user text into innerHTML dangerous?

   **Answer:** `innerHTML` treats the input as HTML, so a harmful entry could run code on the page. The task list uses `textContent` to display the words as plain text. [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML#security_considerations)
