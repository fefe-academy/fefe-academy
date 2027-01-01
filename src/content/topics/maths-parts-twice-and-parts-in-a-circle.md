---
title: "Parts Twice and Parts in a Circle"
level: 5
subject: maths
unit: "F"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some products need integration by parts twice, and with others you end up at the same integral again. Learn to organize the work in a table and to solve for the unknown integral."
---
You walk around a lake, and after an hour you're standing at the same bench where you started. Was it all for nothing? Not if you were looking for the length of the path. With some integrals, the same thing happens: after two rounds of hard work, the original integral's back. It looks like a defeat, and it's actually the victory, because now you've got an equation.

## The formula once more

$$
\int u\,dv = u\,v - \int v\,du
$$

Choose as $u$ whatever gets **simpler** when you differentiate, and as $dv$ whatever you can **integrate** easily. An order that nearly always works for $u$: logarithms and arc functions first, then powers of $x$, then sines, cosines and exponentials.

**Example 1.** $\displaystyle\int x\cos3x\,dx$: $u = x$, $dv = \cos3x\,dx$, $v = \frac13\sin3x$: $\frac x3\sin3x - \frac13\int\sin3x\,dx = \frac x3\sin3x + \frac19\cos3x + C$.

**Example 2.** $\displaystyle\int\ln x\,dx$: there's a second factor that you can't see, the 1. $u = \ln x$, $dv = dx$: $x\ln x - x + C$. In the same way: $\displaystyle\int\arctan x\,dx = x\arctan x - \frac12\ln(1 + x^2) + C$.

## Twice in a row

**Example 3.** $\displaystyle\int x^2e^x\,dx$. First round: $u = x^2$: $x^2e^x - 2\int xe^x\,dx$. Second round: $u = x$: $xe^x - e^x$. Altogether: $(x^2 - 2x + 2)e^x + C$.

Each round makes the power smaller by one. So for $x^3$, you need three.

**As a table.** On the left, differentiate until it's zero. On the right, integrate. Multiply diagonally, with the signs $+, -, +, -$:

| Sign | Differentiate | Integrate |
| --- | --- | --- |
| $+$ | $x^3$ | $e^{2x}$ |
| $-$ | $3x^2$ | $\frac12e^{2x}$ |
| $+$ | $6x$ | $\frac14e^{2x}$ |
| $-$ | $6$ | $\frac18e^{2x}$ |
| | $0$ | $\frac1{16}e^{2x}$ |

**Example 4.** $\displaystyle\int x^3e^{2x}\,dx = e^{2x}\left(\frac{x^3}2 - \frac{3x^2}4 + \frac{3x}4 - \frac38\right) + C$. Three rounds in one table, and no sign gets lost.

![A table with two columns. Diagonal arrows go from each entry on the left to the next lower entry on the right, with alternating plus and minus signs.](/figures/diagtable.svg)

**Example 5.** $\displaystyle\int(x^2 + 1)\sin x\,dx$: the table gives $-(x^2 + 1)\cos x + 2x\sin x + 2\cos x + C = (1 - x^2)\cos x + 2x\sin x + C$.

The table only works if the left side ends at zero, so with a polynomial. With a logarithm, you've got to do it in the normal way.

**Example 6.** $\displaystyle\int x^2\ln x\,dx$: here the logarithm's $u$: $\frac{x^3}3\ln x - \int\frac{x^2}3\,dx = \frac{x^3}3\ln x - \frac{x^3}9 + C$.

**Example 7.** $\displaystyle\int\ln^2x\,dx$: $u = \ln^2x$: $x\ln^2x - 2\int\ln x\,dx = x\ln^2x - 2x\ln x + 2x + C$.

## In a circle

**Example 8.** $I = \displaystyle\int e^x\sin x\,dx$. Neither of the two gets simpler. Do it anyway.

Round one, $u = \sin x$, $dv = e^x\,dx$: $I = e^x\sin x - \int e^x\cos x\,dx$.

Round two, $u = \cos x$, $dv = e^x\,dx$: $\int e^x\cos x\,dx = e^x\cos x + \int e^x\sin x\,dx = e^x\cos x + I$.

Put it together: $I = e^x\sin x - e^x\cos x - I$. It's an equation with one unknown! $2I = e^x(\sin x - \cos x)$, so

$$
\int e^x\sin x\,dx = \frac{e^x(\sin x - \cos x)}2 + C
$$

![A round path about a lake with a bench. At the bench, the integral I appears at the start and again, with a minus sign, after one round.](/figures/benchlake.svg)

**In both rounds, choose the same kind for $u$.** If you take the sine first and then the exponential, you undo everything you've just done and get $I = I$. True, but not helpful.

**Example 9.** $I = \displaystyle\int e^{2x}\cos3x\,dx$. $u = \cos3x$: $I = \frac12e^{2x}\cos3x + \frac32\int e^{2x}\sin3x\,dx$; then $\int e^{2x}\sin3x\,dx = \frac12e^{2x}\sin3x - \frac32I$. So $I\left(1 + \frac94\right) = e^{2x}\left(\frac12\cos3x + \frac34\sin3x\right)$: $I = \dfrac{e^{2x}(2\cos3x + 3\sin3x)}{13} + C$. The 13 is $2^2 + 3^2$, and that's always so.

**Example 10.** $\displaystyle\int\cos(\ln x)\,dx$: $u = \cos(\ln x)$, $dv = dx$: $x\cos(\ln x) + \int\sin(\ln x)\,dx$, and once more: $\frac x2\left(\cos(\ln x) + \sin(\ln x)\right) + C$.

## With limits

$$
\int_a^bu\,dv = \Big[uv\Big]_a^b - \int_a^bv\,du
$$

**Example 11.** $\displaystyle\int_0^\pi x\sin x\,dx = \left[-x\cos x\right]_0^\pi + \int_0^\pi\cos x\,dx = \pi + 0 = \pi$.

**Example 12.** Combined: $\displaystyle\int e^{\sqrt x}\,dx$. First substitute $t = \sqrt x$: $\int2te^t\,dt$. Then parts: $2(t - 1)e^t = 2(\sqrt x - 1)e^{\sqrt x} + C$. Neither of the two methods could have done it alone.

## Your turn

**In $\int x^2 \ln x \, dx$, what do you take as $u$?** The logarithm, because its derivative is simpler.

**How many rounds does $\int x^4 \sin x \, dx$ need?** Four. Each round lowers the power by one.

**The original integral comes back with a minus sign. What do you do?** Call it $I$, bring it to the other side and solve the equation.

**What happens if you switch the kind of $u$ in the second round?** You undo the first round and end up with $I = I$.

**How can you integrate a single function such as $\ln x$ by parts?** Use 1 as the second factor, so $dv = dx$.

## What to take away

Let u be what gets simpler. Use a table for a polynomial times an exponential or a sine, and when the integral comes back, solve for it.
