---
title: "Probability Problems: Events and Formulas"
level: 5
subject: maths
unit: "J"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Urns, tests, factories and games: a collection of problems that use every rule at once. Learn to choose between a tree, a table and a formula."
---
"Is this a tree problem or a Bayes problem?" That's what everyone asks before a test. It's the wrong question. A carpenter doesn't ask if this is a hammer table or a saw table. He looks at what has to be done. In probability, there are only four tools, and with nearly every problem, two of them lead to the goal. So the right question is: what do I know, and what am I looking for?

## Four tools

| You know | Take |
| --- | --- |
| $P(A)$, $P(B)$, $P(A \cap B)$ | the two circles or a table |
| something happens in **steps** | a tree |
| percentages **within** groups | a tree or a table with 1,000 people |
| you want to look **backward** | Bayes |

And for every problem, first give names to the events. In writing! "$D$ = the piece is defective."

![A toolbox with four tools: two overlapping circles, a branching tree, a table with sums, and an arrow pointing backward.](/figures/fourtools.svg)

## Forward and backward

**Example 1.** Three machines make 50%, 30% and 20% of the screws, with 2%, 3% and 5% scrap. Scrap in total: $0.5\cdot0.02 + 0.3\cdot0.03 + 0.2\cdot0.05 = 0.029$. A bad screw: from machine 3? $\frac{0.010}{0.029} = 34.5\%$. And from machine 1? Also $34.5\%$. The best machine and the worst one are equally guilty, since the best one makes so many.

**Example 2.** The same with a table for 10,000 screws: 100, 90 and 100 bad ones, 290 altogether. $\frac{100}{290}$. If you get nervous with fractions, work with whole people or screws. It's no less mathematical.

## Two urns

**Example 3.** Urn I has 3 white and 2 black balls, urn II has 1 white and 4 black. You take one from I and put it into II. Then you take one from II. White?

$P = \frac35\cdot\frac26 + \frac25\cdot\frac16 = \frac8{30} = 0.267$. And if it's white, was the ball that you moved white? $\frac{6/30}{8/30} = 0.75$.

**Example 4.** You roll a die. With a 1 or 2, you draw from urn I, otherwise from II. Two balls, **without** putting them back. Both black? I: $\frac25\cdot\frac14 = \frac1{10}$; II: $\frac45\cdot\frac34 = \frac35$. $P = \frac13\cdot\frac1{10} + \frac23\cdot\frac35 = \frac{13}{30} = 0.433$.

## With an unknown

**Example 5.** An urn has 10 balls, $n$ of them red. You take two without putting them back. For which $n$ is the probability of two different colors $\frac8{15}$? $2\cdot\frac n{10}\cdot\frac{10 - n}9 = \frac8{15}$: $n(10 - n) = 24$: $n = 4$ or $n = 6$.

**Example 6.** $A$ and $B$ are independent, $P(A \cup B) = 0.7$ and $P(A \cap B) = 0.1$. Find both. Sum: 0.8; product: 0.1: $x^2 - 0.8x + 0.1 = 0$: $x = 0.4 \pm \sqrt{0.06}$: 0.645 and 0.155. Sum and product: that's Vieta from your algebra days.

**Example 7.** In a town, $x$% of the cars are electric. 90% of the electric ones and 20% of the others were bought after 2020. A car that's been bought after 2020 is electric with a probability of 60%. $\frac{0.9x}{0.9x + 0.2(1 - x)} = 0.6$: $0.9x = 0.42x + 0.12$: $x = 0.25$.

## Again and again

**Example 8.** How many times do you have to roll a die to get at least one six with a probability of over 99%? $1 - \left(\frac56\right)^n > 0.99$: $n > \frac{\ln0.01}{\ln(5/6)} = 25.3$: 26 times. When you divide by $\ln\frac56$, the sign turns around, since it's negative.

**Example 9.** Mia and Ben take turns throwing at a target. Mia starts and hits with 0.3, Ben with 0.4. Who wins more often? Mia: $0.3 + 0.7\cdot0.6\cdot0.3 + (0.42)^2\cdot0.3 + \dots = \frac{0.3}{1 - 0.42} = 0.517$. An infinite tree, and a geometric series sums it up. So starting makes up for the weaker arm.

**Example 10.** The same without a series: let $p$ be Mia's chance. Either she hits at once, or both miss and everything starts again: $p = 0.3 + 0.42p$. One line! Whenever a game goes back to the start, write such an equation.

![A game tree with two branches ending in a win, and a third one leading in a loop back to the start.](/figures/loopgame.svg)

## When a test is repeated

**Example 11.** A disease affects 1%. The test finds 95% of the sick people and wrongly alarms 4% of the healthy ones. After one positive: $\frac{0.0095}{0.0095 + 0.0396} = 19.3\%$. A second test, independent of the first, is positive too: now use 19.3% as the new starting point: $\frac{0.193\cdot0.95}{0.193\cdot0.95 + 0.807\cdot0.04} = 85\%$. Each result updates what you believe.

## A check at the end

- Is the result between 0 and 1?
- Do all the branches at one point add up to 1?
- Did they ask for $P(A \cap B)$ or for $P(A|B)$? "What's the probability that it's red **and** from urn II" isn't the same as "it's red: what's the probability that it's from urn II".
- Does the answer fit your feeling? If not, is the feeling wrong or the calculation?

The third point decides more problems than all the formulas together. Underline the words "if", "of those who" and "given that". They turn a simple question into a conditional one.

## Your turn

**What's the first line of every solution?** The names of the events, written down in words.

**"Of those who passed, how many had studied?" Which probability is that?** A conditional one: $P(\text{studied} | \text{passed})$.

**A game goes back to the start with probability $q$. What's the trick?** Write an equation for the winning chance: $p = \text{wins now} + q \cdot p$.

**You know $P(A) + P(B)$ and $P(A) \cdot P(B)$. How do you find both?** They're the solutions of $x^2 - \text{sum} \cdot x + \text{product} = 0$.

**How do you find the number of tries for at least one success?** $1 - (1 - p)^n$ has to be large enough; solve it with logarithms.

## What to take away

Name the events, ask what you know and what you want, and choose the tool: circles, tree, table or Bayes. Look for the words that make it conditional.
