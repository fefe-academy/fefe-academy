---
title: "The Language of Algebra: Variables and Expressions"
level: 2
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Algebra is a language with rules about what you may write down and what you may do to it. Learn those rules and a page of symbols becomes a set of instructions."
---

What is algebra, and how is it different from arithmetic? Algebra is not arithmetic with letters in it. That is the mistake almost everybody makes at the start. Arithmetic is about specific numbers, and algebra is about **expressions** that hold for a whole family of numbers at once, and the rules of algebra are the rules for changing one expression into another without changing what it means.

This lesson is about that language at the level where it becomes a working vocabulary: what the symbols mean, what you are allowed to do with them, and how to keep track of what a piece of notation is telling you.

## What are the parts of an expression?

An expression is built out of four kinds of thing. There are **constants**, fixed numbers like the 7 in $7x$. There are **variables**, letters standing for numbers that may vary. There are **operations**, the plus, minus, times and divide signs. There are **grouping symbols**, the brackets and the exponents, which say how the operations are to be grouped.

An expression breaks up into **terms**, separated by the addition and subtraction signs. $3x^2 - 4x + 7$ has three terms: $3x^2$, $-4x$ and $7$. The number in front of a variable is the **coefficient**, and a term with no variable in it is a **constant term**.

The **degree** of a term is the highest power of the variable in it, so $3x^2$ has degree 2 and $-4x$ has degree 1 and $7$ has degree 0. The degree of the whole expression is the largest of these, so $3x^2 - 4x + 7$ is a **quadratic**.

### How do you name the parts of an expression?

Take $5x^3 - 2x^2 + x - 9$. The terms are $5x^3$, $-2x^2$, $x$ and $-9$. The coefficients are 5, -2, 1 and -9, and the degrees of the terms are 3, 2, 1 and 0, so the polynomial has degree 3.

The point of naming all this is that the names carry information about how to work. A term of degree 3 behaves quite differently from a term of degree 1 when you solve for it, and a coefficient tells you how fast the whole thing changes.

## What are like terms and the distributive law?

Two terms are **like** if they have the same variable part, so $3x$ and $-7x$ are alike and $3x$ and $3x^2$ are not. Like terms can be added and subtracted, and nothing else can.

The reason is the distributive law, $a(b + c) = ab + ac$, which makes expanding brackets possible.

### How do you expand and collect like terms?

Take $(2x - 3)(x + 4)$. Every term of the first bracket multiplies every term of the second: $2x \times x = 2x^2$, $2x \times 4 = 8x$, $-3 \times x = -3x$, and $-3 \times 4 = -12$. Then the like terms combine: $8x - 3x = 5x$. The whole expression is $2x^2 + 5x - 12$.

