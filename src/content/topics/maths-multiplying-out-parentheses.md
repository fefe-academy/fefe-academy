---
title: "Multiplying Out Parentheses"
level: 1
subject: maths
unit: "I"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Everybody inside the parentheses gets their share. Learn what to do with a number or a minus sign that's waiting outside, and why one picture of a rectangle explains it all."
---
Three friends each buy a sandwich and a drink. A sandwich costs \$6, and a drink costs \$2. What does it come to? You can work out one meal and then take it three times: $3 \cdot (6 + 2) = 24$. Or you can take three sandwiches and three drinks: $3 \cdot 6 + 3 \cdot 2 = 24$. Nobody would pay for three sandwiches and only one drink. But that's exactly what people do in algebra, when they write $3(x + 2) = 3x + 2$.

## What's the rule?

A number in front of the parentheses multiplies **everything** inside:

$$
a(b + c) = ab + ac
$$

It's called the **distributive property**, because the $a$ is handed out to everybody.

![A rectangle with the height 3 and the width x plus 2, cut into two parts. The left part has the area 3x and the right part has the area 6.](/figures/distribute.svg)

The picture tells you why. The whole rectangle is 3 high and $x + 2$ wide, so its area is $3(x + 2)$. Cut it, and there are two pieces: $3x$ and $3 \cdot 2 = 6$. It's the same rectangle. So $3(x + 2) = 3x + 6$.

You can also see it as repeated addition. $3(x + 2)$ means $(x + 2) + (x + 2) + (x + 2)$. Count what's there: three $x$ and three twos. So it's $3x + 6$, and it couldn't possibly be $3x + 2$. If you ever forget the rule, write it out like that once.

**Example 1.** $5(x + 4) = 5x + 20$

**Example 2.** $4(3x - 2) = 12x - 8$

**Example 3.** $x(x + 7) = x^2 + 7x$

**Example 4.** $2a(3a - 5b + 1) = 6a^2 - 10ab + 2a$. Three terms inside, so three terms come out. Count them. That way, you'll notice if somebody didn't get their share.

Does the number have to stand in front? No. $(x + 4) \cdot 5$ is the same as $5(x + 4)$, because you may swap factors. It works with division, too: $\frac{6x + 9}{3} = 2x + 3$, since *both* parts are divided by 3. If you only divide the first one, it's the same mistake as with the drinks. One of the guests goes home with nothing.

## What if the number outside is negative?

Then it changes **every sign** inside.

**Example 5.** $-2(x - 5) = -2x + 10$. Minus two times minus five is **plus** ten.

**Example 6.** $-3(2x + 4) = -6x - 12$

And if there's only a minus? It's a hidden $-1$:

$$
-(x - 3) = -x + 3
$$

**A minus in front of parentheses flips every sign inside.** A plus doesn't change anything, so you can simply leave the parentheses out: $+(x - 3) = x - 3$.

**Example 7.** $10 - (4 - x) = 10 - 4 + x = 6 + x$. In words: you owe somebody 4 dollars less than you thought, so you've got more left.

Here's the same thing with money. You have \$50 and you buy a book for \$18 and a pen for \$2. You can subtract them one after the other, $50 - 18 - 2$, or together, $50 - (18 + 2)$. Both give \$30. But if you get \$3 back on the book, it's $50 - (18 - 3)$, which is $50 - 18 + 3$. What's been given back to you comes back with a plus.

**Example 8.** $(5x + 2) - (3x - 6) = 5x + 2 - 3x + 6 = 2x + 8$. This is where most points are lost. It's very tempting to write $-6$ at the end.

## How do you simplify something longer?

First multiply out, then collect like terms.

**Example 9.**

$$
3(2x - 1) - 2(x - 4) = 6x - 3 - 2x + 8 = 4x + 5
$$

**Example 10.**

$$
x(x + 3) - 2(x^2 - x) + 5 = x^2 + 3x - 2x^2 + 2x + 5 = -x^2 + 5x + 5
$$

**Example 11.** Parentheses in parentheses: start with the **inner** ones.

$$
2[x - 3(x - 1)] = 2[x - 3x + 3] = 2[-2x + 3] = -4x + 6
$$

Check with $x = 2$ whenever you're not sure. It takes you ten seconds, and it's the best insurance there is.

In a long expression, work through it from left to right, and write down one pair of parentheses after the other. Each sign that stands in front of a pair goes together with the number behind it: in $3(2x - 1) - 2(x - 4)$, the second factor is $-2$ and not 2. Say it to yourself as "minus two times $x$, minus two times minus four", and the signs take care of themselves.

**Example 12.** Three friends each have $x$ dollars. Each of them buys a ticket for \$8, and then one of them finds \$5 in the street. Together they have $3(x - 8) + 5 = 3x - 24 + 5 = 3x - 19$ dollars. If everybody started with \$20, it's \$41.

## Why is it useful for mental math?

You've been doing it all along. $7 \times 98 = 7 \times (100 - 2) = 700 - 14 = 686$. And $12 \times 15 = 12 \times 10 + 12 \times 5 = 180$. Algebra has only written down what your head already does.

**Example 13.** Think of a number, add 4, double it, subtract 6, and take away your number twice. What's left? $2(n + 4) - 6 - 2n = 2n + 8 - 6 - 2n = 2$. It's always 2. Try it on somebody who doesn't know about parentheses.

## Your turn

**What's $4(x + 3)$ without parentheses?** $4x + 12$.

**What does a minus sign in front of parentheses do?** It changes the sign of every term inside.

**What's $-(a - b)$?** $-a + b$, or $b - a$.

**What's $x(x - 2)$?** $x^2 - 2x$.

**What do you do first if there are parentheses inside parentheses?** Start with the inner ones and work outward.

## What to take away

A factor in front of parentheses multiplies every single term inside. A minus in front flips every sign, and a plus changes nothing. For long expressions, multiply out first and then collect like terms. A rectangle that's cut in two shows why it's true.
