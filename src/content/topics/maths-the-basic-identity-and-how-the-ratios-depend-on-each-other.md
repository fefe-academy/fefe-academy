---
title: "The Basic Identity and How the Ratios Depend on Each Other"
level: 3
subject: maths
unit: "F"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "If you know just one of sine, cosine and tangent, you know all three. Two short identities are enough, and one of them is simply Pythagoras."
---
Somebody measured an angle and wrote down only its sine, 0.6. The protractor's gone, and the calculator's battery is dead. Can you still find the cosine and the tangent? Yes, exactly, and in two lines. Sine, cosine and tangent aren't three separate things. They're three views of one triangle.

## Where it comes from

Draw a right triangle with the hypotenuse 1. Then the opposite side's $\sin\alpha$, and the adjacent side's $\cos\alpha$. And Pythagoras says:

$$
\sin^2\alpha + \cos^2\alpha = 1
$$

![A right triangle with the hypotenuse 1. Its legs are labeled sine alpha and cosine alpha, and their squares are drawn on them.](/figures/unitident.svg)

It's written $\sin^2\alpha$, and it means $(\sin\alpha)^2$. This isn't a formula that you have to believe. It's the most famous theorem of all in a new coat. It's called the **basic identity**.

The second one comes straight from the definition:

$$
\tan\alpha = \frac{\sin\alpha}{\cos\alpha}
$$

And if you divide the basic identity by $\cos^2\alpha$, you get a third one:

$$
1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}
$$

## From one to all three

**Example 1.** $\sin\alpha = 0.6$, and $\alpha$ is an acute angle. $\cos\alpha = \sqrt{1 - 0.36} = 0.8$, $\tan\alpha = \frac{0.6}{0.8} = 0.75$.

**Example 2.** $\cos\alpha = \frac 13$. $\sin\alpha = \sqrt{1 - \frac 19} = \sqrt{\frac 89} = \frac{2\sqrt 2}{3}$, and $\tan\alpha = 2\sqrt 2$. Keep the roots. They're exact.

**Example 3.** $\tan\alpha = \frac 34$. With the third identity: $\frac{1}{\cos^2\alpha} = 1 + \frac{9}{16} = \frac{25}{16}$, so $\cos\alpha = \frac 45$ and $\sin\alpha = \frac 35$.

But there's an easier way: **draw a triangle**. The opposite side's 3, the adjacent one's 4, so the hypotenuse is 5. Read off everything. The identities are good for proofs, and a little sketch is good for numbers.

**Example 4.** $\tan\alpha = 2$. Triangle with the legs 2 and 1, hypotenuse $\sqrt 5$: $\sin\alpha = \frac{2}{\sqrt 5} = \frac{2\sqrt 5}{5}$, $\cos\alpha = \frac{\sqrt 5}{5}$.

| Given | Then |
| --- | --- |
| sin | $\cos = \sqrt{1 - \sin^2}$, $\tan = \frac{\sin}{\cos}$ |
| cos | $\sin = \sqrt{1 - \cos^2}$, $\tan = \frac{\sin}{\cos}$ |
| tan | $\cos = \frac{1}{\sqrt{1 + \tan^2}}$, $\sin = \tan \cdot \cos$ |

## The sign

The root has two values, plus and minus. For acute angles, it's always plus. For larger ones, the quadrant decides.

**Example 5.** $\sin\alpha = \frac{5}{13}$ and $90° < \alpha < 180°$. $\cos\alpha = \pm\frac{12}{13}$. In the second quadrant, cosines are negative, so $-\frac{12}{13}$, and $\tan\alpha = -\frac{5}{12}$.

Can an angle have $\sin\alpha = 0.7$ and $\cos\alpha = 0.7$? $0.49 + 0.49 = 0.98$. Not quite. And $\sin\alpha = 1.2$? Never. $1.44$ is already too much. Sine and cosine always lie between $-1$ and 1.

## Proving and simplifying

An **identity** is true for every angle. To prove one, start with the more complicated side, and work until the other side appears. It usually helps to write everything with sine and cosine.

**Example 6.** $\tan\alpha \cdot \cos\alpha = \frac{\sin\alpha}{\cos\alpha} \cdot \cos\alpha = \sin\alpha$. One line.

**Example 7.** $(\sin\alpha + \cos\alpha)^2 = \sin^2\alpha + 2\sin\alpha\cos\alpha + \cos^2\alpha = 1 + 2\sin\alpha\cos\alpha$. Look for $\sin^2 + \cos^2$ everywhere. It's a 1 in disguise.

**Example 8.** Show that $\frac{\cos^2\alpha}{1 - \sin\alpha} = 1 + \sin\alpha$. On top, there's $1 - \sin^2\alpha = (1 - \sin\alpha)(1 + \sin\alpha)$. Cancel, and it's done. Difference of squares, once again.

**Example 9.** Simplify $\frac{1}{\cos\alpha} - \sin\alpha\tan\alpha = \frac{1 - \sin^2\alpha}{\cos\alpha} = \cos\alpha$. What looked like three different functions is only one.

Before you try to prove something, test it with 30° or 45°. If the two sides are different there, you can save yourself the work. If they're equal, that isn't a proof yet, but it's a good sign.

**Example 10.** You can also use the identity to check a measurement. Somebody writes down $\sin\alpha = 0.64$ and $\cos\alpha = 0.77$. $0.4096 + 0.5929 = 1.0025$. That's close enough for rounded numbers. With 0.64 and 0.72, it'd be 0.93, and somebody would have to measure again.

## Your turn

**What's $\sin^2 17° + \cos^2 17°$?** 1. It's the same for every angle.

**$\cos\alpha = 0.28$, acute. What's $\sin\alpha$?** $\sqrt{1 - 0.0784} = 0.96$.

**How do you get the tangent from sine and cosine?** Divide: $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.

**Is $\sin^2\alpha$ the same as $\sin(\alpha^2)$?** No. It's the sine, squared.

**Can $\sin\alpha = 0.9$ and $\cos\alpha = 0.5$ belong to the same angle?** No, $0.81 + 0.25 = 1.06$.

## What to take away

sin²α + cos²α = 1 is Pythagoras with the hypotenuse 1, and tan α = sin α : cos α. One ratio, a small sketch and the right sign give you the other two.
