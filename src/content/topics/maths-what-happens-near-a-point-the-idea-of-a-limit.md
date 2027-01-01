---
title: "What Happens Near a Point: The Idea of a Limit"
level: 3
subject: maths
unit: "I"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A formula breaks down at one point. But just next to it, everything works, and the values head for a clear number. That number is called a limit."
---
Put $x = 2$ into $\frac{x^2 - 4}{x - 2}$, and you get $\frac 00$. Your calculator says "Error". Now try 1.99. It says 3.99. Try 2.001: 4.001. So right at 2, there's nothing, and everybody around it says: "We're almost at 4." It's like an empty chair at a round table. You can tell who's missing from the faces of the neighbors.

## Coming closer

Make a table, once from the left and once from the right.

| $x$ | 1.9 | 1.99 | 1.999 | 2 | 2.001 | 2.01 | 2.1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | 3.9 | 3.99 | 3.999 | ? | 4.001 | 4.01 | 4.1 |

The values come as close to 4 as you like, if you only go close enough to 2. We write

$$
\lim_{x \to 2}\frac{x^2 - 4}{x - 2} = 4
$$

Read: "The limit, as $x$ approaches 2, is 4." It doesn't say anything about what happens **at** 2. It's only about the neighborhood.

![The line x plus 2 with a hole at x equals 2. Arrows along the line approach the hole from both sides, and the height they are heading for is 4.](/figures/limithole.svg)

**Example 1.** If nothing's broken, the limit's simply the value. $\lim_{x \to 3}(x^2 + 1) = 10$. So always **put the number in first**. Most of the time, you're already finished.

## Repairing 0/0

$\frac 00$ isn't an answer. It means: keep looking. Something on top and something below become zero at the same time, and the question's which of them wins. Usually they share a factor.

**Example 2.** $\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2$ for $x \ne 2$. So the limit's 4. Now we know it, without any table.

**Example 3.** $\lim_{x \to 3}\frac{x^2 - 5x + 6}{x^2 - 9} = \lim_{x \to 3}\frac{(x - 3)(x - 2)}{(x - 3)(x + 3)} = \frac 16$.

**Example 4.** With roots, use the conjugate. $\lim_{x \to 0}\frac{\sqrt{x + 9} - 3}{x}$: multiply the top and the bottom by $\sqrt{x + 9} + 3$: $\frac{x}{x(\sqrt{x + 9} + 3)} = \frac{1}{\sqrt{x + 9} + 3} \to \frac 16$.

## From the left and from the right

Sometimes the two sides don't agree.

**Example 5.** Parking costs 2 for up to an hour, and 5 for more. As you get closer to one hour from the left, it's 2. From the right, it's 5. We write $\lim_{x \to 1^-} = 2$ and $\lim_{x \to 1^+} = 5$. They're different, so **the** limit doesn't exist. The graph has a **jump**.

**Example 6.** $f(x) = \frac{|x|}{x}$: for positive $x$, it's 1, and for negative $x$, it's $-1$. No limit at 0.

**Example 7.** $f(x) = \frac{1}{(x - 1)^2}$ near 1: for 1.1, it's 100, and for 1.01, 10,000. It grows above every bound. We write $\lim = +\infty$. That isn't a number, only a way of saying **how** the limit fails to exist. The graph has a vertical asymptote there. And for $\frac{1}{x - 1}$, it's $+\infty$ from the right and $-\infty$ from the left.

![Three small graphs with a problem at one point. The first has a hole, the second a jump, and the third shoots up to infinity at an asymptote.](/figures/threebreaks.svg)

| You put the number in and get | Then |
| --- | --- |
| a number | that's the limit |
| $\frac 00$ | cancel, or use the conjugate |
| $\frac 50$ | $\pm\infty$: check both sides |

## Continuous: without lifting your pen

A function's **continuous** at $a$ if the limit exists and if it's the same as $f(a)$. So you can draw it there without lifting your pen. Polynomials, roots, sines and exponentials are continuous wherever they exist.

**Example 8.** For which $k$ is this function continuous at 1? $f(x) = x^2 + 2$ for $x \le 1$ and $f(x) = kx - 1$ for $x > 1$. From the left: 3. From the right: $k - 1$. They meet for $k = 4$.

**Example 9.** What can you do with the hole in Example 2? If you say "and at $x = 2$, let the value be 4", it's repaired. A jump can't be repaired with one point. Neither can an asymptote.

## Why people needed this

**Example 10.** How fast is a falling stone after exactly one second? Distance divided by time at one single moment would be $\frac 00$. With $s = 4.9t^2$, take a short time $h$ after that: $\frac{4.9(1 + h)^2 - 4.9}{h} = 9.8 + 4.9h$. Now let $h$ go to zero: 9.8 m/s. So a limit gives a meaning to something that seemed impossible, the speed at **one** moment. The whole of modern physics stands on this little trick.

## Your turn

**What's $\lim_{x \to 4}(3x - 5)$?** 7. Nothing's broken, so just put it in.

**What does $\frac 00$ tell you?** Nothing yet. You have to simplify and look again.

**What's $\lim_{x \to 5}\frac{x^2 - 25}{x - 5}$?** 10, because the fraction is $x + 5$ next to 5.

**When does a limit not exist?** If the left and the right side head for different values, or if it grows without bound.

**What does continuous mean?** The limit at that point is the same as the value, so the graph has no break there.

## What to take away

A limit says where the values are heading, not what happens at the point itself. Put the number in, and if you get 0/0, cancel first. If the two sides disagree, there's no limit.
