---
title: "Rationalizing Denominators"
level: 3
subject: maths
unit: "A"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Roots in a denominator make everything hard. Multiply by a clever 1, and they move upstairs, with one trick for every kind of denominator."
---
Work out $\frac{1}{\sqrt 2}$ by hand. You'd have to divide 1 by 1.414213…, a number that never ends. Now work out $\frac{\sqrt 2}{2}$. That's 1.414213… divided by 2, and you can do it while you're tying your shoes: 0.707. It's the same number. One of the two forms is just a lot more polite.

## Why bother?

Today, a calculator does both in no time. But there's still a good reason. Look at $\frac{1}{\sqrt 2} + \frac{3\sqrt 2}{2}$. Can you put those together? Not as they are. If you write the first one as $\frac{\sqrt 2}{2}$, it's immediately $2\sqrt 2$. So rationalizing gives every number **one standard form**, and then you can see at once which ones are the same.

The trick's always the same: multiply by 1. But it's a 1 in disguise, such as $\frac{\sqrt 2}{\sqrt 2}$, and it's chosen so that the root disappears downstairs.

## One square root

$$
\frac{a}{\sqrt b} = \frac{a}{\sqrt b} \cdot \frac{\sqrt b}{\sqrt b} = \frac{a\sqrt b}{b}
$$

**Example 1.** $\frac{6}{\sqrt 3} = \frac{6\sqrt 3}{3} = 2\sqrt 3$.

**Example 2.** If there's a number in front of the root, leave it alone: $\frac{5}{2\sqrt{10}} = \frac{5\sqrt{10}}{2 \cdot 10} = \frac{\sqrt{10}}{4}$.

**Example 3.** Simplify the root before you begin: $\frac{4}{\sqrt{18}} = \frac{4}{3\sqrt 2} = \frac{4\sqrt 2}{6} = \frac{2\sqrt 2}{3}$. If you'd multiplied by $\sqrt{18}$, you'd have had bigger numbers and the same result.

## One root with a higher index

Now $\sqrt[3]{2} \cdot \sqrt[3]{2}$ doesn't help, because it's only $\sqrt[3]{4}$. You need **three** of them. So ask what's missing to make a perfect power.

**Example 4.** $\frac{1}{\sqrt[3]{2}}$: there's $2^1$ inside, and we need $2^3$, so $2^2$ is missing: $\frac{1}{\sqrt[3] 2} \cdot \frac{\sqrt[3]{4}}{\sqrt[3]{4}} = \frac{\sqrt[3]{4}}{2}$.

**Example 5.** $\frac{10}{\sqrt[5]{8}} = \frac{10}{\sqrt[5]{2^3}}$. Here $2^2$ is missing: $\frac{10\sqrt[5]{4}}{2} = 5\sqrt[5]{4}$.

## Two terms: the conjugate

What about $\frac{1}{\sqrt 5 - \sqrt 3}$? Multiplying by the same again gives a square, and then the double product still has a root in it. You need something that kills both roots at once. You know it already: $(a - b)(a + b) = a^2 - b^2$.

The **conjugate** of $\sqrt 5 - \sqrt 3$ is $\sqrt 5 + \sqrt 3$. Only the sign in the middle changes.

![A square with side a and a small square with side b cut out of its corner. The rest is rearranged into a rectangle with the sides a plus b and a minus b.](/figures/conjugate.svg)

**Example 6.** 

$$
\frac{1}{\sqrt 5 - \sqrt 3} = \frac{\sqrt 5 + \sqrt 3}{(\sqrt 5)^2 - (\sqrt 3)^2} = \frac{\sqrt 5 + \sqrt 3}{2}
$$

**Example 7.** $\frac{6}{3 + \sqrt 3} = \frac{6(3 - \sqrt 3)}{9 - 3} = 3 - \sqrt 3$. Don't multiply out the 6 upstairs too early. Here, it cancels beautifully with the 6 downstairs.

**Example 8.** Roots on both floors: $\frac{\sqrt 3 + \sqrt 2}{\sqrt 3 - \sqrt 2} = \frac{(\sqrt 3 + \sqrt 2)^2}{1} = 5 + 2\sqrt 6$.

**Example 9.** A number in front of a root has to be squared with it: $\frac{11}{2\sqrt 3 - 1} = \frac{11(2\sqrt 3 + 1)}{12 - 1} = 2\sqrt 3 + 1$. It's $(2\sqrt 3)^2 = 4 \cdot 3$. Writing 6 there is the most common mistake in this whole topic.

| Denominator | Multiply top and bottom by |
| --- | --- |
| $\sqrt b$ | $\sqrt b$ |
| $c\sqrt b$ | $\sqrt b$ |
| $\sqrt[n]{b^m}$ | $\sqrt[n]{b^{n - m}}$ |
| $\sqrt a + \sqrt b$ | $\sqrt a - \sqrt b$ |
| $a - \sqrt b$ | $a + \sqrt b$ |

## Sometimes you want the opposite

**Example 10.** How big is $\sqrt{1001} - \sqrt{1000}$? Put it over 1, and rationalize the **numerator**: $\frac{1001 - 1000}{\sqrt{1001} + \sqrt{1000}} = \frac{1}{63.26} \approx 0.0158$. Now there isn't any subtraction of two nearly equal numbers left. So the same trick works upstairs, too, and you'll be glad to have it when you meet limits.

**Example 11.** Three terms downstairs? Put two of them together, and do it twice. $\frac{1}{1 + \sqrt 2 + \sqrt 3}$: treat $1 + \sqrt 2$ as one block. Multiply by $(1 + \sqrt 2) - \sqrt 3$, and the denominator becomes $(1 + \sqrt 2)^2 - 3 = 2\sqrt 2$. Now only one root's left, and you know what to do with that: $\frac{\sqrt 2 + 2 - \sqrt 6}{4}$.

## Your turn

**What's $\frac{1}{\sqrt 5}$ with a rational denominator?** $\frac{\sqrt 5}{5}$.

**By what do you multiply $\frac{1}{\sqrt[3]{5}}$?** By $\frac{\sqrt[3]{25}}{\sqrt[3]{25}}$, because $5 \cdot 25 = 5^3$.

**What's the conjugate of $4 - \sqrt 7$?** $4 + \sqrt 7$. Their product's $16 - 7 = 9$.

**Why does the value of the fraction stay the same?** Because you multiply the top and the bottom by the same thing, and that's multiplying by 1.

**What's $(3\sqrt 2)^2$?** 18. The 3 gets squared as well.

## What to take away

Multiply by a 1 in disguise: the root itself, the missing power, or the conjugate. Then the denominator's rational, and equal numbers look equal.
