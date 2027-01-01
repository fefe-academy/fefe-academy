---
title: "Square Roots by Trial and by Hand"
level: 1
subject: maths
unit: "F"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Before there were calculators, people found square roots by squeezing them between two numbers, or with a trick 4,000 years old. Learn both, and you'll never be helpless when the battery dies."
---
You want to lay out a square dance floor of 50 m². How long is each side? It's the number that gives 50 when you multiply it by itself: $\sqrt{50}$. And there's no battery in your calculator. $7 \times 7 = 49$, so 7 m is almost right, but not quite. How do you get closer? You guess. And then you guess better. It's an honest method, and people used it on clay tablets long before anybody knew what an equation was.

## Between which whole numbers does it lie?

Learn the first squares by heart. It's worth it:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $n^2$ | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 | 169 | 196 | 225 |

**Example 1.** $\sqrt{50}$: $49 < 50 < 64$. So it lies between 7 and 8, and very close to 7.

**Example 2.** $\sqrt{130}$: $121 < 130 < 144$. Between 11 and 12, a bit less than in the middle.

Some numbers come out even: $\sqrt{49} = 7$, $\sqrt{144} = 12$. They're the **perfect squares**. All the other whole numbers have square roots with decimals that never end and never repeat.

The **whole-number root with a remainder** is sometimes all you need: $50 = 7^2 + 1$. If you have 50 tiles, the biggest square you can lay is 7 by 7, and one is left over.

## Squeezing it

![Three number lines under each other. The first runs from 7 to 8, the second from 7.0 to 7.1 and the third from 7.07 to 7.08. Each time the piece that contains the square root of 50 is enlarged.](/figures/squeeze.svg)

**Example 3.** $\sqrt{50}$ to two decimal places.

1. $7^2 = 49$: too small. $7.1^2 = 50.41$: too big. So it's between 7.0 and 7.1.
2. Try the middle: $7.05^2 = 49.7025$. Too small.
3. $7.07^2 = 49.9849$: still too small, but only just. $7.08^2 = 50.1264$: too big.
4. So it's between 7.07 and 7.08, and much closer to 7.07. Rounded, $\sqrt{50} \approx 7.07$.

Each step gives you one more digit. It's slow, but you always know how far off you can be at most.

## Is there something faster?

Yes, and it's 4,000 years old. In Babylon, they thought about it like this. You want a **square** with the area 50. Take a **rectangle** instead. One side is your guess, say 7. Then the other must be $50 \div 7 \approx 7.143$, so that the area is right. One side is a bit too short, and the other a bit too long. So take the **average** of the two:

$$
\frac{7 + 7.143}{2} = 7.0714
$$

And that's right to four digits, after a single step!

**The recipe:**

1. Guess.
2. Divide the number by your guess.
3. Take the average of the guess and the result.
4. If you want it more exactly, do it again with the new number.

**Example 4.** $\sqrt{20}$. Guess 4. $20 \div 4 = 5$. Average: 4.5. Again: $20 \div 4.5 = 4.444$. Average: 4.472. Check: $4.472^2 = 19.9988$. That's close enough for anything that you'd ever want to build.

Even a bad guess gets you there. Start with 1 for $\sqrt{20}$, and you'll get 10.5, 6.2, 4.7, 4.48, 4.47. Your calculator works in a very similar way, just a lot faster.

Why is the average always a little too big? Draw a rectangle that isn't a square, with the sides $a$ and $b$. The square with the side $\frac{a+b}{2}$ always has a slightly larger area. So after the first step, you're always above the true root, and you come down to it from there.

## Where do you put the point?

- $\sqrt{100} = 10$, but $\sqrt{1{,}000} \approx 31.6$. For **two** zeros in the number there's one zero in the root.
- So $\sqrt{4{,}900} = 70$, and $\sqrt{0.49} = 0.7$.

**Example 5.** $\sqrt{0.09} = 0.3$, because $0.3 \times 0.3 = 0.09$. For numbers between 0 and 1, the root is **bigger** than the number itself. That surprises people.

## What do you need it for?

**Example 6.** A field is 18 m by 50 m. A square field of the same area would have a side of $\sqrt{900} = 30$ m. And a fence around it would be $4 \times 30 = 120$ m long, instead of $2 \times (18 + 50) = 136$ m. So with the same area, the square needs less fence.

And remember the mistake that everybody makes at least once: the square root of 50 isn't 25. Half and root have nothing to do with each other. $25 \times 25 = 625$.

## Your turn

**Between which whole numbers does $\sqrt{75}$ lie?** Between 8 and 9, because $64 < 75 < 81$.

**What is $\sqrt{6{,}400}$?** 80, because $80 \times 80 = 6{,}400$.

**You guess 5 for $\sqrt{27}$. What's the next guess with the Babylonian recipe?** $27 \div 5 = 5.4$, and the average of 5 and 5.4 is 5.2.

**Is $\sqrt{0.25}$ bigger or smaller than 0.25?** Bigger. It's 0.5.

**What is the biggest square you can lay with 90 tiles?** 9 by 9, which takes 81. There are 9 left over.

## What to take away

Find the two perfect squares around your number, then squeeze the root between them digit by digit. It goes faster if you divide the number by your guess and take the average of the two. Always check by squaring.
