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

What does it mean that the number line does not have holes in it, and why does that matter? That sounds obvious until you ask what would happen if it did, and the answer is that half of calculus stops existing. The fact that the real numbers fill the line completely is called **completeness**, and it is the property that separates them from the rationals.

This lesson puts the rationals and the irrationals together as one system and looks at what that system is like.

## What are the real numbers?

The **real numbers**, written $\mathbb{R}$, are all the numbers that can be placed on a number line: every rational number and every irrational number together. They include the integers, the fractions, the decimals that go on forever, and the negative numbers, and zero.

The name "real" was coined to distinguish them from the **complex numbers**, which extend the number line with a second axis and cover quantities that the real numbers cannot describe.

The real numbers form a **field**, which is a set of numbers you can add, subtract, multiply and divide, and where the answers come out in the set again. That property, closed under the four operations, is what makes them so useful for describing the physical world.

### How do the field properties work in a calculation?

You want to simplify $\frac{\sqrt{2}}{2}$. You can do it by rationalizing, which means removing the irrational number from the denominator. You multiply the numerator and denominator by $\sqrt{2}$, and the denominator becomes $\sqrt{2}\times\sqrt{2} = 2$, which is rational.

$$
\frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{\sqrt{2}} = \frac{2}{2\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}
$$

Every step stayed inside the real numbers, which is exactly what the field property guarantees.

## Where is the gap in the rationals?

Here is the reason the real numbers had to be built the way they were. The rationals are **dense** on the number line, which means that between any two distinct rationals there is always another rational. Between 1 and 2 there is 1.5, and between 1.5 and 1.6 there is 1.55, and you can keep going forever.

The rationals are not **complete**, and the way they fail is worth seeing. Consider the sequence $1, \sqrt{2}, \sqrt{3}, \sqrt{4}, \dots$, that is, the square roots of the counting numbers. Every term of this sequence is irrational except the perfect squares. The terms get closer and closer together, and the sequence is getting closer and closer to some limit, and that limit is $\sqrt{5}$, which is irrational.

The rationals have a hole in them at $\sqrt{5}$, a point where you can approach from either side using rational numbers but never arrive. The **rationals are not closed under limits**, and the real numbers are.

## What does completeness guarantee?

Completeness is not an abstract nicety. It is the property that guarantees the intermediate value theorem, which says that if a continuous function takes the values 2 and 5 at two points, then somewhere in between it takes the value 3. That is the mathematical form of the fact that if you walk continuously from one side of a river to the other, at some moment you are in the river.

It is also what guarantees that the square root of every positive number exists, and that every number with a non-terminating decimal expansion is a real number. The general fact is this: a **complete ordered field** is a set of numbers that is ordered, closed under the four operations, and has no gaps. The real numbers are the unique complete ordered field, up to relabeling, and that uniqueness is why every formula you have ever seen behaves the same way everywhere.

## How does the decimal expansion describe real numbers?

There is a second way to describe the real numbers, and it is the more concrete one. Every real number has a decimal expansion, and the expansion either terminates, like 2.5, or repeats, like $\frac{1}{3}$, or goes on forever without repeating, like $\pi$. The first two kinds are rational and the third kind is irrational, and together the three kinds make up every real number.

There is one small subtlety that catches people. Some numbers have two decimal expansions, because $0.4999...$ is the same number as $0.5$, and $2.999...$ is the same as 3. The rule is that the expansion that ends in an endless string of nines is the duplicate of the one that terminates.

### How do you place a number on the line?

Where does $0.333...$ sit? It sits at exactly one third of the way from 0 to 1. To see it, multiply by 3 and you get $0.999...$, which is exactly 1. $\frac{1}{3} = 0.333...$, and the number is rational, which you already knew.

Where does $\sqrt{2}$ sit? Between 1.4142 and 1.4143, and inside that interval, and inside the next one, and so on, forever. That is what an irrational number is on the number line: a point you can bracket more and more tightly and never land on.

## What are the operations and their names?

The real numbers come with a small set of named properties, and they are worth knowing by name because they are the vocabulary of every later argument.

They are **commutative** under addition and multiplication, so $a + b = b + a$. They are **associative**, so $(a + b) + c = a + (b + c)$. There is an **additive identity**, which is 0, and a **multiplicative identity**, which is 1. Every real number has an **additive inverse**, its negative, and every nonzero real has a **multiplicative inverse**, its reciprocal.

The distributive law ties them together: $a(b + c) = ab + ac$. That one law is the engine behind expanding brackets, and it is the law the whole of algebra is built on.

The order behaves the way you expect with the operations, with one important exception that catches people out. Multiplication by a negative number **reverses** the order, so if $a < b$ then $-a > -b$. That is the algebraic version of the fact that walking backwards along the number line moves you the other way.

## Your turn

**What is completeness?** The property that there are no gaps, so that a sequence of numbers approaching a limit always has a limit inside the set.

**Are the rational numbers complete? Why not?** No, because a sequence of square roots of the counting numbers converges to the irrational number $\sqrt{5}$, which is not rational.

**Simplify $\frac{1}{\sqrt{3}}$.** Multiply top and bottom by $\sqrt{3}$ to get $\frac{\sqrt{3}}{3}$.

**Is 3 the same number as 2.999...?** Yes, because 2.999... is the repeating expansion that duplicates the terminating expansion of 3.

**What does the intermediate value theorem say?** If a continuous function takes two values, then it takes every value between them somewhere in between.

## What to take away

The real numbers are the rationals and the irrationals together, and they form a closed, ordered system with no gaps. The rationals alone are not complete, because sequences of them can converge to a limit that is not rational. Completeness is what guarantees square roots, the intermediate value theorem, and the existence of limits, which is why it is the property that the whole of calculus rests on.
