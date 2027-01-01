---
title: "The Three Special Products, Seen as Areas"
level: 2
subject: maths
unit: "E"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The square of a sum, the square of a difference, and sum times difference. Three pictures that you will use for the rest of your life in algebra."
---
What's $103^2$? You could do it on paper. But somebody who knows a certain picture says "ten thousand six hundred nine", and they aren't a genius. They only know that a square whose side is a bit longer has **two strips and a corner** more. Once you've seen that picture, you can't forget it, and that's good, because you'll need it a few thousand times.

## The square of a sum

$$
(a + b)^2 = a^2 + 2ab + b^2
$$

![Three pictures. First, a square of side a plus b, divided into a squared, two rectangles ab and a small square b squared. Second, a square of side a with a strip b cut off on two sides, leaving the square of a minus b. Third, a square of side a with a corner b squared cut out, rearranged into a rectangle with sides a plus b and a minus b.](/figures/specialthree.svg)

The big square has the side $a + b$. In it, there's a square $a^2$, another square $b^2$, and **two** rectangles $a \cdot b$. Those two are what everybody forgets.

**Example 1.** $(x + 5)^2 = x^2 + 10x + 25$.

**Example 2.** $103^2 = (100 + 3)^2 = 10{,}000 + 600 + 9 = 10{,}609$.

**Example 3.** $(3x + 2y)^2$. Square the whole first term, number and all: $9x^2 + 2 \cdot 3x \cdot 2y + 4y^2 = 9x^2 + 12xy + 4y^2$.

## The square of a difference

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

Start with $a^2$, and cut off a strip $ab$ on the right. Then cut off a strip $ab$ at the bottom. But the corner $b^2$ belonged to both strips, so you've taken it away twice! Put it back once. That's why it's **plus** $b^2$.

**Example 4.** $(x - 7)^2 = x^2 - 14x + 49$. And $98^2 = (100 - 2)^2 = 10{,}000 - 400 + 4 = 9{,}604$.

**Example 5.** $(-x - 4)^2$ looks nasty. But a square doesn't care about the overall sign: $(-x-4)^2 = (x + 4)^2 = x^2 + 8x + 16$.

## Sum times difference

$$
(a + b)(a - b) = a^2 - b^2
$$

Multiply it out: $a^2 - ab + ab - b^2$. The two in the middle cancel. In the picture, a corner $b^2$ is cut out of a square. Then you cut off the lower part, turn it, and push it against the side. It makes a rectangle with the sides $a + b$ and $a - b$.

**Example 6.** $(x + 9)(x - 9) = x^2 - 81$. And $(2x^2 + 5)(2x^2 - 5) = 4x^4 - 25$.

**Example 7.** In your head: $52 \cdot 48 = (50 + 2)(50 - 2) = 2{,}500 - 4 = 2{,}496$.

| Product | Result | Number of terms |
| --- | --- | --- |
| $(a + b)^2$ | $a^2 + 2ab + b^2$ | 3 |
| $(a - b)^2$ | $a^2 - 2ab + b^2$ | 3 |
| $(a + b)(a - b)$ | $a^2 - b^2$ | 2 |

## The most popular mistake in the world

$$
(a + b)^2 \neq a^2 + b^2
$$

Try it: $(3 + 4)^2 = 49$, and $9 + 16 = 25$. What's missing is exactly $2 \cdot 3 \cdot 4 = 24$, the two rectangles. If you ever feel the temptation, draw the square.

## Reading them backward

The real power of these three comes when you go from right to left. That turns a sum into a product, which is called **factoring**.

**Example 8.** $x^2 + 12x + 36$. Are the first and the last one squares? Yes, of $x$ and 6. Is the middle one twice their product? $2 \cdot 6 \cdot x = 12x$. Yes! So it's $(x + 6)^2$.

**Example 9.** $25x^2 - 49 = (5x + 7)(5x - 7)$. Two squares with a minus between them always come apart like this.

**Example 10.** But $x^2 + 10x + 16$ isn't a square. 16 is $4^2$, and the middle would have to be $8x$. And $x^2 + 9$ can't be taken apart at all. A **sum** of two squares stays together.

## How to use them without mistakes

When something more complicated stands where the $a$ and the $b$ should be, don't try to do it all in your head. Go through three small steps, and write each of them down.

1. Say who's $a$ and who's $b$. In $(2x^3 - 5)^2$, $a$ is $2x^3$ and $b$ is 5.
2. Write the formula with empty parentheses: $(\;\;)^2 - 2(\;\;)(\;\;) + (\;\;)^2$.
3. Fill them in, and only then simplify: $(2x^3)^2 - 2(2x^3)(5) + 5^2 = 4x^6 - 20x^3 + 25$.

Most mistakes come from squaring the letter and forgetting the number in front of it. The parentheses protect you from that, because whatever is inside gets squared as a whole.

**Example 11.** Is it true that the square of any odd number leaves the remainder 1 when you divide it by 4? An odd number is $2n + 1$. Its square is $4n^2 + 4n + 1 = 4(n^2 + n) + 1$. So yes, always. You've just proved something about infinitely many numbers in one line, and no calculator in the world could have tested them all.

**Example 12.** A square field gets 3 m longer on one side and 3 m shorter on the other. Has its area stayed the same? The perimeter has. But $(x + 3)(x - 3) = x^2 - 9$, so it's always 9 m² smaller, no matter how big the field is. If somebody offers you that swap, say no politely.

## Your turn

**Expand (x + 8)².** x² + 16x + 64.

**Expand (2a − 3)².** 4a² − 12a + 9. The 2 gets squared as well.

**What's 61 · 59 in your head?** 3,599, because it's 60² − 1.

**Why is there a plus in front of b² in (a − b)²?** The corner was cut off twice, once with each strip, so it has to be put back once. Also (−b)² is positive.

**Write x² − 100 as a product.** (x + 10)(x − 10).

## What to take away

(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b². Never forget the two rectangles in the middle. Read backward, the three formulas take a polynomial apart.
