---
title: "Nonlinear Equations and Inequalities"
level: 4
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "An inequality describes a whole range of values instead of a single one, and solving it means finding where one graph lies above or below another."
---
How is solving an inequality different from solving an equation? An
equation asks where two sides are equal, and the answer is usually a few
separate points. An inequality asks where one side is larger than the
other, and the answer is usually a whole stretch of the number line. The
algebra is the same for both, except for one extra rule about
multiplying by negative numbers.

This lesson starts with equations that are not linear, because you often
have to solve one of those before you can solve an inequality.

## How do you solve an equation that is not linear?

An equation is **nonlinear** when the unknown is squared, cubed, under
a root or in a denominator. The usual plan is to bring everything to one
side and factor, or to replace a repeated expression with a single
letter. Two habits keep you out of trouble. Never divide both sides by
something that could be zero, because that can lose a solution. If you
square both sides, or multiply them by an expression that contains the
unknown, check every answer in the original equation, because that can
add a false one.

### How do you solve an equation with a square root?

You want to solve $\sqrt{x} = x - 6$. Squaring both sides gives
$x = x^2 - 12x + 36$, which is $x^2 - 13x + 36 = 0$, and that factors as
$(x - 4)(x - 9) = 0$. Now you check both answers. At $x = 9$ both sides
are 3, so 9 is a solution. At $x = 4$ the left side is 2 and the right
side is $-2$, so 4 is a false solution that came in when you squared.

### How do you solve an equation by substitution?

You want to solve $x^4 - 5x^2 + 4 = 0$. If you write $u$ for $x^2$, the
equation becomes $u^2 - 5u + 4 = 0$, which factors as
$(u - 1)(u - 4) = 0$. That means $x^2 = 1$ or $x^2 = 4$, so there are
four solutions, $x = 1$, $x = -1$, $x = 2$ and $x = -2$.

## What rule flips the inequality sign?

When you multiply or divide both sides of an inequality by a negative
number, you must **reverse** the direction of the sign. In every other
way you can treat it like an equation.

If $x > 3$, then adding 5 to both sides gives $x + 5 > 8$, and the sign
stays the same. Multiplying both sides by $-1$ gives $-x < -3$, and the
sign is reversed. Numbers show you why: 6 is greater than 2, but $-6$ is
less than $-2$.

### How do you solve an inequality?

You want to solve $3x - 7 < 11$. Adding 7 to both sides gives $3x < 18$.
Dividing by 3, which is positive, keeps the direction, so $x < 6$.

Now try $7 - 3x > 1$. Subtracting 7 from both sides gives $-3x > -6$.
Dividing by $-3$, which is negative, reverses the sign, so $x < 2$. A
quick test confirms it: at $x = 0$ the left side is 7, which is greater
than 1, and at $x = 3$ it is $-2$, which is not.

## How do you write an inequality in interval notation?

The answer to an inequality is a set of numbers, and there is a short
way to write it called **interval notation**. $x < 6$ becomes
$(-\infty, 6)$. A square bracket means that the end is included, and a
parenthesis means that it is not. Infinity always gets a parenthesis,
because it is not a number that can be included.

In the same way, $2 \le x \le 5$ is written $[2, 5]$ and $x > 3$ is
written $(3, \infty)$. The condition $x \ne 4$ leaves two intervals,
which are joined with a union sign: $(-\infty, 4) \cup (4, \infty)$.

## How do you solve with a sign chart?

When an inequality is not linear, you bring everything to one side, find
where that expression is zero, and then test the intervals between those
points.

### How do you solve a quadratic inequality?

You want to solve $x^2 - 5x + 6 > 0$. The left side factors as
$(x - 2)(x - 3)$, so it is zero at $x = 2$ and at $x = 3$. Between those
two points the factors have opposite signs and the product is negative.
Outside them the factors have the same sign and the product is positive.

The solution is $x < 2$ or $x > 3$, which in interval notation is $(-\infty, 2) \cup (3, \infty)$.

A **sign chart** makes this routine. You mark the zeros in order on a
number line, you test one point in each interval, and you write the sign
of the expression above that interval.

