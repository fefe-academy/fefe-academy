---
title: "The Language of Algebra: Variables and Expressions"
level: 2
subject: maths
unit: "C"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Algebra is a language with rules about what you may write down and what you may do to it. Learn those rules and a page of symbols becomes a set of instructions."
---

What is algebra, and how is it different from arithmetic? Arithmetic
works with particular numbers. Algebra works with **expressions** that
hold for a whole family of numbers at once, and its rules tell you how
to change one expression into another without changing its value.

This lesson builds a working vocabulary: what the symbols mean, what you
are allowed to do with them, and how to keep track of what a piece of
notation is telling you.

## What are the parts of an expression?

An expression is built out of four kinds of thing. **Constants** are
fixed numbers, like the 7 in $7x$. **Variables** are letters that stand
for numbers. **Operations** are the steps to carry out: adding,
subtracting, multiplying, dividing and raising to a power. **Grouping
symbols**, such as parentheses and the bar of a fraction, show which
parts belong together.

An expression breaks up into **terms**, separated by the addition and subtraction signs. $3x^2 - 4x + 7$ has three terms: $3x^2$, $-4x$ and $7$. The number in front of a variable is the **coefficient**, and a term with no variable in it is a **constant term**.

The **degree** of a term is the power of the variable in it, so $3x^2$
has degree 2, $-4x$ has degree 1 and $7$ has degree 0. The degree of the
whole expression is the largest of these. $3x^2 - 4x + 7$ has degree 2,
and an expression of degree 2 is called a **quadratic**.

### How do you name the parts of an expression?

Take $5x^3 - 2x^2 + x - 9$. The terms are $5x^3$, $-2x^2$, $x$ and $-9$.
The coefficients are 5, $-2$ and 1, and the constant term is $-9$. The
degrees of the terms are 3, 2, 1 and 0, so the expression has degree 3.

The names tell you how an expression behaves. The degree says what kind
of graph it has and what kind of equation it leads to. In a linear
expression such as $5x - 9$, the coefficient says how fast the value
changes: it goes up by 5 each time $x$ goes up by 1.

## What are like terms and the distributive law?

Two terms are **like terms** if they have the same variable part, so
$3x$ and $-7x$ are like terms, and $3x$ and $3x^2$ are not. Like terms
can be combined into a single term. A sum of unlike terms, such as
$3x + 3x^2$, is perfectly correct, but it stays as two terms.

The reason is the distributive law, $a(b + c) = ab + ac$. Read from
right to left, it combines like terms, as in $3x + 5x = (3 + 5)x$. Read
from left to right, it removes parentheses.

### How do you expand and collect like terms?

Take $(2x - 3)(x + 4)$. Each term of the first factor multiplies each
term of the second: $2x \times x = 2x^2$, $2x \times 4 = 8x$,
$-3 \times x = -3x$, and $-3 \times 4 = -12$. Then the like terms
combine, because $8x - 3x = 5x$.

