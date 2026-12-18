---
title: "The Language of Algebra: Variables and Expressions"
level: 2
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Algebra is a language with rules about what you may write down and what you may do to it. Learn those rules and a page of symbols becomes a set of instructions."
---

Algebra is not arithmetic with letters in it. And that is the mistake almost everybody makes at the start. And arithmetic is about specific numbers, and algebra is about **expressions** that hold for a whole family of numbers at once, and the rules of algebra are the rules for changing one expression into another without changing what it means.

And this lesson is about that language at the level where it becomes a working vocabulary: what the symbols mean, what you are allowed to do with them, and how to keep track of what a piece of notation is telling you.

## The parts of an expression

And an expression is built out of four kinds of thing. And there are **constants**, fixed numbers like the 7 in $7x$. And there are **variables**, letters standing for numbers that may vary. And there are **operations**, the plus, minus, times and divide signs. And there are **grouping symbols**, the brackets and the exponents, which say how the operations are to be grouped.

And an expression breaks up into **terms**, separated by the addition and subtraction signs. And so $3x^2 - 4x + 7$ has three terms: $3x^2$, $-4x$ and $7$. And the number in front of a variable is the **coefficient**, and a term with no variable in it is a **constant term**.

And the **degree** of a term is the highest power of the variable in it, so $3x^2$ has degree 2 and $-4x$ has degree 1 and $7$ has degree 0. And the degree of the whole expression is the largest of these, so $3x^2 - 4x + 7$ is a **quadratic**.

### Worked calculation: naming the parts

And take $5x^3 - 2x^2 + x - 9$. And the terms are $5x^3$, $-2x^2$, $x$ and $-9$. And the coefficients are 5, -2, 1 and -9, and the degrees of the terms are 3, 2, 1 and 0, so the polynomial has degree 3.

And the point of naming all this is that the names carry information about how to work. And a term of degree 3 behaves quite differently from a term of degree 1 when you solve for it, and a coefficient tells you how fast the whole thing changes.

## Like terms and the distributive law

And two terms are **like** if they have the same variable part, so $3x$ and $-7x$ are alike and $3x$ and $3x^2$ are not. And like terms can be added and subtracted, and nothing else can.

And the reason is the distributive law, $a(b + c) = ab + ac$, which makes expanding brackets possible.

### Worked calculation: expanding and collecting

And take $(2x - 3)(x + 4)$. And every term of the first bracket multiplies every term of the second: $2x \times x = 2x^2$, $2x \times 4 = 8x$, $-3 \times x = -3x$, and $-3 \times 4 = -12$. And then the like terms combine: $8x - 3x = 5x$. And so the whole expression is $2x^2 + 5x - 12$.

