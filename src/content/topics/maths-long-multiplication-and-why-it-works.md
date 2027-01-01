---
title: "Long Multiplication and Why It Works"
level: 1
subject: maths
unit: "A"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The little zero, the step to the left, the carried digit: long multiplication is full of rules. See the rectangle behind them, and you'll never have to learn them by heart."
---
You've probably been told: "When you come to the second row, leave a space." But why? What would happen if you didn't? A rule that nobody explains is easy to forget. So let's look at what's really going on in there. It turns out that long multiplication is just cutting a rectangle into four pieces, and the space is there because one of the pieces is made of tens.

## The rectangle behind it

Take $34 \times 26$. Imagine a rectangle 34 wide and 26 high, and cut it at the tens: $30 + 4$ on top, and $20 + 6$ on the side.

![A rectangle split into four parts. Across the top 30 and 4, down the side 20 and 6. The parts are labeled 600, 80, 180 and 24. Below the rectangle the total is 884.](/figures/areamodel.svg)

| $\times$ | 30 | 4 |
| --- | --- | --- |
| **20** | 600 | 80 |
| **6** | 180 | 24 |

Four easy products. Add them up: $600 + 80 + 180 + 24 = 884$.

That's the distributive law, used twice. Every part of one number has to meet every part of the other.

## The written way

On paper you do the same thing with less writing, and you go by rows:

```
      3 4
  ×   2 6
  -------
    2 0 4     (34 × 6)
    6 8 0     (34 × 20)
  -------
    8 8 4
```

- **First row:** $34 \times 6 = 204$. That's the bottom of the rectangle, $180 + 24$.
- **Second row:** $34 \times 20 = 680$. That's the top, $600 + 80$.

You'll see now where the space comes from. The 2 in 26 isn't a two. It's **twenty**. So $34 \times 2 = 68$ has to become 680. You can write the zero or leave the place empty, but the 8 must stand under the tens.

The same happens with a third row. If the second number has hundreds, their row starts two places to the left, because every product in it is a number of hundreds.

If you forget it, you've calculated $34 \times 6 + 34 \times 2 = 34 \times 8$. Your answer would be 272, far too small.

## And the digit you carry?

$34 \times 6$: start with the ones. $6 \times 4 = 24$, so write 4 and carry the 2, because those are two **tens**. Then $6 \times 3 = 18$ tens, and the 2 tens you carried make 20. Write 20. That gives 204.

Carrying is nothing but moving ten ones to the next column as one ten.

**Example 1.** $237 \times 48$.

1. Estimate: $240 \times 50 = 12{,}000$. So it should be a bit less than that.
2. $237 \times 8 = 1{,}896$.
3. $237 \times 40 = 9{,}480$.
4. Total: $11{,}376$. It fits the estimate.

## What if there's a zero in the middle?

**Example 2.** $412 \times 305$.

- $412 \times 5 = 2{,}060$
- $412 \times 0$ tens $= 0$. You can skip this row, but not its place.
- $412 \times 300 = 123{,}600$

Total: $125{,}660$. If you forget the place of the zero and write 1,236 one step too far to the right, you've multiplied by 35.

**Example 3.** Zeros at the end are a present. For $4{,}200 \times 30$, calculate $42 \times 3 = 126$ and hang on all three zeros: $126{,}000$.

## How do you check it?

1. **Estimate** first, always. It catches the big mistakes.
2. **The last digit.** In $237 \times 48$ it must be the last digit of $7 \times 8 = 56$, so 6.
3. **Swap the factors** and do it again. $48 \times 237$ has other rows and must give the same total.

A calculator does all this faster, of course. But it can't tell you that you've pressed a wrong key. If you know that the answer has to be near 12,000, you'll notice when the screen says 1,137.6.

**Example 4.** A tile floor has 64 rows of 75 tiles. How many is that? Estimate: $60 \times 80 = 4{,}800$. First row: $64 \times 5 = 320$. Second row: $64 \times 70 = 4{,}480$. Together $4{,}800$. This time the estimate is exactly right, because what we took from one number we gave to the other.

There are other ways of doing it. Some people draw a grid of diagonals, others cross bundles of sticks, and in Egypt they only ever doubled. If you draw the rectangle, you'll find the same four pieces in every one of them.

**Example 5.** The Egyptian way, for $13 \times 24$: double 24 again and again: 24, 48, 96, 192. Since $13 = 8 + 4 + 1$, add $192 + 96 + 24 = 312$. Nobody in Egypt had to learn the times tables.

## Your turn

**What are the four pieces of $23 \times 45$?** $20 \times 40$, $20 \times 5$, $3 \times 40$ and $3 \times 5$: 800, 100, 120 and 15.

**Why does the second row start one place to the left?** Because you're multiplying by tens, not by ones.

**In $58 \times 7$, what do you carry and what does it mean?** $7 \times 8 = 56$, so you carry 5, which stands for five tens.

**What is the last digit of $123 \times 89$?** 7, because $3 \times 9 = 27$.

**How can you multiply $600 \times 70$ quickly?** $6 \times 7 = 42$, and then three zeros: 42,000.

## What to take away

Long multiplication cuts a rectangle into easy pieces. Each row is one digit of the second number, and the step to the left is there because that digit stands for tens or hundreds. Estimate first, and check the last digit.
