---
title: "Equilibrium Problems from Start to Finish"
level: 5
subject: chemistry
unit: "F"
order: 12
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A reaction stops halfway, and you have to say where. One table, one constant and one equation with x take you there, whatever the question is."
---
There's a party on two floors. Upstairs there's music, and downstairs there's food. All evening, people go up and down the stairs. At midnight, there are 40 upstairs and 60 downstairs, and at one o'clock it's the same. Has everybody stopped moving? Not at all. Every minute, five go up and five come down. Now a bus brings 20 more guests to the kitchen. For a while, more go up than down. Then it's quiet again, but with other numbers. A chemist at that party would want to know just one thing: with how many on each floor does it settle?

## The plan

1. Write the **balanced equation** and the expression for $K$.
2. Calculate $Q$ with the starting values. $Q < K$: to the right. $Q > K$: to the left.
3. Make the **table**: start, change, equilibrium. The changes have the coefficients in them.
4. Put the last row into $K$ and solve for $x$.
5. Throw away the impossible solution, answer the question, and **put it back into $K$**.

![A flow chart with five boxes: equation, compare Q with K, table, solve for x, and check. An arrow leads back from the check to the table.](/figures/ice-path.svg)

## One problem, from every side

$$
\mathrm{PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)} \qquad K_c = 0.041 \text{ at 523 K}
$$

**a) 0.40 mol of $\mathrm{PCl_5}$ go into 2.0 L. What's there at the end?**

| | $\mathrm{PCl_5}$ | $\mathrm{PCl_3}$ | $\mathrm{Cl_2}$ |
|---|---|---|---|
| start | 0.20 | 0 | 0 |
| change | $-x$ | $+x$ | $+x$ |
| end | $0.20 - x$ | $x$ | $x$ |

$$
\frac{x^2}{0.20 - x} = 0.041 \quad\Rightarrow\quad x^2 + 0.041x - 0.0082 = 0 \quad\Rightarrow\quad x = 0.072
$$

The other solution is negative. At the end: 0.128, 0.072 and 0.072 M. Check: $\frac{0.072^2}{0.128} = 0.041$.

**b) The degree of dissociation?** $\alpha = \frac{0.072}{0.20} = 36\%$.

**c) The pressure and $K_p$?** In all, $0.20 + x = 0.272$ M. $P = 0.272 \times 0.082 \times 523 = 11.7$ atm. $K_p = 0.041 \times (0.082 \times 523)^1 = 1.76$.

**d) Now 0.10 mol of $\mathrm{Cl_2}$ is added.** That's 0.050 M more: 0.122. $Q = \frac{0.072 \times 0.122}{0.128} = 0.069 > K$. To the left:

$$
\frac{(0.072 - y)(0.122 - y)}{0.128 + y} = 0.041 \quad\Rightarrow\quad y = 0.017
$$

$\mathrm{PCl_5}$ 0.145, $\mathrm{PCl_3}$ 0.055, $\mathrm{Cl_2}$ 0.105. So not all of the added chlorine is used up. The change is only reduced. That's what Le Chatelier says, and here you see by how much.

**e) Or the volume is doubled instead.** All the concentrations are halved: $Q = \frac{0.036^2}{0.064} = 0.020 < K$. To the right, the side with more gas. Start again with the moles: $0.40$ mol in 4.0 L, so $\frac{x^2}{0.10 - x} = 0.041$ and $x = 0.047$. $\alpha$ has gone from 36 to 47%.

![Three sets of bars for the three substances: at equilibrium, after adding chlorine and after doubling the volume, with arrows that show the direction of the shift.](/figures/pcl5-changes.svg)

## When you can make it easier

**A perfect square.** $\mathrm{H_2 + I_2 \rightleftharpoons 2\,HI}$ with equal amounts: $\frac{(2x)^2}{(a - x)^2} = K$. Take the root on both sides, and the quadratic is gone.

**A very small $K$.** If $\frac{\text{start}}{K} > 400$ or so, $x$ is tiny next to it, and you can write $a - x \approx a$.

**Example.** $\mathrm{N_2 + O_2 \rightleftharpoons 2\,NO}$, $K = 1.7 \times 10^{-3}$ at 2,300 K. Air with 0.78 and 0.21 atm. $\frac{(2x)^2}{0.78 \times 0.21} \approx 1.7 \times 10^{-3}$, $2x = 0.0167$ atm. $x = 0.0083$ is 4% of 0.21. Good enough. So in every engine, about 1.5% of the air turns into nitrogen oxides.

**A very large $K$.** First let it go all the way to the right, as in ordinary stoichiometry. Then let it come back a little, and now $x$ is small.

## Combining constants

Turn an equation around: $\frac{1}{K}$. Double it: $K^2$. Add two: $K_1K_2$. Very often, the constant that you need is hidden behind two others.

## Your turn

**What does it mean if $Q < K$?** There's too little of the products, so the reaction goes to the right.

**Why do you throw away one of the two solutions for $x$?** It'd give a negative concentration or more than there was.

**When can you leave out $x$ in $a - x$?** When $K$ is very small compared with the starting concentration. Afterward, check that $x$ is under 5%.

**You double the volume at constant temperature. Does $K$ change?** No. Only the temperature changes $K$. But $Q$ changes, if the number of gas molecules is different on the two sides.

**For $\mathrm{A \rightleftharpoons B}$, $K = 4$. What's $K$ for $\mathrm{2\,B \rightleftharpoons 2\,A}$?** $\frac{1}{16}$.

## What to take away

Equation, $Q$ against $K$, table, solve for $x$, check. This works for a fresh mixture, for an addition and for a change in volume. With a change, start from the new values, and calculate $Q$ to see the direction. Take a root if you have a perfect square, and leave out $x$ if $K$ is tiny. At the end, put the values back into $K$.
