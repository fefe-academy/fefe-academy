---
title: "Probability Problems with Tables and Trees"
level: 1
subject: maths
unit: "S"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two dice, two draws from a bag, two chances in a game show. As soon as something happens in two steps, a picture saves you. Learn when to multiply, when to add, and when to go around the back."
---
You have two blue socks and two red socks in a drawer, and it's dark. You take out two. How likely is it that they match? "Fifty-fifty", say most people, "either they match or they don't." It's wrong. It's 1 out of 3. And nobody needs to be a genius to see it. You only need to draw a small picture, and then the right answer is standing there, and it can't hide.

## When do you take a table?

When two things happen that don't influence each other, like two dice. Each cell is one outcome, and all cells are equally likely.

![A table with six rows and six columns for two dice, with the sum in each cell. The six cells with the sum 7 lie on a diagonal and are colored.](/figures/dicetable.svg)

**Example 1.** What's the probability of a sum of 7? 6 of the 36 cells: $\frac{6}{36} = \frac{1}{6}$. Of a sum of at least 10? $3 + 2 + 1 = 6$ cells, so $\frac{1}{6}$ as well.

**Example 2.** The **difference** of the two numbers. 0 appears in 6 cells, 1 in 10, 2 in 8, 3 in 6, 4 in 4 and 5 in 2. So the most likely difference is 1, with $\frac{10}{36} \approx 28\%$.

## When do you take a tree?

When something happens **step by step**, and above all when the second step depends on the first one. Write the probability on every branch. Then there are two rules.

- **Along** a path: **multiply**.
- **Between** different paths: **add**.

The branches that leave one point always add up to 1. That's a good check.

![A tree for two draws from a drawer with two blue and two red socks. First step: one half for blue, one half for red. Second step: after blue, one third for blue and two thirds for red, and the other way around after red.](/figures/socktree.svg)

**Example 3.** *The socks.* First sock: blue with $\frac{2}{4}$. Now there are 1 blue and 2 red ones left. Second sock: blue with $\frac{1}{3}$. The path blue-blue: $\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$. Red-red is just as likely. Together: $\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$.

Why do you multiply along a path? Imagine 600 people who all try it. Half of them, 300, get a blue one first. A third of those, 100, get another blue one. 100 out of 600 is $\frac{1}{6}$. You take a part of a part.

**Example 4.** *With or without putting back?* A bag contains 3 yellow and 7 green balls. You draw twice. If you **put the ball back**, two yellow ones have a probability of $\frac{3}{10} \times \frac{3}{10} = 0.09$. **Without** putting back: $\frac{3}{10} \times \frac{2}{9} \approx 0.067$. Read carefully which one it is.

**Example 5.** In the same bag, without putting back: exactly **one** yellow ball. There are two paths: yellow-green and green-yellow. $\frac{3}{10} \times \frac{7}{9} + \frac{7}{10} \times \frac{3}{9} = \frac{42}{90} \approx 0.467$. Forgetting the second path is the most popular mistake of all.

## When do you go around the back?

When it says "**at least one**". Then take the opposite, and subtract from 1.

$$
 P(\text{at least one}) = 1 - P(\text{none}) 
$$

**Example 6.** What's the probability of at least one six in 4 throws? No six at all: $\left(\frac{5}{6}\right)^4 \approx 0.482$. So at least one: $1 - 0.482 = 0.518$. A bit more than half. A French gambler in the 17th century got rich with exactly this bet. Adding $4 \times \frac{1}{6}$ would be wrong. With 7 throws, you'd have more than 100% then.

**Example 7.** A player scores with 80% of her penalty kicks. The chance that she scores at least once in 2 tries: $1 - 0.2 \times 0.2 = 0.96$.

## What if you already know something?

A table with two properties helps.

**Example 8.** In a group of 50 people:

| | wears glasses | no glasses | Total |
| --- | --- | --- | --- |
| plays an instrument | 6 | 12 | 18 |
| plays none | 10 | 22 | 32 |
| **Total** | **16** | **34** | **50** |

Somebody is chosen at random. With glasses: $\frac{16}{50} = 32\%$. With glasses **and** an instrument: $\frac{6}{50} = 12\%$. And if you already know that the person plays an instrument? Then you only look at that row: $\frac{6}{18} = \frac{1}{3}$. New information makes the world smaller.

**Example 9.** *A fair game?* You pay \$1, and throw two dice. If the sum is 7, you get \$5. In 36 games you pay \$36, and win 6 times, which gives you \$30. So you lose \$6 in 36 games, about 17 cents for each one. For a fair game, you'd have to get \$6. No game at a fair is fair, or else nobody could pay for the lights.

## Your turn

**When do you multiply probabilities, and when do you add them?** Multiply along a path of the tree, and add when several different paths lead to what you want.

**What's the probability of a sum of 2 with two dice?** It's 1 out of 36, since only (1, 1) gives it.

**A bag has 4 red and 6 white balls. You draw two without putting back. What's the chance for two red ones?** It's 4/10 times 3/9, which is 2/15, about 13%.

**How do you best calculate "at least one"?** Find the probability of none at all, and subtract it from 1.

**Why aren't two socks out of two blue and two red ones a match in half of the cases?** After the first sock, only one of the three that are left has the same color, so it's 1 out of 3.

## What to take away

For two independent things, make a table. For steps, draw a tree: multiply along each path, and add the paths that fit. Without putting back, the second step changes. With at least one, calculate the opposite. And if you already know something, look only at the part of the table that's left.
