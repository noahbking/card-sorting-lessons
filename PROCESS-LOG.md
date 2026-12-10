# Process Log - This file acts as a list of moments that mattered when working with an AI agent.

## First Prompt : Orientation
- The agent confidently stated that the fixed hand takes 15 swaps to sort, which is incorrect. When done physically, I got 7 passes, 17 swaps, and 28 comparisons. I updated the context file to check for these results when testing.
- The agent caught a security issue for reading the pixels of the card images on a canvas, and proposed two changes.
- When outlining a plan for the first step (displaying cards), the agent omitted a task for adding a file to test if the default hand is correct. However, the agent added the file while working through its plan, informing me that it created a file that was not part of its plan, but fit the needs of the rules outlined in the context file.