$$
(2x-3)(x+4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12
$$

And a rule of thumb helps here. And to check the sign of each term, ask whether it has one or two minuses in front of it, because two minuses make a plus. And the sign rule for multiplication is: the product is positive when the signs are the same and negative when they differ.

## Subtracting expressions

And subtracting an expression is the operation people get wrong most often, and the rule that fixes it is simple. And $A - B$ means $A + (-B)$, so you subtract every term of $B$ and flip the sign of each one.

### Worked calculation: subtracting a bracket

And take $5x - (2x - 7)$. And the bracket is being subtracted, so you change the signs inside it: $5x - 2x + 7$, which is $3x + 7$. And the commonest error is to write $5x - 2x - 7$, which is a different and wrong expression.

$$
5x - (2x - 7) = 5x - 2x + 7 = 3x + 7
$$

## Evaluating and substituting

And to **evaluate** an expression is to replace the variables with numbers and calculate. And the result is the **value** of the expression at those values.

### Worked calculation: evaluating a polynomial

And evaluate $3x^2 - 2x + 5$ at $x = -2$. And you replace every $x$ with $-2$, and you must put the value in brackets, because $-2^2$ means the negative of 2 squared, which is -4, while $(-2)^2$ is 4. And so the value is $3 \times 4 + 4 + 5 = 21$.

$$
3(-2)^2 - 2(-2) + 5 = 12 + 4 + 5 = 21
$$

## Identities

And an **identity** is an equation that is true for every value of the variable. And $2(x + 3) = 2x + 6$ is an identity, and so is $(x + 1)(x - 1) = x^2 - 1$. And identities matter because they let you rewrite an expression in a more useful form without changing its value, which is the whole engine of algebra.

### Worked calculation: an identity in use

And you want to simplify $x^2 - 9$. And $(x-3)(x+3) = x^2 - 9$ is an identity, so $x^2 - 9$ factors as $(x-3)(x+3)$. And that rewrite is valuable because a factored expression and an expanded one can look quite different while being the same thing, and only one of them may be easy to use.

## Forming expressions from words

And the most practical skill in this lesson is turning a sentence into an expression, and the process has steps that work every time. And the first is to **name the unknowns**, one letter per quantity, with its unit. And the second is to find the **relationships**, and the third is to **translate** each one into symbols.

### Worked calculation: a verbal expression

And the sentence is "the temperature in a room falls at 3 degrees an hour, and after 2 hours the air conditioner switches on and holds the temperature at 18 degrees." And let $t$ be the number of hours after the air conditioner switches on, and let $T$ be the temperature in degrees Celsius.

And the first two hours are a fall of 3 degrees an hour from some starting point, and after the switch-on the temperature is held at 18. And so the temperature is 18 for $t \ge 0$, and before the switch-on it was 18 plus 3 degrees for each of the hours elapsed. And the rule in symbols is $T = 18$ for $t \ge 0$, and $T = 18 + 3t$ for $t < 0$.

## Order of operations, and the traps in it

And the order of operations is not arbitrary, and it exists because some operations depend on others. And the rule is: brackets first, then powers, then multiplication and division from left to right, then addition and subtraction from left to right.

And the traps are worth naming. And $3x^2$ means 3 times $x$ squared, not $(3x)^2$, which is nine times bigger. And $-2^2$ is $-4$ while $(-2)^2$ is 4.

### Worked calculation: reading carefully

And simplify $2x^2 + 3x - x^2 + x$. And the $x^2$ terms are $2x^2$ and $-x^2$, which combine to $x^2$, and the $x$ terms are $3x$ and $x$, which combine to $4x$. And so the answer is $x^2 + 4x$, which is $x(x+4)$ if you want it factored.

$$
2x^2 + 3x - x^2 + x = (2x^2 - x^2) + (3x + x) = x^2 + 4x
$$

## Why the rules are allowed

And every algebraic rule is a statement that two expressions are equal for all values of the variables. And so an algebraic step is not a guess about a particular number. And it is a move between two names for the same thing, which is why it can be reversed and why an identity can be used in either direction.

## Your turn

**What are the terms, coefficients and degrees of $2x^3 - x + 5$?** The terms are $2x^3$, $-x$ and $5$; the coefficients are 2, -1 and 5; the term degrees are 3, 1 and 0.

**Simplify $(3x + 2)(x - 1)$.** It expands to $3x^2 - 3x + 2x - 2$, which is $3x^2 - x - 2$.

**What is wrong with writing $-2^2 = 4$?** The exponent applies to the 2 first, so $-2^2 = -(2^2) = -4$. You need $(-2)^2$ for 4.

**Simplify $7x - (3x - 5)$.** Subtracting the bracket flips both signs, giving $7x - 3x + 5 = 4x + 5$.

**Is $x^2 + 2x + 1$ an identity when set equal to $(x+1)^2$?** Yes, because both sides expand to the same thing for every value of $x$.

## What to take away

An expression is built from constants, variables, operations and grouping symbols, and it breaks into terms with coefficients and degrees. The distributive law is the engine of everything, and it is what makes expanding brackets and collecting like terms legitimate. And an identity lets you rewrite an expression into a more useful form without changing what it means.
