---
title: "Counting with Tree Diagrams"
level: 2
subject: maths
unit: "M"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "How many passwords, menus or teams are possible? Draw a tree, multiply along the branches, and you can count far more things than you could ever list."
---
A restaurant offers 3 starters, 4 main dishes and 2 desserts. How many different menus can you order? You could write all of them down, but you would soon lose track. A better way is to draw the choices as the branches of a tree.

## How does a tree diagram work?

Start at a point and draw one branch for each possible first choice. From the end of each branch, draw one for each second choice, and so on. Every path from the start to a tip is one complete result.

For the menu there are 3 branches first. Each splits into 4, which makes 12, and each of those splits into 2, which makes 24. You never needed to draw it all, because at each level the number of tips is multiplied. This is the **multiplication principle**:

$$
\text{If a choice has } m \text{ options and the next has } n \text{, together there are } m \times n
$$

### When do you add instead?

If the options exclude each other, you add. Suppose the restaurant lets you have **either** a starter **or** a dessert for free. There are $3 + 2 = 5$ possible gifts.

A quick test: "this **and** then that" multiplies, and "this **or** that" adds.

## Can you repeat, or not?

This is the question to ask in every counting problem.

**With repetition.** A lock has 4 wheels, each with the digits 0 to 9. Every wheel has 10 options, whatever the others show, so there are $10 \times 10 \times 10 \times 10 = 10^4 = 10{,}000$ codes.

**Without repetition.** Eight runners compete for gold, silver and bronze. For the gold there are 8 candidates. Once somebody has it, 7 remain for the silver, and then 6 for the bronze. The number of podiums is $8 \times 7 \times 6 = 336$.

The tree is the same in both cases. The only difference is whether the number of branches shrinks from one level to the next.

## Does the order matter?

Choose 2 people from Ann, Ben, Carla and Dan. If the first is captain and the second is goalkeeper, there are $4 \times 3 = 12$ ways. If the two just form a pair, Ann with Ben is the same as Ben with Ann. Each pair has been counted twice, so there are only $\frac{12}{2} = 6$.

A podium has an order. A handshake, a team or a handful of cards doesn't. When the order doesn't matter, count as if it did and then divide by the number of ways to order each group. For groups of 2 you divide by 2, and for groups of 3 you divide by $3 \times 2 \times 1 = 6$.

### How many games are played in a league?

In a league of 10 teams, everybody plays everybody once. Each of the 10 teams has 9 rivals, which gives $10 \times 9 = 90$. But every game has been counted from both sides, so there are 45. If each pair plays at home and away, there are 90.

## How do you count with restrictions?

Deal with the most demanding place first.

How many three-digit even numbers can you make with the digits 1, 2, 3, 4 and 5 without repeating any? The last digit must be even, so it has only 2 options, 2 or 4. After that, 4 digits are left for the first place and 3 for the second: $2 \times 4 \times 3 = 24$. If you started from the left, you wouldn't know how many even digits remained at the end.

Another useful trick is to count the opposite. How many four-digit codes have **at least one** repeated digit? All the codes are 10,000. Those without any repetition are $10 \times 9 \times 8 \times 7 = 5{,}040$. The rest, $10{,}000 - 5{,}040 = 4{,}960$, have at least one repetition.

## How do trees help with probability?

If all the paths are equally likely, count the good ones and divide by the total. Toss a coin and roll a die. There are $2 \times 6 = 12$ paths. "Heads and an even number" is on 3 of them, so its probability is $\frac{3}{12} = \frac{1}{4}$.

### What if the paths aren't equally likely?

Write the probability on each branch and multiply along the path. A bag has 3 red marbles and 2 blue ones, and you take two without putting the first back. The first is red with a probability of $\frac{3}{5}$. Then 4 marbles are left, and 2 of them are red, so the second is red with $\frac{2}{4}$. Along that path:

$$
P(\text{red, red}) = \frac{3}{5} \times \frac{2}{4} = \frac{3}{10}
$$

The probabilities of the branches that leave from one point must always add up to 1. It is an easy check on your drawing.

## Your turn

**A shop sells T-shirts in 5 colors and 4 sizes. How many kinds are there?** Each color comes in every size, so you multiply: $5 \times 4 = 20$ kinds.

**How many four-letter codes can you make with the letters A, B and C if you may repeat them?** Each of the four places has 3 options, so there are $3^4 = 81$ codes.

**Why do you divide by 2 when you count handshakes?** Counting each person and all the others gives every handshake twice, once from each side. One handshake between two people has no order, so you take half.

**In a counting problem with a restriction, where should you start?** Start with the place that has the restriction. If you leave it for the end, the number of options there may depend on what you chose before.

**When do you add the numbers of options instead of multiplying them?** You add when you choose one thing or another, since the options exclude each other. You multiply when you choose one thing and then another.

## What to take away

A tree diagram shows every result as a path, and the number of paths is the product of the options at each level. Ask whether repetition is allowed and whether the order matters. If it doesn't, divide by the number of ways to order each group. Start with the most restricted place, and count the opposite when that is easier. With a probability on every branch, multiply along the path.
