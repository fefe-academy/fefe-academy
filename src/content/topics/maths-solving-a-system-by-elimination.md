---
title: "Solving a System by Elimination"
level: 1
subject: maths
unit: "K"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Put two equations under each other and add them, and with a bit of luck one unknown just vanishes. Learn how to help luck along, and when this method beats all the others."
---
At a snack bar, you hear two orders. "Two hot dogs and a drink, please!" "That's \$11." "Two hot dogs and three drinks, please!" "That's \$17." What does a drink cost? You don't need any algebra for that. The second person had **two more drinks** and paid **\$6 more**. So a drink costs \$3. What did you do in your head? You took the first order away from the second one, and the hot dogs disappeared.

## How does it work?

Write the equations under each other, and subtract:

$$
2h + 3d = 17
$$

$$
2h + d = 11
$$

$$
\overline{\quad 2d = 6 \quad}
$$

The $2h$ is gone, since it's in both. $d = 3$. Put it into one of them: $2h + 3 = 11$, so $h = 4$.

Why are you allowed to do that? Since $2h + d$ and 11 are the same, you've taken the same from both sides. The scales stay level.

If the signs are **opposite**, you add instead:

**Example 1.** $x + y = 20$ and $x - y = 6$. Add: $2x = 26$, so $x = 13$. Then $y = 7$. Check: $13 - 7 = 6$ ✓

![Two equations under each other, 3x plus 2y equals 16 and 5x minus 2y equals 8. The terms plus 2y and minus 2y are crossed out. Below the line stands 8x equals 24.](/figures/eliminate.svg)

**Example 2.** $3x + 2y = 16$ and $5x - 2y = 8$. The $+2y$ and $-2y$ cancel: $8x = 24$, so $x = 3$. Then $9 + 2y = 16$ and $y = 3.5$. Check: $15 - 7 = 8$ ✓

## What if nothing cancels?

Then **make** it cancel. You may multiply an equation by any number, as long as you multiply **every** term.

**Example 3.** $2x + y = 7$ and $3x - 4y = 5$. Multiply the first by 4:

$$
8x + 4y = 28
$$

$$
3x - 4y = 5
$$

Add: $11x = 33$, so $x = 3$. Then $6 + y = 7$ and $y = 1$. Check: $9 - 4 = 5$ ✓

**Example 4.** Sometimes you have to multiply **both**. $3x + 7y = 1$ and $5x - 4y = 17$. To get rid of $y$, take the first times 4 and the second times 7:

$$
12x + 28y = 4
$$

$$
35x - 28y = 119
$$

Add: $47x = 123$. Ugly. Try $x$ instead: the first times 5, the second times 3:

$$
15x + 35y = 5
$$

$$
15x - 12y = 51
$$

Subtract: $47y = -46$. Just as ugly. Well, then it's simply an ugly system. $x = \frac{123}{47}$ and $y = -\frac{46}{47}$. Not every problem was made by somebody nice. In real life, hardly any of them were.

**Example 5.** A nicer one: $4x + 3y = 10$ and $6x - 5y = -4$. The least common multiple of 4 and 6 is 12. First times 3, second times 2: $12x + 9y = 30$ and $12x - 10y = -8$. Subtract: $19y = 38$, so $y = 2$. Then $4x = 4$ and $x = 1$. Check: $6 - 10 = -4$ ✓

Be careful when you subtract. $9y - (-10y) = 19y$ and $30 - (-8) = 38$. **If you don't trust yourself with the signs, multiply one equation by $-1$ and then add.** Adding is much harder to get wrong.

## Which method should you take?

| You see | Take |
| --- | --- |
| a letter that's alone, or nearly | substitution |
| the same number in front of a letter in both | elimination |
| numbers in front of everything | elimination |
| a question about "when" or "which is cheaper" | a graph first |

All three lead to the same point. If you've got time, use a second method to check the first. But usually it's enough to put your pair into **both** equations.

**Example 6.** If the equations are a mess, tidy them up first. $2(x + 1) = 3y + 5$ and $\frac{x}{2} + y = 6$. The first: $2x - 3y = 3$. The second, times 2: $x + 2y = 12$. Double that one: $2x + 4y = 24$. Subtract the first: $7y = 21$, so $y = 3$ and $x = 6$. Check in the original ones: $2 \cdot 7 = 14$ and $9 + 5 = 14$ ✓, $3 + 3 = 6$ ✓. Like terms have to stand under each other before you begin.

## And if both letters disappear?

**Example 7.** $2x - 3y = 5$ and $4x - 6y = 7$. The first times 2: $4x - 6y = 10$. Subtract: $0 = 3$. No solution. And with $4x - 6y = 10$ instead, you'd get $0 = 0$: infinitely many.

**Example 8.** *Three coffees and two cakes cost \$23. Two coffees and three cakes cost \$24.50.* You can do it with two multiplications. Or look at it cleverly. **Add** both: 5 coffees and 5 cakes cost \$47.50, so one of each costs \$9.50. Two of each cost \$19. Compare that with the first order: one more coffee costs $23 - 19 = 4$ dollars. So a cake costs \$5.50. It pays to look for a moment before you start.

## Your turn

**When do you add the equations, and when do you subtract them?** Add if the matching terms have opposite signs, subtract if they're the same.

**What do you do if nothing cancels?** Multiply one or both equations, so that one letter gets the same number in both.

**What mustn't you forget when you multiply an equation?** Every term has to be multiplied, on the right side as well.

**$x + y = 9$ and $x - y = 3$. What's $x$?** 6, because adding them gives $2x = 12$.

**What does $0 = 0$ mean at the end?** Both equations say the same thing, so there are infinitely many solutions.

## What to take away

Write the equations under each other with like terms in columns. Multiply them so that one unknown has the same number in both. Add if the signs are opposite, subtract if they're the same, and that unknown is gone. Find the other one, go back for the first, and check both equations.
