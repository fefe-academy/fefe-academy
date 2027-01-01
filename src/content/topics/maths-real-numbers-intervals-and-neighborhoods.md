---
title: "Real Numbers, Intervals and Neighborhoods"
level: 3
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The number line has no gaps. Learn to name pieces of it, with and without their ends, and to measure closeness with an absolute value."
---
An elevator has a small sign: "Max. 450 kg". A roller coaster says: "You must be at least 1.40 m". A pill bottle says: "Store between 15 and 25 °C". None of these signs names one number. Each one names a whole piece of the number line, and somebody had to decide if the ends belong to it.

## A line without gaps

The rational numbers are the fractions. On the line, they're packed so tightly that between any two of them, there's always another one, for example their average. You'd think they'd fill the line completely. But they don't. $\sqrt 2$ is a perfectly good length, the diagonal of a unit square, and no fraction hits it. Numbers like that are called **irrational**: $\sqrt 2$, $\sqrt[3]{5}$, $\pi$. Their decimals never end and never repeat.

Put both kinds together, and you've got the **real numbers**, $\mathbb R$. Now every point of the line has a number, and every number has a point.

![Nested boxes. The natural numbers lie inside the integers, those inside the rational numbers. Next to the rational numbers, in the same big box of real numbers, lie the irrational ones.](/figures/realsets.svg)

**Example 1.** Where does each one belong? $-7$ is an integer, $0.\overline{27} = \frac{3}{11}$ is rational, $\sqrt{49} = 7$ is even natural, $\sqrt{50}$ is irrational. First simplify, then decide. A root sign alone doesn't make a number irrational.

**Example 2.** Is $0.101001000100001\dots$ rational? There's a pattern, but it isn't a repeating block. So it's irrational. Most real numbers are like that, and hardly any of them has a name.

## Intervals

An **interval** is a piece of the line between two ends. A square bracket means that the end belongs to it, and a parenthesis means that it doesn't.

| Name | Interval | As an inequality |
| --- | --- | --- |
| closed | $[a, b]$ | $a \le x \le b$ |
| open | $(a, b)$ | $a < x < b$ |
| half-open | $[a, b)$ | $a \le x < b$ |
| half-line | $[a, +\infty)$ | $x \ge a$ |
| half-line | $(-\infty, b)$ | $x < b$ |

![Four number lines with colored pieces. Filled dots mark ends that belong to the interval, and empty dots mark ends that do not. Two of the pieces have an arrow and go on forever.](/figures/fourintervals.svg)

Infinity isn't a number, so nothing can ever arrive there. That's why it always gets a parenthesis.

**Example 3.** The signs from the beginning: the load is in $[0, 450]$, the height in $[1.40, +\infty)$, the temperature in $[15, 25]$. What about "children under 12 ride free"? That's $[0, 12)$. On your twelfth birthday, you pay.

**Example 4.** How many whole numbers are in $[-3, 4)$? They're $-3, -2, \dots, 3$, so seven. And how many in $(2.1, 2.9)$? None at all, but infinitely many real ones.

## Together and in common

The **union** $A \cup B$ holds everything that's in at least one of them. The **intersection** $A \cap B$ holds only what's in both.

**Example 5.** $A = [-2, 3)$ and $B = (1, 5]$. Draw them one above the other. $A \cup B = [-2, 5]$ and $A \cap B = (1, 3)$. The 3 isn't in $A$, so it isn't in the intersection. The 1 isn't in $B$, so it isn't either.

**Example 6.** $(-\infty, 2] \cap [2, +\infty)$ is a single point, $\{2\}$. With two parentheses, it would be empty. That's how much one little bracket can matter.

**Example 7.** A store's open from 9 to 14 and from 17 to 20: $[9, 14] \cup [17, 20]$. Two pieces stay two pieces. You can't write a union with a gap as one interval.

## The absolute value is a distance

$|x|$ is how far $x$ is from zero, and $|x - a|$ is how far $x$ is from $a$. Read it that way, and most problems solve themselves.

**Example 8.** $|x - 3| = 5$ asks: which numbers are 5 away from 3? They're $-2$ and $8$.

**Example 9.** $|x - 3| < 5$ asks for all those that are closer than 5: the interval $(-2, 8)$. And $|x - 3| \ge 5$ are the far ones: $(-\infty, -2] \cup [8, +\infty)$.

All the numbers closer to $a$ than some distance $r$ are called the **neighborhood** of $a$ with radius $r$:

$$
E(a, r) = \{x : |x - a| < r\} = (a - r, \; a + r)
$$

![A number line with the point a in the middle of a colored open piece. The distance r is marked to the left and to the right of it.](/figures/neighborhood.svg)

**Example 10.** Go backward, too. Which neighborhood is the interval $(4, 10)$? The center's in the middle, $\frac{4 + 10}{2} = 7$, and the radius is half the length, 3. So it's $E(7, 3)$, or $|x - 7| < 3$. A pill machine that makes pills of 7 mm give or take 3 would be a terrible machine, but that's exactly how its tolerance would be written.

## Your turn

**What's the difference between $[2, 5]$ and $(2, 5)$?** The first one includes 2 and 5. The second includes all the numbers in between, but not the two ends.

**Is $\sqrt{0.25}$ irrational?** No. It's 0.5, a fraction. You have to simplify first.

**Write "at least 18" as an interval.** $[18, +\infty)$. "At least" includes the 18, and infinity always gets a parenthesis.

**What does $|x + 2| < 1$ mean?** The distance from $x$ to $-2$ is less than 1, so $x$ lies in $(-3, -1)$.

**What's $[0, 4] \cap (4, 9)$?** Empty. The only candidate would be 4, and the second one doesn't contain it.

## What to take away

The real numbers fill the whole line. Intervals are its pieces, with brackets for ends that belong and parentheses for ends that don't, and |x − a| < r says "closer to a than r".
