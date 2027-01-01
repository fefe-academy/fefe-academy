---
title: "Turning Sums into Products"
level: 4
subject: maths
unit: "C"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two sounds of almost the same pitch make a beat. Behind it there's a formula that turns a sum of sines into a product, and it also solves equations."
---
Two guitar strings play almost the same note. You don't hear two notes. You hear one that swells and fades, swells and fades, wow, wow, wow. Guitar players use it to tune: the slower it beats, the closer they are. But where does this swelling come from? Neither of the strings is doing it. It's in the sum. And the sum can be written as a product, in which you can see the beat.

## Where the formulas come from

You know the formulas for the sum and the difference:

$$
\sin(a + b) = \sin a\cos b + \cos a\sin b \qquad \sin(a - b) = \sin a\cos b - \cos a\sin b
$$

Add them: $\sin(a + b) + \sin(a - b) = 2\sin a\cos b$. Now call $A = a + b$ and $B = a - b$. Then $a = \frac{A + B}{2}$ and $b = \frac{A - B}{2}$:

$$
\sin A + \sin B = 2\sin\frac{A + B}{2}\cos\frac{A - B}{2}
$$

The same with a minus, and with the cosines:

| Sum | Product |
| --- | --- |
| $\sin A + \sin B$ | $2\sin\frac{A + B}{2}\cos\frac{A - B}{2}$ |
| $\sin A - \sin B$ | $2\cos\frac{A + B}{2}\sin\frac{A - B}{2}$ |
| $\cos A + \cos B$ | $2\cos\frac{A + B}{2}\cos\frac{A - B}{2}$ |
| $\cos A - \cos B$ | $-2\sin\frac{A + B}{2}\sin\frac{A - B}{2}$ |

Always half the sum and half the difference. And only the last one has a minus.

![The unit circle with two points at the angles A and B. The sum of the two arrows points exactly to the middle between them, at half the sum of the angles.](/figures/halfsum.svg)

There's a picture for it. The arrows to $A$ and to $B$ have the same length, 1. So their sum points exactly to the middle, $\frac{A + B}{2}$. And each of them contributes $\cos\frac{A - B}{2}$ to it. The height of the sum is the first formula, and its width is the third.

## Values

**Example 1.** $\sin 75° + \sin 15° = 2\sin 45°\cos 30° = 2 \cdot \frac{\sqrt 2}{2} \cdot \frac{\sqrt 3}{2} = \frac{\sqrt 6}{2}$.

**Example 2.** $\cos 105° - \cos 15° = -2\sin 60°\sin 45° = -\frac{\sqrt 6}{2}$.

**Example 3.** $\frac{\sin 50° + \sin 10°}{\cos 50° + \cos 10°} = \frac{2\sin 30°\cos 20°}{2\cos 30°\cos 20°} = \tan 30° = \frac{\sqrt 3}{3}$. Above and below, the same factor appears, and it cancels. In general: $\frac{\sin A + \sin B}{\cos A + \cos B} = \tan\frac{A + B}{2}$.

**Example 4.** $\cos 20° + \cos 100° + \cos 140°$: $\cos 20° + \cos 100° = 2\cos 60°\cos 40° = \cos 40°$. And $\cos 140° = -\cos 40°$. So it's 0.

## Equations

A sum that's zero doesn't tell you much. A **product** that's zero tells you everything.

**Example 5.** $\sin 3x + \sin x = 0$: $2\sin 2x\cos x = 0$.
- $\sin 2x = 0$: $2x = k \cdot 180°$, $x = k \cdot 90°$.
- $\cos x = 0$: $x = 90° + k \cdot 180°$, which is already in there.

So $x = k \cdot 90°$.

**Example 6.** $\cos 5x = \cos 3x$: $\cos 5x - \cos 3x = -2\sin 4x\sin x = 0$: $x = k \cdot 45°$ (and $k \cdot 180°$, already included).

**Example 7.** $\sin x + \sin 2x + \sin 3x = 0$. Put the first and the last together: $2\sin 2x\cos x + \sin 2x = \sin 2x(2\cos x + 1) = 0$. So $x = k \cdot 90°$, or $\cos x = -\frac 12$: $x = 120°, 240°$ plus full turns. Choose the pair so that its half sum is the one that's left over.

**Example 8.** With different functions: $\sin 3x = \cos x$. Write $\cos x = \sin(90° - x)$. Then $\sin 3x - \sin(90° - x) = 2\cos(x + 45°)\sin(2x - 45°) = 0$: $x = 45° + k \cdot 180°$ or $x = 22.5° + k \cdot 90°$.

## The other way around

$$
2\sin a\cos b = \sin(a + b) + \sin(a - b)
$$

$$
2\cos a\cos b = \cos(a + b) + \cos(a - b) \qquad 2\sin a\sin b = \cos(a - b) - \cos(a + b)
$$

**Example 9.** $\sin 5x\cos 3x = \frac 12(\sin 8x + \sin 2x)$. Later, when you integrate, you'll want exactly this direction, since a product's hard to integrate and a sum's easy.

**Example 10.** $4\cos 20°\cos 40°\cos 80°$: $2\cos 20°\cos 40° = \cos 60° + \cos 20°$. Times $2\cos 80°$: $\cos 80° + 2\cos 20°\cos 80° = \cos 80° + \cos 100° + \cos 60° = \frac 12$.

## The beat

**Example 11.** Two strings with 440 and 444 vibrations per second: $\sin(2\pi \cdot 440t) + \sin(2\pi \cdot 444t) = 2\cos(2\pi \cdot 2t) \cdot \sin(2\pi \cdot 442t)$.

![A fast wave whose height is controlled by a slow one, drawn as a dashed envelope. It swells and fades.](/figures/beatwave.svg)

The second factor is the note you hear, 442. The first one is slow, and it opens and closes the sound like a hand on a faucet. It's large four times a second, twice as a peak and twice as a valley. So you hear 4 beats per second: the difference of the two.

## Your turn

**What's $\sin A + \sin B$ as a product?** $2\sin\frac{A + B}{2}\cos\frac{A - B}{2}$.

**Which of the four formulas has a minus in front?** The one for $\cos A - \cos B$.

**Why does a product help in an equation?** Because it's zero only if one of its factors is zero.

**Write $\cos 7x + \cos x$ as a product.** $2\cos 4x\cos 3x$.

**How many beats per second do 300 and 303 vibrations make?** 3.

## What to take away

Add or subtract two sines or cosines, and you get a product with half the sum and half the difference. In equations, a product set to zero falls apart into two easy ones.
