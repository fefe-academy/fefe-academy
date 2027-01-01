---
title: "Antiderivatives: Running the Derivative Backward"
level: 4
subject: maths
unit: "J"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "You know the speed and want the position. You know the slope and want the curve. Learn to undo a derivative, and find out what the C is good for."
---
A film runs backward: the broken glass jumps up from the floor, the pieces find each other, and the water flows back in. Funny, and impossible. With derivatives, it's possible, at least nearly. Somebody gives you $2x$ and asks what it was before. "$x^2$", you say. "Or $x^2 + 7$?" That works as well. One piece of information was lost for good when it broke, and the letter $C$ is there to remind you of it.

## The definition

$F$ is an **antiderivative** of $f$ if $F' = f$. All of them together are the **indefinite integral**:

$$
\int f(x)\,dx = F(x) + C
$$

![Several parallel curves that differ only by their height. At the same x, all of them have the same slope.](/figures/shiftfam.svg)

Why a $C$? Because a constant disappears when you differentiate. So you can push the curve up and down, and its slope at every $x$ stays what it was. And there aren't any others: if $F' = G'$, then $(F - G)' = 0$, so $F - G$ is a constant.

## The table, read from right to left

| $f(x)$ | $\int f(x)\,dx$ |
| --- | --- |
| $x^n$, $n \ne -1$ | $\frac{x^{n + 1}}{n + 1}$ |
| $\frac 1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |
| $\frac{1}{1 + x^2}$ | $\arctan x$ |

For a power: **up by one, then divide by the new exponent**. And sums and constant factors can be taken apart, as before.

**Example 1.** $\int(6x^2 - 4x + 5)\,dx = 2x^3 - 2x^2 + 5x + C$. Check: $6x^2 - 4x + 5$. It only takes five seconds to check an integral, since you just have to differentiate. So there's no excuse.

**Example 2.** $\int\frac{1}{x^3}\,dx = \int x^{-3}\,dx = \frac{x^{-2}}{-2} = -\frac{1}{2x^2} + C$. And $\int\sqrt x\,dx = \frac{x^{3/2}}{3/2} = \frac 23x\sqrt x + C$.

**Example 3.** $\int\frac{x^2 + 3x - 2}{x}\,dx = \int\left(x + 3 - \frac 2x\right)dx = \frac{x^2}{2} + 3x - 2\ln|x| + C$. Divide first. There's no "quotient rule" for integrals, and no product rule, either.

**Example 4.** $\int(3\sin x + 2e^x)\,dx = -3\cos x + 2e^x + C$. The minus is now with the sine. Check with the derivative, every time.

## A little repair

**Example 5.** $\int\cos 3x\,dx$: try $\sin 3x$. Its derivative's $3\cos 3x$. Three times too much. So $\frac 13\sin 3x + C$. Guess, differentiate, repair. In general:

$$
\int f(ax + b)\,dx = \frac 1aF(ax + b) + C
$$

**Example 6.** $\int e^{-2x}\,dx = -\frac 12e^{-2x} + C$. $\int(4x - 1)^5\,dx = \frac{(4x - 1)^6}{24} + C$. $\int\frac{1}{2x + 7}\,dx = \frac 12\ln|2x + 7| + C$.

But **only** if the inside's a straight line. $\int e^{x^2}\,dx$ can't be repaired like that. It can't even be written with the functions that you know. 

**Example 7.** If the inner derivative happens to be there, you can read the chain rule backward: $\int 2x(x^2 + 1)^3\,dx = \frac{(x^2 + 1)^4}{4} + C$. And $\int\frac{2x}{x^2 + 1}\,dx = \ln(x^2 + 1) + C$: above, there's the derivative of what's below.

## Finding the C

**Example 8.** Find $f$ with $f'(x) = 3x^2 - 2$ and $f(2) = 5$. $f(x) = x^3 - 2x + C$: $8 - 4 + C = 5$: $C = 1$. One point is enough to choose one curve out of the whole family.

**Example 9.** $f''(x) = 6x$, $f'(1) = 5$, $f(0) = -1$. $f'(x) = 3x^2 + C_1$: $C_1 = 2$. $f(x) = x^3 + 2x + C_2$: $C_2 = -1$. Two steps back, two constants.

## Position from acceleration

**Example 10.** A stone is thrown upward at 15 m/s from a height of 20 m. $a = -9.8$. $v(t) = -9.8t + C$, $v(0) = 15$: $v = 15 - 9.8t$. $s(t) = 15t - 4.9t^2 + 20$. And there it is, the formula that you learned by heart in physics. It falls out of two antiderivatives. The $C$s are the initial speed and the initial height.

**Example 11.** It reaches the ground: $4.9t^2 - 15t - 20 = 0$: $t = 4.07$ s. 

**Example 12.** Water runs into a tank at $12 - 0.4t$ liters per minute. At the start, there are 30 L. $V(t) = 12t - 0.2t^2 + 30$. After 10 minutes: 130 L. Full at $t = 30$: 210 L. The flow's the derivative of the amount, so the amount is the antiderivative of the flow.

![On the left, the falling line of the inflow. On the right, the amount of water in the tank, which rises more and more slowly.](/figures/flowtank.svg)

**Example 13.** Before you integrate, rewrite. $\int\tan^2 x\,dx$ looks hopeless. But $\tan^2 x = \frac{1}{\cos^2 x} - 1$, and so the answer's $\tan x - x + C$. And $\int\sin^2 x\,dx$ with $\sin^2 x = \frac{1 - \cos 2x}{2}$: $\frac x2 - \frac{\sin 2x}{4} + C$. Half of integrating is changing clothes.

## Your turn

**What's an antiderivative of $x^4$?** $\frac{x^5}{5}$.

**Why do you write $+ C$?** Because all the functions that differ by a constant have the same derivative.

**What's $\int\frac 1x\,dx$?** $\ln|x| + C$.

**How do you check an antiderivative?** Differentiate it. The original function has to come out.

**What's $\int e^{5x}\,dx$?** $\frac 15e^{5x} + C$.

## What to take away

An antiderivative is a function whose derivative is the one you've got. For powers: up by one and divide. Repair the factor from a linear inside, don't forget the C, and check by differentiating.
