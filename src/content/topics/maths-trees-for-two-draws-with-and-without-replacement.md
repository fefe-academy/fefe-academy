---
title: "Trees for Two Draws: With and Without Replacement"
level: 2
subject: maths
unit: "M"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiply along the branches, add the paths. Two-step experiments become easy once you draw the tree, and it matters whether the first marble goes back."
---
In the dark, you take two socks out of a drawer with 4 black and 6 white ones. What's the chance that they match? You've taken the first. It's black, let's say. Now there aren't 4 black socks in the drawer any more, but 3, and 9 in all. Every draw changes the drawer. That's the whole difficulty, and a tree takes care of it.

## The two rules

Draw a **tree**: one branch for every possibility, with its probability on it.

1. **Along** a path, multiply.
2. **Different** paths that fit, add.

And one check: at every fork, the branches add up to 1.

![A tree with two stages. First black 4 tenths or white 6 tenths. Then after black: 3 ninths and 6 ninths, and after white: 4 ninths and 5 ninths. The two paths with equal colors are highlighted.](/figures/sockstree.svg)

**Example 1. The socks.**
- black, black: $\frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90}$
- white, white: $\frac{6}{10} \cdot \frac{5}{9} = \frac{30}{90}$

They match: $\frac{42}{90} = \frac{7}{15} \approx 46.7\%$. One of each: $\frac{8}{15}$. So it's more likely that you'll look silly.

Why multiply? Imagine you did it 90 times. In $\frac{4}{10}$ of them, so 36 times, the first is black. In $\frac{3}{9}$ of **those**, so 12 times, the second one's black as well. A part of a part is a product.

## With or without replacement?

**With replacement:** you put the first one back. Nothing changes, and the second draw has the same chances. The draws are **independent**.

**Without replacement:** the first one stays out. On the second draw, there's one less in total, and maybe one less of that color. The draws are **dependent**.

**Example 2.** A bag has 3 red and 5 blue marbles. $P(\text{two red})$?

- With replacement: $\frac{3}{8} \cdot \frac{3}{8} = \frac{9}{64} \approx 14.1\%$.
- Without: $\frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} \approx 10.7\%$.

Without replacement, two of the same color are less likely, because you've already taken one of them away.

And if you take two at the same time? It's the same as one after the other, without replacement. Your hand doesn't know which one it touched first.

With very large numbers, it makes no difference. If you ask two of 300 million people, it really doesn't matter that the second time, one's missing.

## Independent events

Two events are independent if one of them doesn't change the chance of the other. Then

$$
P(A \cap B) = P(A) \cdot P(B)
$$

**Example 3.** An alarm clock fails on 2% of all mornings. You put two of them side by side. Both fail: $0.02 \cdot 0.02 = 0.0004$, once in 2,500 mornings. But only if they're really independent! If they're both plugged into the same outlet, and there's a power cut, they'll fail together. In engineering, that's called a common cause, and it's the reason why airplanes have systems that don't share anything.

## At least one

**Example 4.** You throw a die four times. What's the chance of at least one 6? You'd need a tree with a lot of paths. Take the opposite: no 6, four times in a row. $\left(\frac{5}{6}\right)^4 \approx 0.482$. So $1 - 0.482 = 51.8\%$. A bit more than half. In the 17th century, people won a lot of money with that bet.

**Example 5.** A test finds a disease with 90% certainty. If you repeat it three times, what's the chance that it's found at least once? $1 - 0.1^3 = 99.9\%$, **if** the tests are independent. If something about that patient makes the test fail, it'll fail the second time as well.

## Different forks

The second stage doesn't have to look the same everywhere.

**Example 6.** You throw a coin. With heads, you draw from bag A (2 red, 3 blue), and with tails from bag B (4 red, 1 blue). $P(\text{red}) = \frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{4}{5} = \frac{3}{5}$. And if it was red, which bag was it probably from? Of 10 games, you get 2 reds from A and 4 from B. So with $\frac{4}{6} = \frac{2}{3}$, it was B. You've just reasoned from the result back to the cause. Doctors and detectives do that all the time.

## When a tree gets too big

For three draws with two colors, a tree already has eight paths. You don't always have to draw them all. Draw only the branches that you need, and put the rest into one branch called "something else". Often several paths have the same probability, because they've got the same factors in a different order. Then work out one, and multiply by how many there are.

**Example 7.** From the bag with 3 red and 5 blue, you draw three without replacement. Exactly one red? One path is red, blue, blue: $\frac{3}{8} \cdot \frac{5}{7} \cdot \frac{4}{6} = \frac{60}{336}$. The red one can also come second or third, so there are three paths: $\frac{180}{336} = \frac{15}{28} \approx 53.6\%$.

## Your turn

**What do you do along a path in a tree?** Multiply the probabilities.

**And with several paths that fit?** Add them.

**2 red and 3 blue marbles, two draws without replacement. What's P(red, then blue)?** 2/5 times 3/4, which is 3/10.

**When are two draws independent?** When the first one's put back, so that the second has the same chances.

**How do you find P(at least one) for many tries?** 1 minus the probability that it never happens.

## What to take away

Multiply along a path and add the paths that fit. Without replacement, the second fork changes: one less in total, and one less of that kind. Independent events simply multiply. For at least one, take 1 minus none.
