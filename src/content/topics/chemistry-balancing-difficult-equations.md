---
title: "Balancing Difficult Equations"
level: 3
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "When guessing stops working, method takes over. Learn the order in which to balance, how to handle groups and fractions, and how to let algebra do the job when nothing else will."
---
Some equations balance themselves while you look at them. Others fight back. You fix the oxygen and the hydrogen breaks, you fix the hydrogen and the oxygen's wrong again, and after ten minutes the page is full of crossed-out numbers. It isn't a question of talent. There's an order in which to do it, and if you keep to it, almost every equation gives in after three or four steps.

## What are you allowed to do?

Atoms are neither made nor lost, so there must be the same number of each on both sides. You may change only the **coefficients**, the numbers in front. Never touch the small numbers in the formulas. If you turn $\text{H}_2\text{O}$ into $\text{H}_2\text{O}_2$ to get one more oxygen, you've balanced a different reaction.

## In which order?

1. Start with the atoms that appear in only **one** substance on each side, usually metals and other rare guests.
2. Treat a **group** that stays whole, such as $\text{SO}_4$ or $\text{NO}_3$, as one piece.
3. Then hydrogen.
4. Leave **oxygen** and everything that stands alone as an element ($\text{O}_2$, Fe, $\text{Cl}_2$) for the **end**. You can change those without spoiling anything else.
5. If you get a fraction, multiply everything by it at the end.

![A balance with propane and oxygen on the left pan and carbon dioxide and water on the right. Below it a small table counts carbon, hydrogen and oxygen on both sides after each step.](/figures/balancetable.svg)

**Example 1.** Burning propane: $\text{C}_3\text{H}_8 + \text{O}_2 \to \text{CO}_2 + \text{H}_2\text{O}$

- C: 3 on the left, so $3\,\text{CO}_2$.
- H: 8 on the left, so $4\,\text{H}_2\text{O}$.
- O at last: on the right $3 \times 2 + 4 = 10$, so $5\,\text{O}_2$.

$$
\text{C}_3\text{H}_8 + 5\,\text{O}_2 \longrightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}
$$

**Example 2.** Butane, $\text{C}_4\text{H}_{10}$, gives $4\,\text{CO}_2$ and $5\,\text{H}_2\text{O}$. That's 13 oxygens, an odd number. So write $\frac{13}{2}\,\text{O}_2$ without fear, and then double everything:

$$
2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \longrightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}
$$

## How do groups save you work?

**Example 3.** $\text{Al} + \text{H}_2\text{SO}_4 \to \text{Al}_2(\text{SO}_4)_3 + \text{H}_2$

- $\text{SO}_4$ stays together. There are three on the right, so $3\,\text{H}_2\text{SO}_4$.
- Al: two on the right, so $2\,\text{Al}$.
- H: six on the left, so $3\,\text{H}_2$.

$$
2\,\text{Al} + 3\,\text{H}_2\text{SO}_4 \longrightarrow \text{Al}_2(\text{SO}_4)_3 + 3\,\text{H}_2
$$

You never had to count an oxygen.

**Example 4.** $\text{Ca(OH)}_2 + \text{H}_3\text{PO}_4 \to \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}$

Three calciums, two phosphates: $3\,\text{Ca(OH)}_2 + 2\,\text{H}_3\text{PO}_4$. Now the hydrogens: $3 \times 2 + 2 \times 3 = 12$, so $6\,\text{H}_2\text{O}$. Check the oxygen: $6 + 8 = 14$ on the left, and $8 + 6 = 14$ on the right.

$$
3\,\text{Ca(OH)}_2 + 2\,\text{H}_3\text{PO}_4 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}
$$

## What if an element is in three places?

**Example 5.** Roasting pyrite: $\text{FeS}_2 + \text{O}_2 \to \text{Fe}_2\text{O}_3 + \text{SO}_2$

- Fe: two on the right, so $2\,\text{FeS}_2$.
- S: now 4 on the left, so $4\,\text{SO}_2$.
- O: $3 + 8 = 11$ on the right, so $\frac{11}{2}\,\text{O}_2$. Double everything.

$$
4\,\text{FeS}_2 + 11\,\text{O}_2 \longrightarrow 2\,\text{Fe}_2\text{O}_3 + 8\,\text{SO}_2
$$

## When nothing works: algebra

Give each coefficient a letter and write one equation for each element. This method never fails.

**Example 6.** $a\,\text{Cu} + b\,\text{HNO}_3 \to c\,\text{Cu(NO}_3)_2 + d\,\text{NO} + e\,\text{H}_2\text{O}$

| Element | Equation |
| --- | --- |
| Cu | $a = c$ |
| H | $b = 2e$ |
| N | $b = 2c + d$ |
| O | $3b = 6c + d + e$ |

You have four equations for five letters, so you're free to choose one. Take $c = 1$. Then $a = 1$ and $b = 2 + d$, so $e = \frac{2 + d}{2}$. Put that into the last one:

$$
3(2 + d) = 6 + d + \frac{2 + d}{2} \;\Rightarrow\; 3d = d + 1 + \frac{d}{2} \;\Rightarrow\; d = \frac{2}{3}
$$

So $b = \frac{8}{3}$ and $e = \frac{4}{3}$. Multiply by 3:

$$
3\,\text{Cu} + 8\,\text{HNO}_3 \longrightarrow 3\,\text{Cu(NO}_3)_2 + 2\,\text{NO} + 4\,\text{H}_2\text{O}
$$

Always finish with a count of **all** the atoms, above all the ones you didn't look at on the way. It takes ten seconds.

## Your turn

**What may you change when you balance an equation, and what not?** The coefficients in front. Never the small numbers inside the formulas.

**Why do you leave $\text{O}_2$ for the end?** It stands alone, so you can change its coefficient without disturbing other elements.

**You need $\frac{7}{2}\,\text{O}_2$. What do you do?** Multiply all the coefficients by 2.

**When can you treat $\text{SO}_4$ as one piece?** When it appears unbroken on both sides.

**How does the algebraic method start?** A letter for each coefficient and an equation for each element. Then give one letter the value 1.

## What to take away

Begin with the element that's in the fewest places, keep groups together, leave lone elements and oxygen for the end, and get rid of fractions by multiplying. When you're stuck, let letters and equations do it. Then count everything once more.
