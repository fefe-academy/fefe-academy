---
title: "Systems with a Discussion: How Many Solutions?"
level: 4
subject: maths
unit: "B"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One solution, none, or infinitely many: when a system has a letter in it, the answer depends on the letter. Learn to discuss every case."
---
Two friends are trying to meet. "I'm on a straight street," says one. "So am I," says the other. Will they find each other? It depends. If the streets cross, there's exactly one corner. If they're parallel, never. And if they're both on the same street and haven't noticed, then any place would do. Three possibilities, no more. And with equations, it's exactly the same.

## Three cases

For $\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}$:

| Comparing | Lines | Solutions | Name |
| --- | --- | --- | --- |
| $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ | they cross | one | consistent, determined |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ | parallel | none | inconsistent |
| $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | the same | infinitely many | consistent, undetermined |

![Three small graphs with two lines each: crossing at a point, parallel, and lying on top of each other.](/figures/threelines.svg)

**Example 1.** $2x - 3y = 5$ and $-4x + 6y = 1$: $\frac{2}{-4} = \frac{-3}{6} \ne \frac 51$. None. If you add twice the first to the second, you get $0 = 11$, and that says: impossible.

**Example 2.** $x + 2y = 4$ and $3x + 6y = 12$: adding $-3$ times the first gives $0 = 0$. That's true, but it doesn't help: infinitely many. Write them with a **parameter**: $y = t$, $x = 4 - 2t$. For every $t$, there's one: $(4, 0), (2, 1), (0, 2), \dots$

## With a letter in it

**Example 3.** $\begin{cases} x + y = 3 \\ 2x + my = 8 \end{cases}$. Second minus twice the first: $(m - 2)y = 2$.
- $m \ne 2$: $y = \frac{2}{m - 2}$, one solution.
- $m = 2$: $0 = 2$. None.

It's the coefficient in front of the unknown that decides. **You may only divide by it if it isn't zero.** The whole art of discussing is in this one sentence.

**Example 4.** $\begin{cases} mx + y = 1 \\ x + my = m \end{cases}$. From the first, $y = 1 - mx$. Into the second: $x + m - m^2x = m$: $(1 - m^2)x = 0$.
- $m \ne \pm 1$: $x = 0$, $y = 1$.
- $m = 1$: both are $x + y = 1$. Infinitely many.
- $m = -1$: $-x + y = 1$ and $x - y = -1$: the same line again. Infinitely many.

**Example 5.** $ax = b$ is the smallest discussion in the world. $a \ne 0$: one. $a = 0$, $b \ne 0$: none. $a = b = 0$: every number. All the large ones end up at this one.

## Three unknowns

With Gauss, you work toward a triangle. Look at the **last row**:

| Last row | Meaning |
| --- | --- |
| $0\ 0\ 5 \mid 10$ | $z = 2$: one solution |
| $0\ 0\ 0 \mid 7$ | $0 = 7$: none |
| $0\ 0\ 0 \mid 0$ | says nothing: infinitely many |

**Example 6.** 

$$
\begin{cases} x + y + z = 6 \\ x + 2y + 3z = 14 \\ 2x + 3y + 4z = 20 \end{cases} \to \begin{cases} x + y + z = 6 \\ y + 2z = 8 \\ y + 2z = 8 \end{cases}
$$

The third says the same as the second. So $z = t$, $y = 8 - 2t$, $x = t - 2$. For $t = 3$: $(1, 2, 3)$.

Had there been a 21 on the right in the third equation, then you'd get $0 = 1$ at the end, and there'd be nothing. Geometrically, each equation is a plane in space. Two planes meet in a line, and the third one contains it, cuts it, or passes it by.

![Three planes in space meeting along one common line, like the pages of an open book.](/figures/bookplanes.svg)

**Example 7.** With a parameter:

$$
\begin{cases} x + y + z = 4 \\ x - y + 2z = 3 \\ 2x + kz = 7 \end{cases}
$$

The sum of the first two is $2x + 3z = 7$. Third minus that: $(k - 3)z = 0$. So $k \ne 3$: $z = 0$, $x = 3.5$, $y = 0.5$. And for $k = 3$, infinitely many. There's no $k$ for which there's none.

## More or fewer equations

**Example 8.** Three equations, two unknowns: $x + y = 5$, $x - y = 1$, $2x + y = k$. The first two give $(3, 2)$. The third is right only for $k = 8$. Otherwise, the three lines form a triangle, and there's no common point.

**Example 9.** Fewer equations than unknowns: a system like that never has exactly one solution. But "infinitely many" can turn into a few if only whole numbers are allowed. In your pocket, you have 20 coins of 5, 10 and 25 cents worth 2 dollars. Then $a + b + c = 20$, $5a + 10b + 25c = 200$: $b + 4c = 20$. So $c = 0, \dots, 5$ and $b = 20 - 4c$, $a = 3c$. Six possibilities.

**Homogeneous** systems, with nothing but zeros on the right, always have one solution: $(0, 0, 0)$. The only question is whether there are others.

## Your turn

**When are two lines $ax + by = c$ parallel?** If the coefficients of $x$ and $y$ are in the same ratio, but the right sides aren't.

**At the end, you get $0 = 0$. What does that mean?** One equation didn't say anything new, so there are infinitely many solutions.

**At the end, you get $0 = 5$. And now?** The system has no solution.

**What do you have to ask before you divide by $(m - 4)$?** Whether $m = 4$. That's a case of its own.

**Can a linear system have exactly two solutions?** No. One, none or infinitely many.

## What to take away

Work toward a triangle and look at the last equation. Only divide by an expression with a letter if it isn't zero, and treat the values where it is zero as separate cases.
