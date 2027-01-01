---
title: "Substitution, Setting Equal and Elimination Compared"
level: 2
subject: maths
unit: "G"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three roads lead to the same solution. Solve one system in all three ways, and learn to see at a glance which road is the shortest."
---
Two people stand in front of the same lock with three keys in their hands. One of them tries the keys in turn, sweating. The other one looks at the lock for a moment and picks the right one at once. All three keys open it, by the way. Only one of them opens it without jamming. It's the same with systems of two equations: every method works, and choosing well saves you half a page.

## One system, three ways

$$
\begin{cases} 2x + y = 11 \\ 3x - 2y = 6 \end{cases}
$$

We're looking for **one** pair that fits both equations at the same time.

**Way 1: substitution.** Solve one equation for one letter, and put that into the **other** one. In the first, $y$ stands alone without a number: $y = 11 - 2x$.

$$
3x - 2(11 - 2x) = 6 \;\Rightarrow\; 3x - 22 + 4x = 6 \;\Rightarrow\; 7x = 28 \;\Rightarrow\; x = 4
$$

Then $y = 11 - 8 = 3$.

**Way 2: setting equal.** Solve **both** for the same letter:

$$
y = 11 - 2x \qquad y = \frac{3x - 6}{2}
$$

Both are $y$, so they're equal: $11 - 2x = \frac{3x - 6}{2}$. Times 2: $22 - 4x = 3x - 6$, so $28 = 7x$, and $x = 4$.

**Way 3: elimination.** Multiply the equations so that one letter has opposite numbers in front of it. Then add. Here, double the first one:

$$
\begin{array}{r} 4x + 2y = 22 \\ 3x - 2y = 6 \\ \hline 7x \phantom{{}+2y} = 28 \end{array}
$$

The $y$ is gone in a single stroke, and $x = 4$.

![Three paths from the same system at the top to the same solution, 4 and 3, at the bottom. The left path is labeled substitution, the middle one setting equal, the right one elimination, each with its key step.](/figures/methodpaths.svg)

They all do the same thing in the end. They make one unknown disappear, so that you've got **one equation with one unknown**, and that's something you can solve in your sleep.

## Which one should you take?

| What you see | Best method | Why |
| --- | --- | --- |
| a letter without a number: $x$, $-y$ | substitution | no fractions |
| both already solved for $y$ | setting equal | half the work's done |
| numbers in front of everything | elimination | no fractions until the end |
| the same or opposite numbers | elimination | just add or subtract |

**Example 1.** $\begin{cases} y = 3x - 5 \\ y = -x + 7 \end{cases}$ Set them equal: $3x - 5 = -x + 7$, so $4x = 12$, $x = 3$ and $y = 4$.

**Example 2.** $\begin{cases} 5x + 3y = 1 \\ 4x - 3y = 17 \end{cases}$ Just add them: $9x = 18$, $x = 2$. Then $10 + 3y = 1$, so $y = -3$.

**Example 3.** $\begin{cases} 3x + 4y = 10 \\ 5x + 7y = 17 \end{cases}$ Nothing fits by itself. Multiply the first one by 5 and the second by $-3$:

$$
\begin{array}{r} 15x + 20y = 50 \\ -15x - 21y = -51 \\ \hline -y = -1 \end{array}
$$

So $y = 1$, and then $3x + 4 = 10$ gives $x = 2$. With substitution, you'd have had to drag thirds along the whole way.

**Example 4.** With fractions and parentheses, tidy up **first**, until both look like $ax + by = c$:

$$
\begin{cases} \frac{x}{2} + \frac{y}{3} = 4 \\ 2(x - y) = x - 4 \end{cases} \quad\Rightarrow\quad \begin{cases} 3x + 2y = 24 \\ x - 2y = -4 \end{cases}
$$

Add: $4x = 20$, $x = 5$, $y = 4.5$. Check in the original: $2.5 + 1.5 = 4$, and $2 \cdot 0.5 = 1 = 5 - 4$.

## Where it goes wrong

- **Only half of it gets multiplied.** In $2 \cdot (2x + y = 11)$, the 11 gets doubled as well.
- **Substituting into the same equation.** If you take $y$ from the first equation, and put it back into the first, you'll get $0 = 0$. You've asked the same witness twice.
- **Subtracting with sign mistakes.** It's safer to multiply by a negative number, and then always add.
- **Stopping too early.** There are two unknowns. When you've got $x$, you're only half done.

And always check in **both** original equations. A pair that only fits one of them isn't a solution. It just lies on one of the two lines.

## Your turn

**What do all three methods have in common?** They make one unknown disappear, so that there's one equation with one unknown left.

**Which method for y = 2x − 1 and y = 5x + 8?** Setting equal, since both are already solved for y.

**Which method for 7x + 2y = 9 and 3x − 2y = 1?** Elimination. Add them, and the y disappears at once: 10x = 10.

**What happens if you substitute into the equation you've just used?** You get something like 0 = 0, and you haven't learned anything.

**Where do you check the solution?** In both of the original equations.

## What to take away

Substitution, setting equal and elimination all get rid of one unknown. Substitute if a letter stands without a number, set equal if both are solved for the same letter, and eliminate in all other cases. Tidy up first, and check in both equations.
