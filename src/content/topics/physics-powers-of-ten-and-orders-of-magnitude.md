---
title: "Powers of Ten and Orders of Magnitude"
level: 3
subject: physics
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Science measures things from the nucleus of an atom to the whole universe. Powers of ten keep the zeros under control and let you check any result in your head."
---
A grain of sand has a mass of about 0.000 01 kg. The Earth has a mass of 5,970,000,000,000,000,000,000,000 kg. How many grains would weigh as much as the Earth? You could do the division with all those zeros, and you'd almost certainly lose one on the way. There's a better way to write numbers like these, and with it the answer takes ten seconds.

## How does scientific notation work?

You write any number as two factors: a number **between 1 and 10**, and a **power of ten** that says how far the decimal point has moved.

- $5{,}970{,}000{,}000{,}000{,}000{,}000{,}000{,}000 = 5.97 \times 10^{24}$. The point moved 24 places to the left.
- $0.000\,01 = 1 \times 10^{-5}$. It moved 5 places to the right, so the exponent is negative.

A negative exponent doesn't make the number negative. It makes it **small**. $10^{-3}$ is one thousandth, and it's perfectly positive.

This notation also shows the significant figures honestly. "3,000 m" could have one or four of them. $3.00 \times 10^3$ m has three, and there's nothing to discuss.

## How do you calculate with it?

Deal with the numbers and with the powers separately.

- **Multiply:** multiply the numbers and **add** the exponents. $(2 \times 10^3)(4 \times 10^5) = 8 \times 10^8$.
- **Divide:** divide the numbers and **subtract** the exponents. $\frac{6 \times 10^7}{3 \times 10^{2}} = 2 \times 10^5$.
- **Add or subtract:** first give both the **same** power. $3 \times 10^4 + 5 \times 10^3 = 3 \times 10^4 + 0.5 \times 10^4 = 3.5 \times 10^4$.
- **Raise to a power:** $(2 \times 10^3)^2 = 4 \times 10^6$.

If the number comes out above 10 or below 1, move the point once more: $(5 \times 10^3)(6 \times 10^2) = 30 \times 10^5 = 3 \times 10^6$.

**Example 1.** Back to the sand. 

$$
\frac{5.97 \times 10^{24}}{1 \times 10^{-5}} = 5.97 \times 10^{24-(-5)} = 5.97 \times 10^{29} \text{ grains}
$$

Look at the double minus. Dividing by something tiny gives something enormous.

**Example 2.** Light travels at $3.00 \times 10^8$ m/s, and the Sun is $1.50 \times 10^{11}$ m away. How old is the sunlight on your face?

$$
t = \frac{1.50 \times 10^{11}}{3.00 \times 10^8} = 0.500 \times 10^3 = 500 \text{ s}
$$

It left the Sun a bit more than 8 minutes ago.

## What is an order of magnitude?

It's the power of ten **nearest** to a number. It tells you roughly how big something is, without the details.

| Length | Meters | Order of magnitude |
| --- | --- | --- |
| atomic nucleus | $1 \times 10^{-14}$ | $10^{-14}$ |
| atom | $2 \times 10^{-10}$ | $10^{-10}$ |
| red blood cell | $8 \times 10^{-6}$ | $10^{-5}$ |
| you | 1.7 | $10^0$ |
| Mount Everest | $8.8 \times 10^3$ | $10^4$ |
| the Earth, across | $1.3 \times 10^7$ | $10^7$ |
| to the Sun | $1.5 \times 10^{11}$ | $10^{11}$ |
| our galaxy, across | $10^{21}$ | $10^{21}$ |

![A ruler marked in powers of ten, from the nucleus of an atom at ten to the minus fourteen meters, through the atom, the cell, a person, the Earth and the distance to the Sun, up to the galaxy at ten to the twenty-one.](/figures/powersruler.svg)

Each step is ten times the one before. Between you and an atom there are ten steps, and between you and the Sun there are eleven. You are, more or less, in the middle.

Two quantities "differ by three orders of magnitude" when one is about a thousand times the other.

## How do you estimate something nobody has told you?

Physicists love this game. You break an impossible question into small ones that you can guess.

**Example 3.** How many times does a heart beat in a lifetime?

1. Beats per minute: about 70. Say $7 \times 10^1$.
2. Minutes in a year: $60 \times 24 \times 365 \approx 5 \times 10^5$.
3. Years: about 80, so $8 \times 10^1$.
4. Multiply: $7 \times 5 \times 8 = 280$ and $10^{1+5+1} = 10^7$. That's $2.8 \times 10^9$.

About three billion. Maybe it's two, or four. It isn't a million and it isn't a trillion, and that's what an estimate is for.

## Why should you always do it?

Because calculators never doubt. If you press the wrong key, they show you the wrong number with ten decimals. Before you look at the screen, round everything to one digit and work out the power of ten in your head. If the screen says $4.1 \times 10^{12}$ and you expected about $10^5$, you've found the mistake before anybody else did.

It works for the result itself, too. A car that weighs $10^6$ kg, a person who runs at $10^3$ m/s: they can't be right, however carefully you did the sum.

## Your turn

**How do you write 0.00042 in scientific notation?** $4.2 \times 10^{-4}$. The point moves four places to the right, so the exponent is $-4$.

**What do you do with the exponents when you divide?** You subtract them: the one on top minus the one below.

**Why can't you add $2 \times 10^3$ and $3 \times 10^2$ directly?** Because the powers are different. Write the second as $0.3 \times 10^3$, and the sum is $2.3 \times 10^3$.

**What is the order of magnitude of 8,800 m?** $10^4$ m, because 8,800 is much nearer to 10,000 than to 1,000.

**What is a rough estimate good for?** To see at once whether a result makes sense, and to catch errors of several zeros.

## What to take away

Scientific notation writes a number as a factor between 1 and 10 times a power of ten. To multiply, add the exponents. To divide, subtract them. To add, use the same power first. The order of magnitude is the nearest power of ten, and a quick estimate with it catches most mistakes.
