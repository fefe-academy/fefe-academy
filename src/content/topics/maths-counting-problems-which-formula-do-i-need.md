---
title: "Counting Problems: Which Formula Do I Need?"
level: 3
subject: maths
unit: "K"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Arrangement, permutation, combination? Two questions are enough to find out. And then, a whole set of problems where the trick is not the formula."
---
In a locker room, there's a "combination lock". It opens with 7-3-9, but not with 9-3-7. So the order matters, and in mathematics, that's anything but a combination! It should be called an arrangement lock. Nobody's ever going to change the name. But you should be able to explain to your friends why it's wrong, preferably while they're trying to open it.

## Two questions

1. Does the **order** matter? Is AB something different from BA?
2. Can something come **more than once**?

| | Without repeating | With repeating |
| --- | --- | --- |
| Order matters | $\frac{n!}{(n - k)!}$ | $n^k$ |
| Order doesn't matter | $\binom nk = \frac{n!}{k!(n - k)!}$ | see below |
| All $n$ in a row | $n!$ | $\frac{n!}{a! b! \cdots}$ |

![A decision chart. Does the order matter? Can it repeat? It leads to four formulas with a small example each.](/figures/countflow.svg)

**Example 1.** From 10 people:
- president, vice president and treasurer: order matters, $10 \cdot 9 \cdot 8 = 720$.
- a team of three: order doesn't matter, $\binom{10}{3} = 120$.
- three prizes in three drawings, and anybody can win again: $10^3 = 1000$.

The team's 6 times smaller than the first, because $3! = 6$ orders make the same team.

**Example 2.** Each of 8 friends shakes hands with every other one: $\binom 82 = 28$. Each **writes** to every other one: $8 \cdot 7 = 56$ letters. A handshake has no direction, and a letter does.

**Example 3.** Three scoops of ice cream out of 6 flavors, and you may take the same one again. If the order in the cone doesn't matter to you: $\binom{6 + 3 - 1}{3} = \binom 83 = 56$. That's the fourth box: candies and lines from the last lesson.

## Several groups: multiply

**Example 4.** A team with 2 girls out of 7 and 3 boys out of 9: $\binom 72 \cdot \binom 93 = 21 \cdot 84 = 1764$.

**Example 5.** A team of 4 out of 7 girls and 5 boys with **at least one** boy. All minus none: $\binom{12}{4} - \binom 74 = 495 - 35 = 460$.

Be careful with this trap: "First I take one boy, 5 ways, and then any three others, $\binom{11}{3} = 165$. That's 825." It's more than all the teams there are! The team with Tom and Ben gets counted twice, once with Tom first, and once with Ben first. So "at least" never means "take one first".

**Example 6.** A team of 4 with **more** girls than boys: 4 girls: 35. 3 girls and 1 boy: $35 \cdot 5 = 175$. Together 210.

## First choose, then arrange

**Example 7.** Words with 2 different vowels (out of 5) and 3 different consonants (out of 21). Choose: $\binom 52 \cdot \binom{21}{3} = 10 \cdot 1330$. Then arrange five letters: $\cdot 120$. That's 1,596,000. Hard problems often have these two steps, and if you keep them apart, they're easy.

**Example 8.** 5 couples have their picture taken in a row, and each couple wants to stand together. Arrange the couples: $5! = 120$. Within each couple, 2 ways: $2^5 = 32$. 3,840.

**Example 9.** 4 boys and 3 girls in a row, and no two girls next to each other. First the boys: $4! = 24$. They make 5 gaps. The girls into three different gaps: $5 \cdot 4 \cdot 3 = 60$. 1,440.

## Geometry

**Example 10.** 10 points on a circle. Lines through two of them: $\binom{10}{2} = 45$. Triangles: $\binom{10}{3} = 120$. And how many **diagonals** does a polygon with ten corners have? $45 - 10 = 35$, because 10 of the lines are sides.

![Ten points on a circle with all 45 connecting lines. The ten sides are bold.](/figures/tenpoints.svg)

**Example 11.** In how many points do all these diagonals cross, if never three meet in one point? Every crossing needs **four** corners, and four corners make exactly one crossing. So $\binom{10}{4} = 210$. No drawing could've told you that so fast.

**Example 12.** How many rectangles are on a chessboard? Each needs 2 of the 9 vertical lines and 2 of the 9 horizontal ones: $36^2 = 1296$. And only 204 of them are squares.

If you're not sure at the end, make the numbers tiny, with 3 people or 4 points, and write down everything. A formula that's wrong for 3 is wrong for 300.

So the lock at the beginning? Three digits out of ten, in order, and they may repeat: $10^3 = 1000$. If it really were a combination, with three different digits in any order, there'd be only 120. A thief would be done in four minutes.

## Your turn

**Which two questions decide on the formula?** Does the order matter, and can things repeat?

**You choose 3 pizza toppings out of 9. How many ways?** $\binom 93 = 84$.

**Gold, silver and bronze among 9 runners: how many ways?** $9 \cdot 8 \cdot 7 = 504$.

**How many diagonals does a hexagon have?** $\binom 62 - 6 = 9$.

**How do you count teams with at least one boy?** All the teams minus those with only girls.

## What to take away

Does order matter? Can it repeat? After that: groups get multiplied, cases get added, "at least" is all minus none, and hard problems are first choose, then arrange.
