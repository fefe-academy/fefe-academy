---
title: "Kinds of Decimals and Where They Come From"
level: 2
subject: maths
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some fractions stop, others repeat forever. The denominator tells you which, before you divide anything."
---
$\frac{1}{8}$ is exactly 0.125, and that's the end of it. $\frac{1}{7}$ is 0.142857142857…, and it never stops. They look so similar on paper. So what has the 8 got that the 7 hasn't? You can find out without doing a single division, and once you know the secret, you'll look at every denominator with different eyes.

## Three kinds of decimals

| Kind | Example | What happens |
| --- | --- | --- |
| Terminating | $\frac{3}{8} = 0.375$ | it stops |
| Purely repeating | $\frac{5}{11} = 0.\overline{45}$ | the repeating part starts right after the point |
| Mixed repeating | $\frac{5}{6} = 0.8\overline{3}$ | something else comes first |
| Neither | $0.101001000\dots$, $\sqrt{2}$, $\pi$ | never ends, never repeats |

The bar goes over the block that repeats, which is called the **repetend**. In $0.8\overline{3}$ only the 3 goes on forever. The 8 comes once.

The first three kinds are fractions. The last kind isn't, and you'll hear more about those numbers soon.

## Why must a fraction stop or repeat?

Do the division $1 \div 7$ by hand, and watch the **remainders**.

![Long division of 1 by 7. The remainders 1, 3, 2, 6, 4, 5 are circled one after the other and lead back to 1. Next to it, the six remainders sit on a ring with the digits 1, 4, 2, 8, 5, 7 between them.](/figures/longdivring.svg)

10 divided by 7 is 1, remainder 3. Bring down a zero: 30 divided by 7 is 4, remainder 2. Then 20 gives 2, remainder 6. Then 60, 40, 50, and at last the remainder is 1 again. But you started with 1! So from here on, everything has to happen once more in exactly the same order.

When you divide by 7, the remainder can only be 0, 1, 2, 3, 4, 5 or 6. If it's ever 0, you've finished. If it isn't, then after six steps at the latest one of them has to come back. So:

> Every fraction stops or repeats, and for the denominator $n$ the repeating block has at most $n - 1$ digits.

For 7, it's the full six. Mathematicians call such primes *long*. Others are lazy: 11 needs only two digits, and 37 needs only three.

## The denominator gives it away

A decimal that stops is a fraction over 10, 100, 1000 and so on. And those numbers are built only from **2s and 5s**: $10 = 2 \cdot 5$, $100 = 2^2 \cdot 5^2$. So:

> Put the fraction into **lowest terms**, and break the denominator into primes.
>
> - Only 2s and 5s: it stops.
> - No 2 and no 5: it repeats right away.
> - Both kinds: first a few other digits, then the repeating part.

**Example 1.** $\frac{7}{40}$: $40 = 2^3 \cdot 5$, so it stops. After how many digits? The larger exponent tells you, and here it's 3. Make the numbers of 2s and 5s equal:

$$
\frac{7}{40} = \frac{7 \cdot 25}{40 \cdot 25} = \frac{175}{1000} = 0.175
$$

**Example 2.** $\frac{4}{21}$: $21 = 3 \cdot 7$. It repeats right away: $0.\overline{190476}$.

**Example 3.** $\frac{7}{12}$: $12 = 2^2 \cdot 3$. That's mixed. The exponent 2 promises two digits first, and then the 3 makes it repeat: $0.58\overline{3}$.

**Example 4.** $\frac{9}{12}$ has the same denominator, but it isn't in lowest terms. It's $\frac{3}{4}$, and that stops at 0.75. So always simplify first!

## Turning a decimal that stops into a fraction

Read it aloud, and you've nearly done it. 0.375 is "three hundred seventy-five thousandths":

$$
0.375 = \frac{375}{1000} = \frac{3}{8}
$$

One zero for each decimal place.

**Example 5.** $2.64 = \frac{264}{100} = \frac{66}{25}$. And 25 has only 5s in it, as it should.

Repeating decimals can be turned back as well, but that takes a pretty little trick, and it deserves a page of its own.

## Why does anybody care?

Because a calculator has to cut somewhere. It shows $\frac{2}{3}$ as 0.6666666667, and that isn't $\frac{2}{3}$. Multiply your screen by 3 and you'll get 2.0000000001. In one calculation, nobody minds. In a long one, those crumbs add up, so stay with fractions as long as you can, and round **once**, at the end.

**Example 6.** Three friends share a bill of \$100. Each of them pays \$33.33, and a cent is missing. That cent is the remainder that never went away.

**Example 7.** What's the 100th decimal place of $\frac{1}{7}$? The block has 6 digits. $100 = 16 \cdot 6 + 4$, so it's the fourth digit of 142857, which is 8. You've just worked out something that no pocket calculator can show you.

## Your turn

**Does 3/16 stop or repeat?** It stops, because 16 = 2⁴ has only 2s in it. It has four decimal places: 0.1875.

**What kind of decimal is 5/22?** Mixed repeating. 22 = 2 · 11, so there's one other digit first: 0.2272727…

**At most how many digits can repeat in a fraction over 13?** Twelve, one fewer than the denominator. In fact it's six.

**Why does 6/15 stop, although 15 contains a 3?** Because it isn't in lowest terms. It's 2/5 = 0.4, and the 3 has gone.

**Is 0.123456789101112… a fraction?** No. It goes on forever, and no block in it repeats forever.

## What to take away

Every fraction gives a decimal that stops or repeats, because the remainders run out. In lowest terms, a denominator of only 2s and 5s stops. Without any 2 or 5 it repeats right away. A mixture gives some other digits first.
