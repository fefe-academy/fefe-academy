---
title: "Intervals: Pieces of the Number Line"
level: 2
subject: maths
unit: "A"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Round and square brackets, infinity and absolute values: a short way to write everything from here to there, with the ends or without them."
---
A sign at a playground says: *For children from 3 to 12.* Is somebody allowed in who turned 12 yesterday? And who turns 13 tomorrow? Then there's the roller coaster, where you have to be **at least** 140 cm tall, and the kids' ticket for everybody **under** 12. Small words, and on the day of your birthday they decide what you pay. Mathematicians got tired of arguing about it and invented a bracket.

## From here to there

An **interval** is everything on the number line between two ends: not just the whole numbers, but all the fractions, the roots, all of it. The only question is whether the ends themselves are included.

| Name | Written | Means | On the line |
| --- | --- | --- | --- |
| Closed | $[3, 7]$ | $3 \le x \le 7$ | both dots filled |
| Open | $(3, 7)$ | $3 < x < 7$ | both dots empty |
| Half-open | $[3, 7)$ | $3 \le x < 7$ | left filled, right empty |
| Half-open | $(3, 7]$ | $3 < x \le 7$ | left empty, right filled |

A **square** bracket holds the number tight, so it belongs to the interval. A **round** one lets it slip away.

![Four number lines one below the other, showing the closed interval from 3 to 7, the open one, the half-open one that includes 3, and the ray from 3 to infinity. Filled dots belong to the interval, empty ones do not.](/figures/intervalkinds.svg)

The smaller number always comes first. $[7, 3]$ would be an interval with nothing in it.

**Example 1.** The roller coaster takes people from 140 cm up to and including 195 cm: $[140, 195]$. The kids' ticket is for ages from 3 until the twelfth birthday: $[3, 12)$. On the day you turn 12, you pay the full price.

## Is there a last number before 7?

In $[3, 7]$ the greatest number is 7. And in $(3, 7)$? You might say 6.9, but 6.99 is greater, and 6.999 is greater still. There's no greatest number in there at all. You can go on toward 7 forever without arriving. So that little round bracket says something quite deep.

Be careful: 6.999… with endless nines **is** 7, so it isn't in there either.

## With no end

What about "everybody who's at least 140 cm tall"? Then the interval goes on and on, and you write the sign for infinity:

$$
[140, \infty) \qquad \text{means} \qquad x \ge 140
$$

Infinity always gets a **round** bracket. It isn't a number, just a way of saying that it never stops, so you can't hold it.

**Example 2.** "Less than 5" is $(-\infty, 5)$. "At most 5" is $(-\infty, 5]$. And all the real numbers together are $(-\infty, \infty)$, or simply $\mathbb{R}$.

## Distance from a point

Here's an interval in different clothing. A package of rice says 1,000 g, with a tolerance of 15 g. So the real weight $x$ may be at most 15 g away from 1,000. Distance is what the **absolute value** is for:

$$
|x - 1000| \le 15 \quad \Longleftrightarrow \quad 985 \le x \le 1015
$$

Read $|x - a|$ as "the distance between $x$ and $a$". Then you don't have to memorize anything.

- $|x - a| < r$ is the open interval $(a - r, \; a + r)$, which is called a **neighborhood** of $a$ with radius $r$.
- $|x - a| > r$ is everything farther away than $r$, so it's in two pieces.

**Example 3.** Solve $|x - 2| < 5$. Everything less than 5 away from 2: $(-3, 7)$.

**Example 4.** And backward: write $[4, 10]$ as a distance. The middle is $\frac{4 + 10}{2} = 7$, and it's 3 to each end. So $|x - 7| \le 3$.

**Example 5.** $|x + 1| \ge 4$. Since $x + 1 = x - (-1)$, it's about the distance from $-1$. At least 4 away means $x \le -5$ or $x \ge 3$.

## Two intervals at once

You're looking for a day when two friends both have time. That's the **intersection**, written $\cap$: what lies in both of them. If one friend's enough, it's the **union**, written $\cup$: what lies in at least one.

**Example 6.** $A = [1, 6)$ and $B = (4, 9]$. Draw them one above the other, and read straight down.

$$
A \cap B = (4, 6) \qquad A \cup B = [1, 9]
$$

4 isn't in $B$ and 6 isn't in $A$, so neither of them is in both.

With the two pieces from Example 5, you'd write $(-\infty, -5] \cup [3, \infty)$. And if two intervals have nothing in common, the intersection is the **empty set**, $\varnothing$.

**Example 7.** A medicine has to be kept above 2 °C and no warmer than 8 °C. The refrigerator varies over $[1, 6]$. When is the medicine fine? In $(2, 8] \cap [1, 6] = (2, 6]$. So between 1 and 2 degrees there's a problem, and somebody ought to turn a knob.

## Your turn

**Does 7 belong to [3, 7)?** No. The round bracket means that the end isn't included.

**Write "x is greater than −2" as an interval.** (−2, ∞), with round brackets on both sides.

**What's the intersection of [0, 5] and [5, 8]?** Just the number 5. It belongs to both of them, and nothing else does.

**Write the numbers that are at most 2 away from 6, as an interval.** [4, 8]. As a distance: |x − 6| ≤ 2.

**What's the smallest number in (0, 1)?** There isn't one. Halve any number in there and you'll get a smaller one that's still in it.

## What to take away

Square brackets include the end, round ones leave it out, and infinity always gets a round one. |x − a| is the distance from a, so |x − a| < r gives an interval around a. Intersection means in both, union means in at least one.