$$
(2x-3)(x+4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12
$$

A rule of thumb helps here. To check the sign of each term, ask whether it has one or two minuses in front of it, because two minuses make a plus. The sign rule for multiplication is: the product is positive when the signs are the same and negative when they differ.

## How do you subtract one expression from another?

Subtracting an expression is the operation people get wrong most often, and the rule that fixes it is simple. $A - B$ means $A + (-B)$, so you subtract every term of $B$ and flip the sign of each one.

### How do you subtract a bracket from an expression?

Take $5x - (2x - 7)$. The bracket is being subtracted, so you change the signs inside it: $5x - 2x + 7$, which is $3x + 7$. The commonest error is to write $5x - 2x - 7$, which is a different and wrong expression.

$$
5x - (2x - 7) = 5x - 2x + 7 = 3x + 7
$$

## What does it mean to evaluate and substitute?

To **evaluate** an expression is to replace the variables with numbers and calculate. The result is the **value** of the expression at those values.

### How do you evaluate a polynomial?

Evaluate $3x^2 - 2x + 5$ at $x = -2$. You replace every $x$ with $-2$, and you must put the value in brackets, because $-2^2$ means the negative of 2 squared, which is -4, while $(-2)^2$ is 4. The value is $3 \times 4 + 4 + 5 = 21$.

$$
3(-2)^2 - 2(-2) + 5 = 12 + 4 + 5 = 21
$$

## What is an identity?

An **identity** is an equation that is true for every value of the variable. $2(x + 3) = 2x + 6$ is an identity, and so is $(x + 1)(x - 1) = x^2 - 1$. Identities matter because they let you rewrite an expression in a more useful form without changing its value, which is the whole engine of algebra.

### How do you use an identity?

You want to simplify $x^2 - 9$. $(x-3)(x+3) = x^2 - 9$ is an identity, so $x^2 - 9$ factors as $(x-3)(x+3)$. That rewrite is valuable because a factored expression and an expanded one can look quite different while being the same thing, and only one of them may be easy to use.

## How do you form expressions from words?

The most practical skill in this lesson is turning a sentence into an expression, and the process has steps that work every time. The first is to **name the unknowns**, one letter per quantity, with its unit. The second is to find the **relationships**, and the third is to **translate** each one into symbols.

### How do you turn a verbal expression into algebra?

The sentence is "the temperature in a room falls at 3 degrees an hour, and after 2 hours the air conditioner switches on and holds the temperature at 18 degrees." Let $t$ be the number of hours after the air conditioner switches on, and let $T$ be the temperature in degrees Celsius.

The first two hours are a fall of 3 degrees an hour from some starting point, and after the switch-on the temperature is held at 18. The temperature is 18 for $t \ge 0$, and before the switch-on it was 18 plus 3 degrees for each of the hours elapsed. The rule in symbols is $T = 18$ for $t \ge 0$, and $T = 18 + 3t$ for $t < 0$.

## What is the order of operations and its traps?

The order of operations is not arbitrary, and it exists because some operations depend on others. The rule is: brackets first, then powers, then multiplication and division from left to right, then addition and subtraction from left to right.

The traps are worth naming. $3x^2$ means 3 times $x$ squared, not $(3x)^2$, which is nine times bigger. $-2^2$ is $-4$ while $(-2)^2$ is 4.

### How do you read carefully in a calculation?

Simplify $2x^2 + 3x - x^2 + x$. The $x^2$ terms are $2x^2$ and $-x^2$, which combine to $x^2$, and the $x$ terms are $3x$ and $x$, which combine to $4x$. The answer is $x^2 + 4x$, which is $x(x+4)$ if you want it factored.

$$
2x^2 + 3x - x^2 + x = (2x^2 - x^2) + (3x + x) = x^2 + 4x
$$

## Why are the rules of algebra allowed?

Every algebraic rule is a statement that two expressions are equal for all values of the variables. An algebraic step is not a guess about a particular number. It is a move between two names for the same thing, which is why it can be reversed and why an identity can be used in either direction.

## Your turn

**What are the terms, coefficients and degrees of $2x^3 - x + 5$?** The terms are $2x^3$, $-x$ and $5$; the coefficients are 2, -1 and 5; the term degrees are 3, 1 and 0.

**Simplify $(3x + 2)(x - 1)$.** It expands to $3x^2 - 3x + 2x - 2$, which is $3x^2 - x - 2$.

**What is wrong with writing $-2^2 = 4$?** The exponent applies to the 2 first, so $-2^2 = -(2^2) = -4$. You need $(-2)^2$ for 4.

**Simplify $7x - (3x - 5)$.** Subtracting the bracket flips both signs, giving $7x - 3x + 5 = 4x + 5$.

**Is $x^2 + 2x + 1$ an identity when set equal to $(x+1)^2$?** Yes, because both sides expand to the same thing for every value of $x$.

## What to take away

An expression is built from constants, variables, operations and grouping symbols, and it breaks into terms with coefficients and degrees. The distributive law is the engine of everything, and it is what makes expanding brackets and collecting like terms legitimate. An identity lets you rewrite an expression into a more useful form without changing what it means.
