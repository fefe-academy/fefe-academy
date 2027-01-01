---
title: "Adding and Simplifying Square Roots"
level: 2
subject: maths
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "√2 plus √8 isn't √10. Learn to pull numbers out of roots, collect what belongs together, and clear the root from a denominator."
---
What's $\sqrt{2} + \sqrt{8}$? If you said $\sqrt{10}$, you're in very good company, and you're wrong. It's $\sqrt{18}$. That sounds like a bad joke, since 2 and 8 have never made 18. But in fifteen minutes, you'll look at it and think that nothing could be more natural.

## Pulling a number out of the root

Roots can be split over a product. So if there's a **square** hiding inside, let it out:

$$
\sqrt{8} = \sqrt{4 \cdot 2} = \sqrt{4} \cdot \sqrt{2} = 2\sqrt{2}
$$

Look for the **greatest square** that divides the number: 4, 9, 16, 25, 36, 49…

**Example 1.** $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.

If you only see the 9, that's fine too. $\sqrt{72} = 3\sqrt{8} = 3 \cdot 2\sqrt{2} = 6\sqrt{2}$. It just takes one more step. And if you can't see anything, break it into primes. Each pair sends one of them outside: $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$, so a 2 and a 3 come out, and a 2 stays in.

**Example 2.** $\sqrt{180} = \sqrt{2^2 \cdot 3^2 \cdot 5} = 6\sqrt{5}$.

You can go back in as well. $5\sqrt{3} = \sqrt{25 \cdot 3} = \sqrt{75}$. That's handy for comparing: is $5\sqrt{3}$ bigger than $6\sqrt{2}$? $75$ against $72$, so yes.

![Two squares on a grid. The small tilted square has area 2 and side root 2. The larger tilted square has area 8, and its side is made of two of the small sides, so root 8 is 2 root 2. Three of those sides in a row make root 18.](/figures/rootsquares.svg)

## Adding roots

Three apples and two apples are five apples. Three apples and two pears are three apples and two pears. Roots work the same way:

$$
3\sqrt{2} + 2\sqrt{2} = 5\sqrt{2} \qquad\qquad 3\sqrt{2} + 2\sqrt{5} \text{ stays as it is}
$$

So to add roots, **simplify first**, and then collect what's got the same root.

**Example 3.** Now the joke from the beginning: $\sqrt{2} + \sqrt{8} = \sqrt{2} + 2\sqrt{2} = 3\sqrt{2}$, and $3\sqrt{2} = \sqrt{9 \cdot 2} = \sqrt{18}$. The picture shows you why. Put one side and then two more in a row, and there are three.

**Example 4.**

$$
\sqrt{50} - \sqrt{18} + 4\sqrt{2} = 5\sqrt{2} - 3\sqrt{2} + 4\sqrt{2} = 6\sqrt{2}
$$

**Example 5.** Two families:

$$
2\sqrt{27} + \sqrt{20} - \sqrt{75} + 3\sqrt{45} = 6\sqrt{3} + 2\sqrt{5} - 5\sqrt{3} + 9\sqrt{5} = \sqrt{3} + 11\sqrt{5}
$$

And there it stops. $\sqrt{3}$ and $\sqrt{5}$ don't have anything to say to each other.

## Multiplying

This is easier than adding, because anything goes with anything: numbers with numbers, roots with roots.

**Example 6.** $3\sqrt{6} \cdot 2\sqrt{3} = 6\sqrt{18} = 6 \cdot 3\sqrt{2} = 18\sqrt{2}$.

**Example 7.** With parentheses, multiply each by each:

$$
(1 + \sqrt{2})(3 - \sqrt{2}) = 3 - \sqrt{2} + 3\sqrt{2} - 2 = 1 + 2\sqrt{2}
$$

And a lovely one: $(\sqrt{5} + 2)(\sqrt{5} - 2) = 5 - 4 = 1$. The roots have vanished. Remember that one, it'll be useful later.

## No roots in the basement

What's $\frac{1}{\sqrt{2}}$? Before calculators, somebody would have had to divide 1 by 1.41421…, and that was nobody's idea of a nice afternoon. So they multiplied the top and the bottom by $\sqrt{2}$:

$$
\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \frac{\sqrt{2}}{2}
$$

That's called **rationalizing the denominator**. Now it's just half of 1.414, which is 0.707.

**Example 8.** $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.

Today a calculator doesn't care. But it's still how answers are written, because only in the same form can you see whether two people have got the same one.

## Exact or rounded?

$6\sqrt{2}$ is **exact**. 8.485 is only close to it. Keep the roots while you're calculating, and press the button at the end. Then you round once, and nothing piles up.

| Simplify | Greatest square | Result |
| --- | --- | --- |
| $\sqrt{12}$ | 4 | $2\sqrt{3}$ |
| $\sqrt{45}$ | 9 | $3\sqrt{5}$ |
| $\sqrt{98}$ | 49 | $7\sqrt{2}$ |
| $\sqrt{200}$ | 100 | $10\sqrt{2}$ |
| $\sqrt{30}$ | none | stays $\sqrt{30}$ |

**Example 9.** A square garden has an area of 50 m², and the one next to it has 32 m². How long is the fence along both of them? $\sqrt{50} + \sqrt{32} = 5\sqrt{2} + 4\sqrt{2} = 9\sqrt{2} \approx 12.7$ m. It's certainly not $\sqrt{82} \approx 9.1$ m.

## Your turn

**Simplify √48.** 4√3, because 48 = 16 · 3.

**What's 7√5 − 2√5?** 5√5. It's the same root, so subtract the numbers in front.

**Can √3 + √7 be simplified?** No. The two roots are different, and neither of them has a square inside. It certainly isn't √10.

**What's √6 · √24?** √144 = 12. Under one root, they make a perfect square.

**Write 10/√5 without a root below.** 2√5. Multiply top and bottom by √5: 10√5/5.

## What to take away

Take the greatest square out of the root first. Then add only what has the same root, as with apples and pears. Multiply numbers with numbers and roots with roots. Clear a root from the denominator by multiplying the top and the bottom by it.
