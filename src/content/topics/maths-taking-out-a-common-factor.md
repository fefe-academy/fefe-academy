---
title: "Taking Out a Common Factor"
level: 1
subject: maths
unit: "I"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiplying out, played backward. Learn to spot what all the terms have in common, to pull it out in front, and to see why that makes hard sums easy."
---
What's $37 \times 64 + 37 \times 36$? You could do two long multiplications and an addition. Or you look at it for a second. There's a 37 in both, so it's 37 times *everything together*: $37 \times (64 + 36) = 37 \times 100 = 3{,}700$. Done, without any paper. You've just **taken out a common factor**. It's the exact opposite of multiplying out, and in algebra it's one of the most powerful things you can do.

## How does it work?

Read the distributive property from right to left:

$$
ab + ac = a(b + c)
$$

If every term contains the same factor, you may write it once, in front.

**Example 1.** $5x + 5y = 5(x + y)$

**Example 2.** $6x + 9$. What fits into both? 3. So $6x + 9 = 3 \cdot 2x + 3 \cdot 3 = 3(2x + 3)$.

**Example 3.** $x^2 + 4x = x \cdot x + 4 \cdot x = x(x + 4)$

![Two rectangles with the same height x, one with the width x and one with the width 4, are pushed together into one rectangle with the height x and the width x plus 4.](/figures/commonfactor.svg)

Two rectangles with the same height fit together into one. That's all it is.

## How do you find the biggest factor?

Look at the **numbers** first and then at each **letter**.

- Numbers: take the greatest common factor.
- Letters: take each letter that's in *every* term, with the **smallest** power that occurs.

**Example 4.** $12x^3 + 18x^2$. Numbers: 6. Letters: $x^2$. So $6x^2$ goes out. What stays inside? Divide each term by it: $12x^3 \div 6x^2 = 2x$ and $18x^2 \div 6x^2 = 3$.

$$
12x^3 + 18x^2 = 6x^2(2x + 3)
$$

**Example 5.** $20a^2b - 15ab^2 = 5ab(4a - 3b)$

**Example 6.** $8x^2 - 4x = 4x(2x - 1)$. Look at the **1**! If you take out the whole term, a 1 is left, since $4x \div 4x = 1$. Many people leave nothing there, and then $4x \cdot 2x$ is only $8x^2$, and the $-4x$ has vanished.

**Check by multiplying out.** You have to get back to where you started. There's no excuse for getting one of these wrong, because you can always look.

If you've taken out too little, it isn't wrong, it just isn't finished. $12x^3 + 18x^2 = 2x(6x^2 + 9x)$ is true. But inside there's still a $3x$ that they share.

How do you know when you're finished? Look at what's inside the parentheses, and ask two questions. Is there still a number that divides all the coefficients? Is there still a letter that's in every term? If both answers are no, it's finished. In $6x^2(2x + 3)$, 2 and 3 have nothing in common, and there's no $x$ at the 3. So that's as far as it goes.

## What about minus signs?

**Example 7.** $-3x - 12 = -3(x + 4)$. If you take out a minus, all the signs inside flip.

**Example 8.** $5 - x = -(x - 5)$. It's a small thing, and it'll be very useful. $7 - 3 = 4$ and $3 - 7 = -4$: turning a subtraction around changes its sign.

## Can the common factor be in parentheses?

Yes! Anything can be a factor.

**Example 9.** $x(y + 2) + 3(y + 2)$. Both terms contain $(y + 2)$. Take it out as a block:

$$
(y + 2)(x + 3)
$$

Think of it as boxes. $x$ boxes and 3 boxes are $x + 3$ boxes. What's in them doesn't matter.

You can test it with the sandwiches from before. $x$ friends and 3 more friends each order a $(y + 2)$ meal. Then there are $x + 3$ meals altogether. Nobody would think of counting the sandwiches and the drinks separately.

**Example 10.** $ax + ay + 2x + 2y = a(x + y) + 2(x + y) = (x + y)(a + 2)$. First in pairs, then together.

Why bother at all? A product tells you more than a sum does. From $x^2 + 4x$, you can't see much. But from $x(x + 4)$ you can see right away for which numbers it becomes zero: for $x = 0$ and for $x = -4$. A product is zero only when one of its factors is zero. Keep that in mind, since you'll soon be solving equations with it.

## What is it good for?

- **For cutting down fractions.** $\frac{6x + 9}{3} = \frac{3(2x + 3)}{3} = 2x + 3$. You may only cross out *factors*. That's why you need to make some first.
- **For formulas.** The area of a ring is $\pi R^2 - \pi r^2 = \pi(R^2 - r^2)$. That's one multiplication by $\pi$ instead of two.
- **For proofs.** The sum of two even numbers is $2m + 2n = 2(m + n)$. There's a 2 in front, so it's even again. Always.

**Example 11.** With $R = 10$ cm and $r = 6$ cm, the ring has $\pi(100 - 36) = 64\pi \approx 201$ cm².

**Example 12.** $n^2 + n = n(n + 1)$. One of two neighbors is always even, so $n^2 + n$ is even for every whole number. Would you have seen that without taking out the $n$?

## Your turn

**What's the opposite of taking out a common factor?** Multiplying out.

**Take out as much as you can: $10x + 15$.** $5(2x + 3)$.

**What stays inside if you take $3x$ out of $3x^2 + 3x$?** $x + 1$. The 1 mustn't be forgotten.

**How do you check the result?** Multiply it out again, and compare.

**What's $48 \times 7 + 52 \times 7$?** $100 \times 7 = 700$.

## What to take away

Look for what all the terms share: the greatest common factor of the numbers and the smallest power of each letter. Write it in front, and divide each term by it to see what stays inside. If a whole term is taken out, a 1 stays. Check by multiplying out.
