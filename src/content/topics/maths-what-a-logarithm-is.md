---
title: "What a Logarithm Is"
level: 3
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A logarithm answers one simple question: to what power? Learn to read it, to solve with it, and to see why it is the exponential turned around."
---
You put a crumb of sourdough into a big bowl, and it doubles every three hours. When will it be a thousand times bigger? You know how to work out $2^5$ or $2^8$. But now the number at the top's the one you don't know: $2^x = 1000$. None of your four operations will get it down from there. So mathematicians gave the answer a name.

## One question

$$
\log_a b = x \quad \text{means} \quad a^x = b
$$

Read $\log_2 8$ as a question: "**2 to what power is 8?**" The answer's 3. That's all there is to it. A logarithm's an exponent.

![The equation 2 to the power of 3 equals 8 on the left and log base 2 of 8 equals 3 on the right. Arrows show that the base stays the base, and the exponent and the result change places.](/figures/logswap.svg)

The little number $a$ is the **base**. It stays at the bottom in both ways of writing.

**Example 1.** Ask the question each time:

| Logarithm | Question | Answer |
| --- | --- | --- |
| $\log_2 32$ | 2 to what power is 32? | 5 |
| $\log_3 81$ | 3 to what power is 81? | 4 |
| $\log_5 5$ | 5 to what power is 5? | 1 |
| $\log_7 1$ | 7 to what power is 1? | 0 |
| $\log_{10} 1000$ | 10 to what power is 1,000? | 3 |

**Example 2.** The answer may be negative: $\log_2 \frac 18 = -3$, since $2^{-3} = \frac 18$. And $\log_{10} 0.01 = -2$.

**Example 3.** It may be a fraction as well: $\log_9 3 = \frac 12$, because $\sqrt 9 = 3$. And $\log_8 4$? Write both as powers of 2: $(2^3)^x = 2^2$, so $x = \frac 23$.

## What isn't allowed

$\log_2(-4)$ asks for a power of 2 that's negative. There isn't one. You can take any exponent you like, and $2^x$ always stays above zero. So $\log_a b$ only exists for **$b > 0$**. Zero doesn't work, either.

And the base has to be positive, but not 1. With the base 1, you'd always get 1.

But careful: the **result** of a logarithm can be negative or zero, as you've just seen. It's only the number inside that can't.

**Example 4.** For which $x$ does $\log_3(2x - 10)$ exist? It needs $2x - 10 > 0$, so $x > 5$.

## Two bases with their own names

- $\log b$ without a base means base 10. It tells you how many digits a number has.
- $\ln b$ means base $e = 2.71828\dots$, a number that nature likes very much. You'll see a lot of it.

**Example 5.** $\log 100 = 2$ and $\log 1000 = 3$. So $\log 500$ is somewhere in between, 2.699. Every number with three digits has a logarithm that starts with 2. And $2^{100}$? Its logarithm's $30.1$, so it's got 31 digits. You don't even have to work it out.

## Two machines that undo each other

![The curve of y equals 2 to the power of x and the curve of y equals log base 2 of x. They are mirror images in the dashed line y equals x.](/figures/expandlog.svg)

Put a number into "2 to the power of", then into "$\log_2$", and it's back:

$$
\log_a\left(a^x\right) = x \qquad a^{\log_a x} = x
$$

**Example 6.** $\log_5 5^{17} = 17$, and $3^{\log_3 20} = 20$. In the second one, you don't need to know what $\log_3 20$ is. It's the power that turns 3 into 20, and you're using it to do just that.

That's also why one curve's the mirror image of the other. The exponential starts flat, then shoots up. The logarithm shoots up first, then gets lazier and lazier. To climb from 3 to 4, $\log_2 x$ needs $x$ to go from 8 to 16. To climb from 9 to 10, it takes another 512 numbers.

## Solving with the definition

If you don't know what to do with a logarithm, go back to the exponent.

**Example 7.** $\log_2 x = 6$: $x = 2^6 = 64$.

**Example 8.** $\log_x 49 = 2$: $x^2 = 49$, $x = 7$. The other one, $-7$, can't be a base.

**Example 9.** $\log_3(x + 4) = 2$: $x + 4 = 9$, $x = 5$. Check: $\log_3 9 = 2$. Good.

**Example 10.** And the sourdough? $2^x = 1000$, so $x = \log_2 1000 = 9.97$ doublings. At three hours each, that's 29.9 hours. So you'd have more than enough to fill the kitchen by tomorrow night. (Long before that, of course, it'd run out of flour.)

**Example 11.** A logarithm also turns big jumps into small steps, and that's why people use it for things with a huge range. From a mouse (20 g) to a whale (100,000,000 g), the masses differ by a factor of five million. Their logarithms are 1.3 and 8. Now both of them fit on one sheet of paper. Each step of 1 means "ten times as much".

If you ever get confused, go back to the sentence "$a$ to what power is $b$?" and say it out loud. It works for every single logarithm, even for the ugly ones, and it's impossible to mix up the base with the number if you hear yourself talking.

## Your turn

**What's $\log_4 64$?** 3, because $4^3 = 64$.

**What's $\log_2 \frac 12$?** $-1$, because $2^{-1} = \frac 12$.

**Why doesn't $\log_3(-9)$ exist?** Because no power of 3 is ever negative.

**Write $5^3 = 125$ as a logarithm.** $\log_5 125 = 3$. The base stays down, and the exponent's the result.

**Between which whole numbers does $\log 7000$ lie?** Between 3 and 4, because 7,000 is between 1,000 and 10,000.

## What to take away

log_a b is the exponent that turns a into b. It only exists for positive b, and it undoes the exponential.
