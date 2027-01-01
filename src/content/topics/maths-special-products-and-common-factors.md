---
title: "Special Products and Common Factors"
level: 2
subject: maths
unit: "E"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three products come up so often that you should know them on sight. Read them backward and they become the fastest way to factor."
---
What is $103 \times 97$? You can answer in your head: $100^2 - 3^2 = 9{,}991$. The trick behind it is one of three products that algebra uses all the time. Learn to recognize them in both directions, and a lot of long work shrinks to one line.

## What are the three special products?

$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

$$
(a + b)(a - b) = a^2 - b^2
$$

Multiply them out once and you'll see where they come from. In the first one, $ab$ appears twice because the product has an $a \times b$ and a $b \times a$. In the last one, the two middle terms have opposite signs and cancel.

A drawing makes the first one hard to forget. A square with a side of $a + b$ can be cut into a square of area $a^2$, another of area $b^2$ and **two** rectangles of area $ab$. If you write $(a + b)^2 = a^2 + b^2$, you have thrown the two rectangles away.

### How do you use them with longer terms?

The letters $a$ and $b$ can be anything. In $(3x + 5)^2$, $a$ is $3x$ and $b$ is 5:

$$
(3x + 5)^2 = (3x)^2 + 2(3x)(5) + 5^2 = 9x^2 + 30x + 25
$$

In $(2x^2 - y)^2$ you get $4x^4 - 4x^2y + y^2$. And $(4x + 1)(4x - 1) = 16x^2 - 1$ without any middle term. Square the coefficient too: $(3x)^2$ is $9x^2$ and not $3x^2$.

## What does it mean to factor?

Factoring is multiplying backward. You start with a sum and look for the product that gave it. It is useful because a product tells you much more. If a product is zero, one of its factors must be zero, and that is how many equations are solved.

### What do you try first?

Always look for a **common factor**, something that appears in every term:

$$
12x^3 - 18x^2 + 6x = 6x(2x^2 - 3x + 1)
$$

Take the largest number and the highest power that all the terms share. When a term is the common factor itself, a 1 stays in its place. Forgetting that 1 is a classic mistake, and multiplying back reveals it at once.

### What do you try next?

**Two terms** with a minus sign may be a difference of squares:

$$
25x^2 - 49 = (5x)^2 - 7^2 = (5x + 7)(5x - 7)
$$

A **sum** of squares, such as $x^2 + 9$, can't be factored with the numbers you know.

**Three terms** may be a perfect square. Check that the first and the last are squares, and that the middle one is twice the product of their roots. In $x^2 - 14x + 49$ the roots are $x$ and 7, and twice their product is $14x$. So it is $(x - 7)^2$.

If it isn't a perfect square, look for two numbers. In $x^2 + 7x + 12$ you need two numbers that multiply to 12 and add up to 7. They are 3 and 4, so

$$
x^2 + 7x + 12 = (x + 3)(x + 4)
$$

Why does it work? $(x + p)(x + q) = x^2 + (p + q)x + pq$. The sum goes to the middle and the product to the end.

**Four terms** can sometimes be grouped in pairs:

$$
x^3 + 2x^2 + 5x + 10 = x^2(x + 2) + 5(x + 2) = (x + 2)(x^2 + 5)
$$

## How far do you go?

Until nothing can be factored any more. Take $3x^4 - 48$. There is a common factor of 3. What remains is a difference of squares, and one of its factors is another:

$$
3x^4 - 48 = 3(x^4 - 16) = 3(x^2 + 4)(x^2 - 4) = 3(x^2 + 4)(x + 2)(x - 2)
$$

## How do they help with mental arithmetic?

- $52^2 = (50 + 2)^2 = 2{,}500 + 200 + 4 = 2{,}704$
- $29^2 = (30 - 1)^2 = 900 - 60 + 1 = 841$
- $1{,}001^2 - 999^2 = (1{,}001 + 999)(1{,}001 - 999) = 2{,}000 \times 2 = 4{,}000$

The last one would be painful with ordinary multiplication.

## Your turn

**Why is $(a + b)^2$ different from $a^2 + b^2$?** Multiplying the two parentheses also gives $ab$ twice. With 3 and 4 the square of the sum is 49, while the sum of the squares is 25. The missing 24 is $2 \times 3 \times 4$.

**How do you expand $(2x - 3)^2$?** Square the first term, subtract twice the product and add the square of the second: $4x^2 - 12x + 9$.

**How do you recognize a difference of squares?** It has two terms, both are perfect squares, and there is a minus sign between them. An example is $36 - x^2 = (6 + x)(6 - x)$.

**How do you factor $x^2 - 2x - 15$?** Look for two numbers with a product of $-15$ and a sum of $-2$. They are $-5$ and 3, so the result is $(x - 5)(x + 3)$.

**What should you always do first when you factor an expression?** Take out the common factor of all the terms. What remains is smaller, and it often turns out to be one of the special products.

## What to take away

The square of a sum has three terms, and the middle one is twice the product. A sum times a difference gives a difference of squares. To factor, take out the common factor first, count the terms that remain, and look for a special product, two numbers with the right sum and product, or groups. Multiply back to check, and continue until nothing else can be factored.
