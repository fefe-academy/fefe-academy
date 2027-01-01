---
title: "The Square of a Sum and Other Shortcuts"
level: 1
subject: maths
unit: "I"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three patterns turn up so often that it's worth knowing them by heart. Learn them from pictures, use them for mental math, and stop forgetting the piece in the middle."
---
Somebody asks you for $52^2$, and you answer in three seconds: 2,704. They think that you're a genius. You've only thought of $(50 + 2)^2$, and of a picture with four pieces. There are three shortcuts of this kind. People have known them for more than two thousand years, and they drew them as squares long before anyone wrote an $x$.

## What's the square of a sum?

$(a + b)^2$ means $(a + b)(a + b)$. Four handshakes: $a^2 + ab + ba + b^2$. The two in the middle are alike, so

$$
(a + b)^2 = a^2 + 2ab + b^2
$$

![A square with sides a plus b, cut into a square of a squared, a square of b squared and two equal rectangles with the area ab.](/figures/squaresum.svg)

Look at the picture. A large square, a small square, and **two** rectangles. If you write $(a + b)^2 = a^2 + b^2$, you've forgotten both rectangles. It's the most famous mistake in algebra. Test it with numbers: $(3 + 4)^2 = 49$, but $9 + 16 = 25$. The missing 24 are $2 \cdot 3 \cdot 4$.

**In words:** the square of the first, **twice the product**, the square of the second.

It's worth learning it as a sentence, and not only as a row of letters, since next time the two things may be called $x$ and $5$, or $3t$ and $2u$. The sentence fits all of them.

**Example 1.** $(x + 5)^2 = x^2 + 10x + 25$

**Example 2.** $(3x + 2)^2 = 9x^2 + 12x + 4$. The 3 is squared too, because the first term is $3x$ with everything that belongs to it.

**Example 3.** $52^2 = 50^2 + 2 \cdot 50 \cdot 2 + 2^2 = 2{,}500 + 200 + 4 = 2{,}704$

## And the square of a difference?

Only one sign changes:

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

The last one is **plus**, since minus times minus is plus.

**Example 4.** $(x - 6)^2 = x^2 - 12x + 36$

**Example 5.** $(2x - 3)^2 = 4x^2 - 12x + 9$

**Example 6.** $49^2 = (50 - 1)^2 = 2{,}500 - 100 + 1 = 2{,}401$

You can see that one in a picture, too. Start with a large square with the side $a$. Cut off a strip of width $b$ on the right and one at the bottom. That's $ab$ twice. But now you've cut away the little corner **twice**, so you have to put it back once. That's the $+b^2$ at the end, and it's why the last sign isn't a minus.

## What's the third one?

A sum times the difference of the same two numbers:

$$
(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2
$$

The middle pieces cancel each other. So a **sum times a difference is the difference of the squares**.

**Example 7.** $(x + 7)(x - 7) = x^2 - 49$

**Example 8.** $(5x + 2)(5x - 2) = 25x^2 - 4$

**Example 9.** $48 \times 52 = (50 - 2)(50 + 2) = 2{,}500 - 4 = 2{,}496$. Whenever two numbers are equally far from a round one, you can do it in your head.

| Shortcut | Result | Terms |
| --- | --- | --- |
| $(a + b)^2$ | $a^2 + 2ab + b^2$ | three |
| $(a - b)^2$ | $a^2 - 2ab + b^2$ | three |
| $(a + b)(a - b)$ | $a^2 - b^2$ | two |

## Can you read them backward?

Yes, and that's when they get really useful.

It's a bit like recognizing a friend from behind. What should make you look up? Two squares with a minus between them, or three terms with a square at each end. Then check it.

**Example 10.** $x^2 - 81$: that's $x^2 - 9^2$, so $(x + 9)(x - 9)$.

**Example 11.** $x^2 + 14x + 49$. Are both ends squares? $x^2$ and $7^2$. Is the middle twice the product? $2 \cdot x \cdot 7 = 14x$. ✓ So it's $(x + 7)^2$.

**Example 12.** $x^2 + 10x + 16$. Both ends are squares, but twice the product would be $8x$. So it *isn't* a perfect square. Always check the middle. (It's $(x + 2)(x + 8)$.)

**Example 13.** $97^2 - 3^2 = (97 + 3)(97 - 3) = 100 \times 94 = 9{,}400$. Without squaring anything.

And $x^2 + 9$? There's no shortcut for the **sum** of two squares. Nothing that you can write with ordinary numbers will give it.

## What can you prove with them?

**Example 14.** Take two neighbors, like 7 and 8. The difference of their squares is $64 - 49 = 15$, and that's $7 + 8$. Coincidence? $(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1$, and that's $n + (n + 1)$. So it's always true. It also tells you that every odd number is the difference of two squares. $15 = 8^2 - 7^2$, and $101 = 51^2 - 50^2$.

**Example 15.** Squares that end in 5: $35^2$. Take the 3, multiply it by the next number, $3 \cdot 4 = 12$, and put 25 behind it: 1,225. Why? $(10n + 5)^2 = 100n^2 + 100n + 25 = 100n(n + 1) + 25$.

## Your turn

**What's $(x + 3)^2$?** $x^2 + 6x + 9$.

**What's missing in $(a + b)^2 = a^2 + b^2$?** Twice the product, $2ab$: the two rectangles in the picture.

**What's $(x - 4)(x + 4)$?** $x^2 - 16$.

**Is the last term of $(x - 5)^2$ plus or minus 25?** Plus 25.

**How can you quickly find $21 \times 19$?** $20^2 - 1 = 399$.

## What to take away

The square of a sum is the square of the first, plus twice the product, plus the square of the second. For a difference, only the middle term is negative. A sum times a difference gives the difference of the squares. Read them in both directions, and never forget the middle.
