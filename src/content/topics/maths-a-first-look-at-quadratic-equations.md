---
title: "A First Look at Quadratic Equations"
level: 1
subject: maths
unit: "J"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When the unknown is squared, there can be two answers, one, or none at all. Learn to solve the easy kinds with a square root, a common factor and a little riddle about two numbers."
---
The area of a square is 49 m². How long is a side? You don't even need to think: 7 m. But the equation $x^2 = 49$ has **another** solution. Put in $-7$. $(-7) \cdot (-7) = 49$. That's true as well! No square has a side of $-7$ m. But the equation doesn't know that it's about a square. It gives you every number that fits, and then it's your job to pick.

## What's a quadratic equation?

An equation in which $x^2$ is the highest power. It can look like any of these:

$$
x^2 = 49 \qquad x^2 + 5x = 0 \qquad x^2 - 7x + 10 = 0
$$

It can have **two** solutions, **one** or **none**. Each of the three kinds has its own trick.

## What if there's only an x²?

Get $x^2$ alone, then take the **square root**, and don't forget the negative one.

**Example 1.** $x^2 = 81$. So $x = 9$ or $x = -9$. You write $x = \pm 9$.

**Example 2.** $3x^2 - 48 = 0$. Add 48: $3x^2 = 48$. Divide by 3: $x^2 = 16$. So $x = \pm 4$.

**Example 3.** $x^2 = 20$. So $x = \pm\sqrt{20} \approx \pm 4.47$. It doesn't have to come out even.

**Example 4.** $x^2 = 0$. Only $x = 0$. **One** solution.

**Example 5.** $x^2 + 9 = 0$. Then $x^2 = -9$. No number gives something negative when you square it. **No** solution.

![A curve shaped like a bowl showing x squared. A horizontal line at 9 cuts it at minus 3 and 3. A line at 0 touches it once, and a line below it never meets it.](/figures/squaregraph.svg)

In the picture, you can see all three cases. The bowl shows the value of $x^2$ for every $x$. A line above the bottom cuts it twice, a line at the bottom touches it once, and a line below never meets it.

**Example 6.** $(x - 2)^2 = 25$. What's in the parentheses is 5 or $-5$. So $x - 2 = 5$ gives $x = 7$, and $x - 2 = -5$ gives $x = -3$. Don't open the parentheses here. You'd only make it harder.

## What if there's no plain number?

Then take out an $x$.

**Example 7.** $x^2 + 5x = 0$. So $x(x + 5) = 0$. A product is zero **only if one of the factors is zero**. So $x = 0$, or $x + 5 = 0$, which gives $x = -5$.

**Example 8.** $x^2 = 6x$. It's tempting to divide by $x$, and then you'd get $x = 6$. Where did the other one go? You've thrown it away. You may only divide by something that isn't zero, and here $x$ *could* be zero. So do it properly: $x^2 - 6x = 0$, then $x(x - 6) = 0$. So $x = 0$ or $x = 6$.

Remember this one: **never divide by $x$**. Take it out.

## And if everything's there?

With $x^2$, $x$ and a number, use the **riddle** from multiplying parentheses. Look for two numbers with the right product and the right sum.

**Example 9.** $x^2 - 7x + 10 = 0$. Two numbers with the product 10 and the sum $-7$: that's $-2$ and $-5$. So

$$
(x - 2)(x - 5) = 0
$$

One of the factors has to be zero: $x = 2$ or $x = 5$. Check: $4 - 14 + 10 = 0$ ✓ and $25 - 35 + 10 = 0$ ✓

**Look at the signs.** In the parentheses there's $-2$, and the solution is $+2$.

**Example 10.** $x^2 + 2x - 15 = 0$. Product $-15$, sum $2$: $5$ and $-3$. $(x + 5)(x - 3) = 0$, so $x = -5$ or $x = 3$.

**Example 11.** $x^2 + 6x + 9 = 0$. Product 9, sum 6: twice the 3. $(x + 3)^2 = 0$, so only $x = -3$. One solution.

There must be a **zero** on the right side. With $(x - 2)(x - 5) = 4$, you can't say anything about the factors. So first bring everything to one side.

What if you can't find two nice numbers? For $x^2 + 3x - 1 = 0$, nothing fits. There's a formula that always works, and you'll meet it in a later course. For now, you can handle the ones that come out nicely, and for the others you can put in numbers and squeeze the answer.

## Where do you meet them?

**Example 12.** *A rectangle is 3 cm longer than it is wide, and its area is 40 cm².* $w(w + 3) = 40$, so $w^2 + 3w - 40 = 0$. Product $-40$, sum 3: $8$ and $-5$. $(w + 8)(w - 5) = 0$. So $w = -8$ or $w = 5$. A width can't be negative, so it's 5 cm by 8 cm.

**Example 13.** *Two consecutive numbers have the product 132.* $n(n + 1) = 132$, so $n^2 + n - 132 = 0$. $12$ and $-11$: $(n + 12)(n - 11) = 0$. So 11 and 12, or $-12$ and $-11$. This time **both** answers are right, since nobody said that the numbers have to be positive.

## Your turn

**How many solutions does $x^2 = 36$ have?** Two: 6 and $-6$.

**Why has $x^2 = -4$ no solution?** Because no number gives a negative result when it's squared.

**What does it mean if a product is zero?** At least one of its factors is zero.

**What goes wrong if you divide $x^2 = 9x$ by $x$?** You lose the solution $x = 0$.

**What are the solutions of $(x - 4)(x + 6) = 0$?** 4 and $-6$.

## What to take away

A quadratic equation can have two solutions, one or none. With only an x squared, take the root, plus and minus. Without a plain number, take out x. Otherwise, get zero on one side and look for two numbers with the right product and sum. Then ask which solutions fit the story.
