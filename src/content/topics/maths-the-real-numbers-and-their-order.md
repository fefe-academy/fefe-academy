---
title: "The Real Numbers and Their Order"
level: 4
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The number line has no holes, and that is a stronger statement than it sounds. See what real numbers are, how their order works, and what a bound is."
---
Take all the fractions. Between any two of them, there's another one, and between those, a million more. You'd think that they fill the whole line. But now draw a square with side 1, take its diagonal with a compass, and swing it down onto the line. The tip lands on a place where there's no fraction at all. So this line, which looked completely full, has a hole in it, and it's got infinitely many of them.

## Fractions aren't enough

**Example 1.** $\sqrt 2$ isn't a fraction. Suppose it were $\frac pq$ in lowest terms. Then $p^2 = 2q^2$, so $p^2$ is even, and so is $p$. Write $p = 2k$: $4k^2 = 2q^2$, $q^2 = 2k^2$, so $q$ is even, too. But then the fraction wasn't in lowest terms. Contradiction. So there's no such fraction.

**Example 2.** A decimal that stops or repeats is always a fraction. $x = 0.2\overline{36}$: $1000x - 10x = 236.\overline{36} - 2.\overline{36} = 234$, so $x = \frac{234}{990} = \frac{13}{55}$.

And the other way around: if you divide $p$ by $q$, there are only $q$ possible remainders, so sooner or later, one comes back. So the **irrational** numbers are exactly those whose decimals never stop and never repeat.

![The families of numbers as nested regions: natural, whole, rational and real, with irrational numbers as the part outside the fractions.](/figures/realtree.svg)

**Example 3.** Rational plus irrational is irrational. If $3 + \sqrt 2 = r$ were a fraction, then $\sqrt 2 = r - 3$ would be one, too. But irrational plus irrational can be anything: $\sqrt 2 + (5 - \sqrt 2) = 5$.

## The order

For any two real numbers, exactly one of these is true: $a < b$, $a = b$ or $a > b$. And you may calculate with inequalities, if you follow the rules:

| You do | The sign |
| --- | --- |
| add or subtract anything | stays |
| multiply by a positive number | stays |
| multiply by a negative number | flips |
| take $\frac 1x$, both of the same sign | flips |
| square, both positive | stays |

**Example 4.** From $2 < 5$: $\frac 12 > \frac 15$. And from $-3 < 2$, you can't conclude that $9 < 4$. Squaring only works if both are positive.

**Example 5.** Which is larger, $\sqrt 2 + \sqrt 7$ or $\sqrt 3 + \sqrt 6$? Square them, since both are positive: $9 + 2\sqrt{14}$ and $9 + 2\sqrt{18}$. The second one's larger, without a calculator.

**Example 6.** For any two numbers, $(a - b)^2 \ge 0$. So $a^2 + b^2 \ge 2ab$. With $a = \sqrt x$ and $b = \sqrt y$, you get $\frac{x + y}{2} \ge \sqrt{xy}$. The normal average is never smaller than the geometric one. Out of one harmless square, you've got a famous inequality. Try it with 4 and 9: $6.5 \ge 6$.

## Bounds

A set of numbers is **bounded above** if there's a number that none of them gets past. Each number like that is an **upper bound**. The smallest of all the upper bounds is the **supremum**.

**Example 7.** $A = (1, 4)$. Upper bounds: 4, 5, 100. The supremum's 4, although 4 isn't in $A$. So $A$ has a supremum, but no **maximum**. If you take $[1, 4]$ instead, then 4 is both.

**Example 8.** $B = \left\{\frac 12, \frac 23, \frac 34, \frac 45, \dots\right\}$. Its minimum's $\frac 12$. And above? Every element is less than 1, and they come as close as you like. So the supremum's 1, and there's no maximum.

![The fractions one half, two thirds, three quarters and so on as dots on the number line. They crowd together just below 1, which is marked as the smallest upper bound.](/figures/suprem.svg)

And now comes the sentence that makes the real numbers what they are: **every nonempty set that's bounded above has a supremum in $\mathbb R$**. This is called **completeness**. For fractions, it's wrong.

**Example 9.** Take all the positive fractions with $q^2 < 2$: 1, 1.4, 1.41, 1.414… They're bounded, by 2 for example. But the smallest upper bound would be $\sqrt 2$, and that's not a fraction. In the world of fractions, there's a hole. In the real numbers, somebody's sitting there.

Everything you're going to learn about limits and derivatives rests on this one property. Without it, a curve could go from below the axis to above it, and it could slip through a hole without ever being zero.

## How dense are they?

**Example 10.** Between any two real numbers, there's a fraction. Between 3.14159 and $\pi$: $\pi - 3.14159 = 0.00000265$, so take $3.141592$. Between two fractions, there's always an irrational number, too: between $a$ and $b$, take $a + \frac{b - a}{\sqrt 2}$. So both kinds are packed in everywhere. And still, there are more irrational ones, in the sense that you can write the fractions down in a list, and the others, you can't. Georg Cantor proved that in 1874, and not everybody was happy about it.

## Your turn

**Is every decimal a fraction?** No. Only those that stop or repeat. The others are irrational.

**$a < b$, both positive. What about $\frac 1a$ and $\frac 1b$?** $\frac 1a > \frac 1b$. The order is reversed.

**What's the supremum of $(2, 7)$?** 7. It isn't in the set, so there's no maximum.

**When may you square both sides of an inequality?** If both sides are positive or zero.

**What does completeness of the real numbers mean?** Every nonempty set that's bounded above has a smallest upper bound in the real numbers, so the line has no holes.

## What to take away

Fractions leave holes in the line, and the real numbers fill them all. Keep an eye on the signs when you work with inequalities, and remember: a supremum always exists for a bounded set, a maximum doesn't.
