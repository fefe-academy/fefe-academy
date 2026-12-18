---
title: "The Real Numbers as One System"
level: 2
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Rationals and irrationals together make one complete system, with no gaps in it. This lesson is about the number line as a continuous whole and what that buys us."
---

The number line does not have holes in it. And that sounds obvious until you ask what would happen if it did, and the answer is that half of calculus stops existing. And the fact that the real numbers fill the line completely is called **completeness**, and it is the property that separates them from the rationals.

And this lesson puts the rationals and the irrationals together as one system and looks at what that system is like.

## The real numbers

And the **real numbers**, written $\mathbb{R}$, are all the numbers that can be placed on a number line: every rational number and every irrational number together. And they include the integers, the fractions, the decimals that go on forever, and the negative numbers, and zero.

And the name "real" was coined to distinguish them from the **complex numbers**, which extend the number line with a second axis and cover quantities that the real numbers cannot describe.

And the real numbers form a **field**, which is a set of numbers you can add, subtract, multiply and divide, and where the answers come out in the set again. And that property, closed under the four operations, is what makes them so useful for describing the physical world.

### Worked calculation: the field properties in action

And you want to simplify $\frac{\sqrt{2}}{2}$. And you can do it by rationalizing, which means removing the irrational number from the denominator. And you multiply the numerator and denominator by $\sqrt{2}$, and the denominator becomes $\sqrt{2}\times\sqrt{2} = 2$, which is rational.

$$
\frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{\sqrt{2}} = \frac{2}{2\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}
$$

And every step stayed inside the real numbers, which is exactly what the field property guarantees.

## The gap in the rationals

And here is the reason the real numbers had to be built the way they were. And the rationals are **dense** on the number line, which means that between any two distinct rationals there is always another rational. And between 1 and 2 there is 1.5, and between 1.5 and 1.6 there is 1.55, and you can keep going forever.

And but the rationals are not **complete**, and the way they fail is worth seeing. And consider the sequence $1, \sqrt{2}, \sqrt{3}, \sqrt{4}, \dots$, that is, the square roots of the counting numbers. And every term of this sequence is irrational except the perfect squares. And the terms get closer and closer together, and the sequence is getting closer and closer to some limit, and that limit is $\sqrt{5}$, which is irrational.

And so the rationals have a hole in them at $\sqrt{5}$, a point where you can approach from either side using rational numbers but never arrive. And the **rationals are not closed under limits**, and the real numbers are.

## What completeness buys

And completeness is not an abstract nicety. And it is the property that guarantees the intermediate value theorem, which says that if a continuous function takes the values 2 and 5 at two points, then somewhere in between it takes the value 3. And that is the mathematical form of the fact that if you walk continuously from one side of a river to the other, at some moment you are in the river.

And it is also what guarantees that the square root of every positive number exists, and that every number with a non-terminating decimal expansion is a real number. And the general fact is this: a **complete ordered field** is a set of numbers that is ordered, closed under the four operations, and has no gaps. And the real numbers are the unique complete ordered field, up to relabeling, and that uniqueness is why every formula you have ever seen behaves the same way everywhere.

## The decimal expansion

And there is a second way to describe the real numbers, and it is the more concrete one. And every real number has a decimal expansion, and the expansion either terminates, like 2.5, or repeats, like $\frac{1}{3}$, or goes on forever without repeating, like $\pi$. And the first two kinds are rational and the third kind is irrational, and together the three kinds make up every real number.

And there is one small subtlety that catches people. And some numbers have two decimal expansions, because $0.4999...$ is the same number as $0.5$, and $2.999...$ is the same as 3. And the rule is that the expansion that ends in an endless string of nines is the duplicate of the one that terminates.

### Worked calculation: placing a number on the line

And where does $0.333...$ sit? And it sits at exactly one third of the way from 0 to 1. And to see it, multiply by 3 and you get $0.999...$, which is exactly 1. And so $\frac{1}{3} = 0.333...$, and the number is rational, which you already knew.

And where does $\sqrt{2}$ sit? And between 1.4142 and 1.4143, and inside that interval, and inside the next one, and so on, forever. And that is what an irrational number is on the number line: a point you can bracket more and more tightly and never land on.

## The operations and their names

And the real numbers come with a small set of named properties, and they are worth knowing by name because they are the vocabulary of every later argument.

And they are **commutative** under addition and multiplication, so $a + b = b + a$. And they are **associative**, so $(a + b) + c = a + (b + c)$. And there is an **additive identity**, which is 0, and a **multiplicative identity**, which is 1. And every real number has an **additive inverse**, its negative, and every nonzero real has a **multiplicative inverse**, its reciprocal.

And the distributive law ties them together: $a(b + c) = ab + ac$. And that one law is the engine behind expanding brackets, and it is the law the whole of algebra is built on.

And the order behaves the way you expect with the operations, with one important exception that catches people out. And multiplication by a negative number **reverses** the order, so if $a < b$ then $-a > -b$. And that is the algebraic version of the fact that walking backwards along the number line moves you the other way.

## Your turn

**What is completeness?** The property that there are no gaps, so that a sequence of numbers approaching a limit always has a limit inside the set.

**Are the rational numbers complete? Why not?** No, because a sequence of square roots of the counting numbers converges to the irrational number $\sqrt{5}$, which is not rational.

**Simplify $\frac{1}{\sqrt{3}}$.** Multiply top and bottom by $\sqrt{3}$ to get $\frac{\sqrt{3}}{3}$.

**Is 3 the same number as 2.999...?** Yes, because 2.999... is the repeating expansion that duplicates the terminating expansion of 3.

**What does the intermediate value theorem say?** If a continuous function takes two values, then it takes every value between them somewhere in between.

## What to take away

The real numbers are the rationals and the irrationals together, and they form a closed, ordered system with no gaps. The rationals alone are not complete, because sequences of them can converge to a limit that is not rational. And completeness is what guarantees square roots, the intermediate value theorem, and the existence of limits, which is why it is the property that the whole of calculus rests on.
