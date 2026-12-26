# Experiment 06 · Viva questions and answers

Web Development Lab Workbook, Student Version · Practical 3, page 7.

1. When would you use Grid rather than Flexbox?

   **Answer:** I use Grid when I need to line up both rows and columns. In the gallery, a large photo can span two rows and two columns while smaller photos fit beside it.

2. What does 1fr mean, and how is it different from 100%?

   **Answer:** `1fr` is one share of the space left after fixed sizes and gaps. `100%` means the full size of the container in that direction. Two equal `1fr` columns share the available width, while two `100%` columns overflow.

3. What is the difference between auto-fit and a fixed number of columns?

   **Answer:** `auto-fit` fits as many columns as the available width and minimum column size allow, then collapses empty columns. A fixed count like `repeat(3, 1fr)` keeps three columns even on a narrow screen.