## How does a sign chart work for a fraction?

A fraction is zero where its numerator is zero, and it is undefined
where its denominator is zero. Its sign can change at both kinds of
point, so both go on the chart.

It is tempting to multiply both sides by the denominator to get rid of
it. That is risky, because the denominator can be negative for some
values of $x$, and then the sign would have to be reversed.

### How do you solve a rational inequality?

You want to solve $\frac{x - 1}{x + 3} > 0$. The points to mark are
$x = 1$, where the fraction is zero, and $x = -3$, where it is
undefined. They make three intervals: $(-\infty, -3)$, $(-3, 1)$ and
$(1, \infty)$. Testing $x = -4$ gives $\frac{-5}{-1} = 5$, which is
positive. Testing $x = 0$ gives $-\frac{1}{3}$, which is negative.
Testing $x = 2$ gives $\frac{1}{5}$, which is positive.

The solution is $(-\infty, -3) \cup (1, \infty)$. The point $x = 1$ is
not included, because the fraction is zero there and zero is not greater
than zero.

## What do inequalities in two variables describe?

An inequality in two variables describes a **region** of the plane. Its
boundary is the line or the curve where the two sides are equal.

For example, $y > 2x + 1$ is the region above the line $y = 2x + 1$, and
$x^2 + y^2 < 25$ is the inside of the circle of radius 5 around the
origin.

### How do you find the region described by several inequalities?

You want the region where $y \ge x + 2$, $y \le 6$ and $x \ge 0$. The
first inequality is the region on or above the line $y = x + 2$. The
second is the region on or below the horizontal line $y = 6$. The third
is the region on or to the right of the $y$-axis. Together they make a
triangle, and its corners are where the boundary lines meet: $(0, 2)$,
$(0, 6)$ and $(4, 6)$. The last one comes from $x + 2 = 6$.

Regions like this one are at the heart of **linear programming**, where
each inequality is a limit, such as the hours or the materials you have,
and you want the largest profit or the lowest cost. If there is a best
answer, you can always find it at a corner of the region.

## How are inequalities used in the sciences?

In physics, a standing object tips over when the vertical line through
its center of mass falls outside its base, so staying upright is an
inequality about distances.

In chemistry, a solution is saturated when its concentration is exactly
the most the liquid can hold. It is unsaturated below that limit and
supersaturated above it, and a supersaturated solution can crystallize
as soon as you disturb it.

Friction gives you another one. A box on the floor stays still as long
as your push is no larger than the maximum friction force, so "the box
does not slide" is an inequality too.

Radioactive decay leads to one as well. After exactly one half-life,
half of a sample has decayed, and after any longer time more than half
has.

In statistics, a **confidence interval** is a statement that the true
value probably lies between two numbers, and collecting more data makes
that range narrower.

## Your turn

**What is the solution of $-2x + 5 > 11$?** Subtracting 5 gives
$-2x > 6$, and dividing by $-2$ reverses the sign, so $x < -3$.

**What is the solution of $3(x - 1) \le 9$ in interval notation?**
Dividing by 3 gives $x - 1 \le 3$, so $x \le 4$, which is the interval
$(-\infty, 4]$.

**For which values of $x$ is $x^2 - 1 < 0$?** The left side is zero at
$x = -1$ and $x = 1$ and negative between them, so the solution is
$-1 < x < 1$.

**Why must you reverse an inequality when you divide it by a negative
number?** Because changing the signs reverses the order of the numbers:
6 is greater than 2, but $-6$ is less than $-2$.

**What region does $x + y < 4$ describe?** It is the half of the plane
below the line $x + y = 4$, not including the line itself.

## What to take away

You solve a nonlinear equation by factoring or by substitution, and you
check the answers whenever you have squared both sides. You solve an
inequality with the same algebra, except that multiplying or dividing by
a negative number reverses the sign. The answer is a set of numbers, and
interval notation shows whether the ends are included. In two variables
an inequality describes a region of the plane, and linear programming
looks for the best answer at the corners of such a region.
