---
title: "Solving a System by Substitution"
level: 1
subject: maths
unit: "K"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "If you know that one thing is the same as another, you can put it in its place. Learn to turn two unknowns into one, and then solve it as you always have."
---
"A dog weighs as much as three cats," says somebody. "And a dog and a cat together weigh 24 kg." There are two unknowns. But you can play a little trick. Wherever there's a dog, put three cats in its place. Then there aren't any dogs left in the story: three cats and one cat weigh 24 kg. So a cat weighs 6 kg, and the dog weighs 18. That's the whole method, and it's called **substitution**, because you *substitute* one thing for another that's just as heavy.

## How does it look in algebra?

$$
d = 3c
$$

$$
d + c = 24
$$

The first equation tells you what $d$ is. So put $3c$ in its place in the second one:

$$
3c + c = 24
$$

$$
4c = 24, \quad c = 6
$$

Now go back to the first one: $d = 3 \cdot 6 = 18$. Check in the second one: $18 + 6 = 24$ ✓

![A scale with a dog and a cat against 24. The dog is lifted off and three cats take its place, so that there are four cats against 24.](/figures/substitute.svg)

## What's the recipe?

1. Get **one letter alone** in one of the equations. Pick the easiest one.
2. **Put it into the other equation**, with parentheses around it.
3. Now there's only one unknown. Solve it.
4. Go back and find the other one.
5. Check the pair in **both** equations.

**Example 1.** $x + 2y = 11$ and $3x - y = 5$. In the first one, $x$ stands there without a number, so it's easy: $x = 11 - 2y$. Put it into the second:

$$
3(11 - 2y) - y = 5
$$

$$
33 - 6y - y = 5
$$

$$
-7y = -28, \quad y = 4
$$

Back: $x = 11 - 8 = 3$. Check: $3 + 8 = 11$ ✓ and $9 - 4 = 5$ ✓. So the solution is $(3, 4)$.

The **parentheses** are the most important thing here. It's three times *everything* that $x$ stands for. Without them, you'd get $33 - 2y - y$, and that's wrong.

**Example 2.** $y = 2x - 7$ and $4x + 3y = 9$. The $y$ is already alone. $4x + 3(2x - 7) = 9$, so $10x - 21 = 9$ and $x = 3$. Then $y = 6 - 7 = -1$. Check: $12 - 3 = 9$ ✓

**Example 3.** If both equations already say what $y$ is, it's even quicker. $y = 5x - 8$ and $y = 2x + 1$. Two things that are both equal to $y$ are equal to each other: $5x - 8 = 2x + 1$. So $3x = 9$, $x = 3$ and $y = 7$.

## Which letter should you get alone?

Look for one that has **no number in front**, or just a minus sign. Then there won't be any fractions.

| System | Take |
| --- | --- |
| $x + 5y = 2$, $3x - 2y = 6$ | $x$ from the first |
| $4x - y = 9$, $2x + 3y = 1$ | $y$ from the first: $y = 4x - 9$ |
| $6x + 2y = 10$, $5x - 3y = 6$ | $y$ from the first: $y = 5 - 3x$ (everything divided by 2) |
| $3x + 7y = 1$, $5x - 4y = 17$ | neither is nice, so use another method |

Take care with $4x - y = 9$. It gives $-y = 9 - 4x$, so $y = 4x - 9$. All the signs flip.

**Example 4.** $6x + 2y = 10$ and $5x - 3y = 6$. $y = 5 - 3x$. Then $5x - 3(5 - 3x) = 6$. Open: $5x - 15 + 9x = 6$. So $14x = 21$ and $x = 1.5$. Then $y = 5 - 4.5 = 0.5$. Check: $9 + 1 = 10$ ✓ and $7.5 - 1.5 = 6$ ✓. Solutions don't have to be whole numbers. On a graph, you'd hardly have seen that one.

## What if something strange comes out?

**Example 5.** $x - y = 4$ and $2x - 2y = 5$. $x = y + 4$. Put it in: $2(y + 4) - 2y = 5$, so $8 = 5$. That's false. **No solution.** The lines are parallel.

**Example 6.** $x - y = 4$ and $2x - 2y = 8$. The same way: $8 = 8$. It's true, whatever $y$ is. **Infinitely many solutions.** The two lines are one and the same.

So if the unknown disappears, don't look for a mistake right away. Look at what's left.

## What about stories?

Substitution is made for stories in which somebody tells you how one thing depends on the other: "twice as much as", "3 more than", "half of".

**Example 7.** *In a hotel, there are 4 more double rooms than single rooms. Altogether, 62 people can sleep there. How many rooms of each kind are there?* $d = s + 4$ and $2d + s = 62$. Put it in: $2(s + 4) + s = 62$, so $3s = 54$ and $s = 18$. There are 18 single rooms and 22 double rooms. Check: $44 + 18 = 62$ ✓

**Example 8.** *A bottle and its cork cost \$1.10 together. The bottle costs \$1 more than the cork.* Most people call out "10 cents for the cork!". $b = c + 1$ and $b + c = 1.10$. So $2c + 1 = 1.10$ and $c = 0.05$. The cork costs 5 cents. If it were 10 cents, the bottle would be \$1.10 on its own.

## Your turn

**What does "substitute" mean?** To put one thing in the place of another one that's equal to it.

**What do you do after you've found the first unknown?** Put it back into one of the equations to find the second one.

**Why do you need parentheses when you substitute?** Because the number in front multiplies everything that you've put in.

**Which letter would you get alone in $7x + y = 3$?** $y$, because it has no number in front: $y = 3 - 7x$.

**What does $0 = 6$ tell you at the end?** That the system has no solution.

## What to take away

Get one letter alone, put what it's equal to into the other equation, and solve it, since now there's only one unknown. Use parentheses when you put it in. Then go back for the second unknown, and check the pair in both equations.
