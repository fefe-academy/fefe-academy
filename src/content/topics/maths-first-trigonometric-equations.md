---
title: "First Trigonometric Equations"
level: 3
subject: maths
unit: "F"
order: 13
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When is the sine equal to one half? Infinitely often. Learn to find all the solutions, first in one turn, then in all of them."
---
The water in a harbor rises and falls. At $t$ hours after midnight, its depth is $5 + 2\sin(30° \cdot t)$ meters. A boat needs 6 m of water. When can it get in? You have to solve $\sin(30° \cdot t) = 0.5$. Your calculator shows you one answer. The captain knows that there are more, because the tide comes back.

## Three steps

1. Get the sine, cosine or tangent **alone** on one side.
2. Find **both angles** in one turn: the one from the calculator and its twin.
3. Add **full turns** for all the others.

| Equation | In one turn | All solutions |
| --- | --- | --- |
| $\sin x = a$ | $\alpha$ and $180° - \alpha$ | $+ 360° \cdot k$ |
| $\cos x = a$ | $\alpha$ and $-\alpha$ | $+ 360° \cdot k$ |
| $\tan x = a$ | $\alpha$ | $+ 180° \cdot k$ |

Here, $k$ is any whole number, a negative one, too.

**Example 1.** $2\sin x - 1 = 0$: $\sin x = \frac 12$. $x = 30° + 360° k$ or $x = 150° + 360° k$.

![The sine curve over two turns with a horizontal line at one half. It crosses the curve at 30, 150, 390 and 510 degrees.](/figures/sinehalf.svg)

**Example 2.** $\cos x = -\frac{\sqrt 2}{2}$: $x = \pm 135° + 360° k$. In one turn: 135° and 225°.

**Example 3.** $\tan x = \sqrt 3$: $x = 60° + 180° k$. In one turn: 60° and 240°.

**Example 4.** $3\sin x = 4$: $\sin x = 1.33$. There's **no** solution. A sine's never above 1, so look before you type.

## With something inside

**Example 5.** $\sin(30° \cdot t) = 0.5$. The inside is 30° or 150° or those plus full turns. Divide everything by 30°: $t = 1 + 12k$ or $t = 5 + 12k$. So the boat can get in from 1:00 to 5:00, and again from 13:00 to 17:00. Between those times, the sine's above one half.

**Example 6.** $\cos(2x) = 0$ in one turn. $2x = 90° + 180° k$. So $x = 45° + 90° k$: 45°, 135°, 225°, 315°. Four solutions! The 2 makes the curve twice as fast, so it passes zero twice as often. Divide the **full turns**, too. If you forget that, you'll lose half of the solutions.

## Like a quadratic

**Example 7.** $2\cos^2 x - 3\cos x + 1 = 0$. Let $t = \cos x$: $2t^2 - 3t + 1 = 0$, $t = 1$ or $t = \frac 12$. So $x = 0°$, or $x = 60°$ and $300°$.

**Example 8.** $\sin^2 x = \sin x$. Don't divide by $\sin x$! It could be zero, and then you'd throw away solutions. Bring it over and factor: $\sin x(\sin x - 1) = 0$. So $\sin x = 0$: 0°, 180°. Or $\sin x = 1$: 90°.

**Example 9.** Two different functions: use the basic identity to get only one. $2\sin^2 x + \cos x = 1$: $2(1 - \cos^2 x) + \cos x = 1$, so $2t^2 - t - 1 = 0$, $t = 1$ or $t = -\frac 12$: $x = 0°, 120°, 240°$.

**Example 10.** $\sin x = \cos x$. Divide by $\cos x$. Here, that's allowed, because if $\cos x$ were 0, then $\sin x$ would be $\pm 1$, and they wouldn't be equal. $\tan x = 1$: 45° and 225°.

## Check with the curve

Draw a quick sketch of the curve with a horizontal line. Count how often they meet in one turn. Usually it's twice. For $\pm 1$, it's only once, and for more than 1, it never happens. Then you know how many solutions you have to find, and you'll notice when one's missing.

In all of these, be careful with the unit. If the problem says $0 \le x < 2\pi$, the answers should be in radians: $\frac{\pi}{6}$ and $\frac{5\pi}{6}$ instead of 30° and 150°.

**Example 11.** What if the two angles aren't nice? $5\cos x = 2$: $\cos x = 0.4$, and the calculator says 66.4°. The twin's $360° - 66.4° = 293.6°$. Write down both, and keep a few more digits in the calculator if you have to go on with them.

**Example 12.** When you've squared something, or used $\sin^2 x = 1 - \cos^2 x$ with a root, you have to check at the end. Take $\sin x + \cos x = 1$. Square it: $1 + 2\sin x\cos x = 1$, so $\sin x\cos x = 0$, and the candidates are 0°, 90°, 180° and 270°. Put them in: 0° gives $0 + 1$, right. 90° gives $1 + 0$, right. 180° gives $-1$, wrong, and so does 270°. Squaring has let in two strangers, just as it does with roots.

So every trigonometric equation has two parts. The first one's ordinary algebra: you isolate, you substitute, you factor. At its end, there's something like $\sin x = a$. The second part happens on the circle: which points have this height? If you keep the two parts separate, you'll always know where you are. Most people who get lost try to do both at once, and then they write things like $\sin = \frac 12$, without any angle. A sine without an angle is like a square root without a number under it. It doesn't mean anything.

## Your turn

**How many solutions does $\sin x = 0.3$ have from 0° to 360°?** Two: 17.5° and 162.5°.

**Why does $\cos x = 1.5$ have no solution?** Because a cosine always lies between $-1$ and 1.

**What's added to get all the solutions of $\tan x = 2$?** Multiples of 180°.

**Solve $\sin x = -1$ in one turn.** Only 270°.

**Why shouldn't you divide $\sin x \cos x = \sin x$ by $\sin x$?** You'd lose the solutions with $\sin x = 0$.

## What to take away

Isolate, find both angles, add full turns. Squares turn into a quadratic with t, and you factor instead of dividing by something that could be zero.
