# Experiment 09 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 6, page 13.

1. What can go wrong if two timers are running at once?

   **Answer:** Two timers can reduce the same countdown twice per second, so the player gets less time. The quiz stops the old timer with `clearInterval()` before starting a new one.

2. How does your program know which screen to show?

   **Answer:** The `screen(id)` function shows the section with the chosen ID and hides the others. The quiz starts on the welcome screen, shows questions after Start and displays the result after question eight.

3. Why do we use one click listener on the options container instead of one on each button?

   **Answer:** The quiz creates new buttons for each question. A single listener on the options container uses the clicked button’s `data-i` value to identify the answer, so it works for every round.
