---
title: "Long Calculations with Algebraic Fractions"
level: 3
subject: maths
unit: "C"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Fractions inside fractions, four operations in one line, and letters everywhere. With a good order, each of these monsters shrinks to something small."
---
Two people can mow a field. One of them alone needs $a$ hours, the other $b$ hours. Together, they need $\frac{1}{\frac 1a + \frac 1b}$ hours. A fraction that has fractions in its basement looks like a bad joke. But one line later, it's $\frac{ab}{a + b}$, and you can do it in your head: with 3 and 6 hours, it takes them 2.

## Fractions in fractions

There are two ways. Either you turn the top and the bottom into **one** fraction each, then divide. Or you multiply the top and the bottom by the LCM of all the little denominators, and they disappear in one blow.

**Example 1.** $\frac{1}{\frac 1a + \frac 1b}$: multiply top and bottom by $ab$: $\frac{ab}{b + a}$. Done.

**Example 2.** $\frac{x - \frac 1x}{1 + \frac 1x}$: multiply both by $x$: $\frac{x^2 - 1}{x + 1} = x - 1$. Check with $x = 2$: $\frac{1.5}{1.5} = 1$.

**Example 3.** $\frac{\frac{1}{x + h} - \frac 1x}{h}$: the top is $\frac{x - (x + h)}{x(x + h)} = \frac{-h}{x(x + h)}$. Divide by $h$: $-\frac{1}{x(x + h)}$. You'll see exactly this one again when you learn about slopes of curves.

## The order of operations stays the same

Parentheses first, then times and divided, then plus and minus. And factor whenever you can.

![Four lines of a calculation one under another. In each line, one part is marked, and it is the only part that changes in the next line.](/figures/fracsteps.svg)

**Example 4.** 

$$
\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^2 - 1}{4}
$$

In the parentheses: $\frac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \frac{2}{x^2 - 1}$. Times $\frac{x^2 - 1}{4}$: $\frac 12$. All the $x$'s are gone. So whatever you put in, except $\pm 1$, you'll get one half.

**Example 5.** 

$$
\left(1 - \frac{2}{x + 3}\right) : \frac{x^2 - 1}{x^2 + 3x}
$$

Parentheses: $\frac{x + 1}{x + 3}$. Turn the second one over: $\frac{x + 1}{x + 3} \cdot \frac{x(x + 3)}{(x + 1)(x - 1)} = \frac{x}{x - 1}$.

**Example 6.** $\frac{x}{x - 2} - \frac{x}{x + 2} - \frac{8}{x^2 - 4} = \frac{x(x + 2) - x(x - 2) - 8}{(x - 2)(x + 2)} = \frac{4x - 8}{(x - 2)(x + 2)} = \frac{4}{x + 2}$. Here, something cancels at the very end. Always look at the top once more after you've collected the terms, and try to factor it.

## With several letters

**Example 7.** $\frac{a^2 - b^2}{a^2 + 2ab + b^2} = \frac{(a + b)(a - b)}{(a + b)^2} = \frac{a - b}{a + b}$.

**Example 8.** $\left(\frac ab - \frac ba\right) : \left(\frac 1b + \frac 1a\right) = \frac{a^2 - b^2}{ab} \cdot \frac{ab}{a + b} = a - b$. With numbers like $a = 3$ and $b = 2$, you can check every step: $\frac 56 : \frac 56 = 1$.

## Where it comes from

**Example 9.** You drive to the lake at $v$ km/h and back at $w$ km/h. What's your average speed? The distance is $d$ each way. So it's $\frac{2d}{\frac dv + \frac dw} = \frac{2vw}{v + w}$. The $d$ cancels, so it doesn't matter how far the lake is. With 60 there and 40 back, it's 48, and not 50, because you spend more time driving slowly.

**Example 10.** A lens with the focal length $f$: $\frac 1f = \frac 1g + \frac 1b$. Solve for $b$: $\frac 1b = \frac 1f - \frac 1g = \frac{g - f}{fg}$, so $b = \frac{fg}{g - f}$. Turn over the **whole** right side at the end, and not each fraction by itself. $\frac 1b = \frac 1f - \frac 1g$ doesn't mean that $b = f - g$.

## When you're lost

1. Check the lines with a number, such as $x = 2$ or $x = 3$ (never a forbidden one). Compare line by line.
2. Look for the usual suspects: a minus in front of a fraction, a canceled part of a sum, a factor that got lost.
3. Write bigger. That isn't a joke. Half of all mistakes with fractions are caused by exponents that look like coefficients.

It's also worth asking what a result **means**. $\frac{ab}{a + b}$ for the two mowers is always smaller than $a$ and smaller than $b$, because help never makes you slower. If $b$ gets very large, somebody who's incredibly slow, then the result's nearly $a$. And if both are equally fast, it's $\frac a2$. A formula that passes three tests like these is most likely right, and you haven't calculated anything.

## Your turn

**What's $\frac{1}{\frac 12 + \frac 13}$?** $\frac{6}{5}$. Multiply the top and the bottom by 6.

**By what do you multiply to clean up $\frac{1 - \frac{1}{x^2}}{1 + \frac 1x}$?** By $x^2$: $\frac{x^2 - 1}{x^2 + x} = \frac{x - 1}{x}$.

**What's first, the sum in the parentheses or the multiplication outside?** The parentheses. Make one fraction out of them, then multiply.

**$\frac 1c = \frac 1a + \frac 1b$. Is $c = a + b$?** No, it's $c = \frac{ab}{a + b}$.

**How do you find out in which line the mistake is?** Put the same number into every line. Where the value changes, there's the mistake.

## What to take away

Clear small denominators by multiplying the top and the bottom by their LCM, work from the inside out, factor, and test each line with a number.