$$
(2x-3)(x+4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12
$$

The sign of each product follows one rule. It is positive when the two
signs are the same and negative when they differ, so $-3 \times 4 = -12$
and $-3 \times (-4) = 12$.

## How do you subtract one expression from another?

Many mistakes happen when a whole expression is subtracted. $A - B$
means $A + (-B)$, so the sign of every term of $B$ changes.

### How do you subtract an expression in parentheses?

Take $5x - (2x - 7)$. The whole of $2x - 7$ is being subtracted, so both
of its signs change, and you get $5x - 2x + 7$, which is $3x + 7$. The
most common mistake is to write $5x - 2x - 7$, which changes only the
first sign.

$$
5x - (2x - 7) = 5x - 2x + 7 = 3x + 7
$$

## What does it mean to evaluate and substitute?

To **evaluate** an expression is to replace the variables with numbers and calculate. The result is the **value** of the expression at those values.

### How do you evaluate a polynomial?

Take $3x^2 - 2x + 5$ with $x = -2$. You replace every $x$ with $-2$, and
you put the $-2$ in parentheses. That matters because $-2^2$ means the
negative of 2 squared, which is $-4$, while $(-2)^2$ is 4.

$$
3(-2)^2 - 2(-2) + 5 = 12 + 4 + 5 = 21
$$

## What is an identity?

An **identity** is an equation that is true for every value of the
variable. $2(x + 3) = 2x + 6$ is an identity, and so is
$(x + 1)(x - 1) = x^2 - 1$. Identities let you rewrite an expression in
a more useful form without changing its value, and a great deal of
algebra consists of doing exactly that.

### How do you use an identity?

You want to factor $x^2 - 9$. Because $(x-3)(x+3) = x^2 - 9$ is an
identity, you can write $(x-3)(x+3)$ in its place. The two forms look
different and always have the same value, and often only one of them is
easy to use. The factored form, for example, shows you at once that the
value is zero when $x$ is 3 or $-3$.

## How do you form expressions from words?

Turning a sentence into an expression is the most practical skill in
this lesson. First you **name the unknowns**, one letter for each
quantity, with its unit. Then you find the **relationships** between
them, and you **translate** each one into symbols.

### How do you turn a verbal expression into algebra?

The heating is off, and the temperature in a room falls by 3 degrees an
hour. When it reaches 18 degrees, the heating switches on and holds it
there. Let $t$ be the number of hours after the heating switches on, so
that $t$ is negative before that moment, and let $T$ be the temperature
in degrees Celsius.

After the switch-on the rule is simply $T = 18$. Before it, the room was
warmer. One hour earlier it was at 21 degrees, and two hours earlier it
was at 24. The rule for $t < 0$ is $T = 18 - 3t$. When $t$ is $-2$, for
example, it gives $18 + 6 = 24$.

## What is the order of operations, and what are its traps?

The order of operations is a convention, and people follow it so that an
expression means the same thing to everyone who reads it. Parentheses
come first, then powers, then multiplication and division from left to
right, then addition and subtraction from left to right. A few programs
do it differently. In a spreadsheet such as Excel, typing `=-2^2` gives 4,
while in ordinary mathematics $-2^2$ is $-4$.

Two traps are worth knowing. $3x^2$ means 3 times $x$ squared, while
$(3x)^2$ is $9x^2$, which is three times as large. $-2^2$ is $-4$, while
$(-2)^2$ is 4.

### How do you simplify an expression with powers?

Take $2x^2 + 3x - x^2 + x$. The $x^2$ terms are $2x^2$ and $-x^2$, which
combine to $x^2$, and the $x$ terms are $3x$ and $x$, which combine to
$4x$. The answer is $x^2 + 4x$, or $x(x+4)$ if you want it factored.

$$
2x^2 + 3x - x^2 + x = (2x^2 - x^2) + (3x + x) = x^2 + 4x
$$

## Why do the rules of algebra work?

Every rule of algebra says that two expressions are equal for all values
of the variables. A step such as $2(x + 3) = 2x + 6$ swaps one name of a
number for another name of the same number. The value cannot change, so
you can always take the step back, and you can use an identity in either
direction.

## Your turn

**What are the terms, the coefficients and the degree of
$2x^3 - x + 5$?** The terms are $2x^3$, $-x$ and $5$. The coefficients
are 2 and $-1$, the constant term is 5, and the degree is 3.

**What is $(3x + 2)(x - 1)$ when you expand and simplify it?** It
expands to $3x^2 - 3x + 2x - 2$, which is $3x^2 - x - 2$.

**What is wrong with writing $-2^2 = 4$?** The exponent belongs only to
the 2, so $-2^2 = -(2^2) = -4$. You need $(-2)^2$ to get 4.

**What is $7x - (3x - 5)$ in its simplest form?** Both signs inside the
parentheses change, so it is $7x - 3x + 5 = 4x + 5$.

**Why is $x^2 + 2x + 1 = (x+1)^2$ an identity?** Because expanding
$(x+1)^2$ gives $x^2 + 2x + 1$, so the two sides are equal for every
value of $x$.

## What to take away

An expression is built from constants, variables, operations and
grouping symbols, and it breaks into terms with coefficients and
degrees. The distributive law lets you combine like terms and remove
parentheses. When you subtract an expression, every one of its signs
changes. An identity is true for every value of the variable, so it lets
you rewrite an expression in a more useful form without changing its
value.
