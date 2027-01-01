---
title: "Integration by Parts"
level: 5
subject: maths
unit: "F"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The product rule read backward. Choose well which part to differentiate, and integrals with logarithms, exponentials and sines give in."
---
There is no rule that says "the integral of a product is this or that", because in general there is none. But the product rule for derivatives, turned around, lets you exchange one integral for another. If the new one is easier, you win. If it is harder, you chose the parts badly, so start again the other way.

## Where does the formula come from?

$(uv)' = u'v + uv'$. Integrate both sides and isolate one of the integrals:

$$
\int u\,dv = uv - \int v\,du
$$

You split what is inside into two pieces. One is $u$, which you **differentiate** to find $du$. The other is $dv$, which includes the $dx$ and which you **integrate** to find $v$.

## How do you choose $u$?

Choose as $u$ whatever comes first in this list:

| Order | Type | Examples |
| --- | --- | --- |
| 1 | logarithms | $\ln x$ |
| 2 | inverse trigonometric | $\tan^{-1}x$, $\sin^{-1}x$ |
| 3 | powers of $x$ | $x$, $x^2$ |
| 4 | exponentials and sines | $e^x$, $\cos x$ |

The first ones become simpler when you differentiate them. The last ones are easy to integrate.

**Example 1.** $\displaystyle\int x\cos x\,dx$

$$
\begin{aligned} u &= x & dv &= \cos x\,dx \\ du &= dx & v &= \sin x \end{aligned}
$$

$$
= x\sin x - \int \sin x\,dx = x\sin x + \cos x + C
$$

If you had chosen $u = \cos x$, you would have obtained an integral with $x^2\sin x$, worse than the first.

## Can you integrate a single function this way?

Yes. Take $dv = dx$.

**Example 2.** $\displaystyle\int \ln x\,dx$. With $u = \ln x$ and $dv = dx$: $du = \frac{1}{x}dx$ and $v = x$.

$$
= x\ln x - \int x \times \frac{1}{x}\,dx = x\ln x - x + C
$$

The same trick gives the integrals of $\tan^{-1}x$ and $\sin^{-1}x$.

## What if you need it more than once?

**Example 3.** $\displaystyle\int x^2e^{-x}\,dx$. Each application lowers the power by one.

First, $u = x^2$ and $v = -e^{-x}$: $-x^2e^{-x} + \displaystyle\int 2xe^{-x}\,dx$. Then, $u = 2x$ and $v = -e^{-x}$: $-2xe^{-x} + \displaystyle\int 2e^{-x}\,dx = -2xe^{-x} - 2e^{-x}$. All together:

$$
= -(x^2 + 2x + 2)e^{-x} + C
$$

Keep the same kind of choice in every round. If you swap the roles in the second one, you undo the first and return to the start.

### What if the integral comes back?

**Example 4.** $I = \displaystyle\int e^x\sin x\,dx$. Neither factor ever becomes simpler. Apply the formula twice, with $u$ always the trigonometric function:

$$
I = e^x\sin x - \int e^x\cos x\,dx = e^x\sin x - \left(e^x\cos x + \int e^x\sin x\,dx\right) = e^x(\sin x - \cos x) - I
$$

The original integral has appeared on the right. Treat it as an unknown: $2I = e^x(\sin x - \cos x)$, so

$$
I = \frac{e^x(\sin x - \cos x)}{2} + C
$$

You found an integral without ever integrating it.

## How do you do it with limits?

$$
\int_a^b u\,dv = \left[uv\right]_a^b - \int_a^b v\,du
$$

**Example 5.** $\displaystyle\int_1^e x\ln x\,dx = \left[\frac{x^2}{2}\ln x\right]_1^e - \int_1^e\frac{x}{2}\,dx = \frac{e^2}{2} - \left[\frac{x^2}{4}\right]_1^e = \frac{e^2 + 1}{4} = 2.10$

### When isn't it the right method?

$\int xe^{x^2}\,dx$ looks like a product of the type "power times exponential", but it is immediate: $\frac{1}{2}e^{x^2}$. And $\int \frac{\ln x}{x}\,dx$ is $\frac{(\ln x)^2}{2}$. Look for a function next to its derivative before you try parts. Sometimes you need both methods: for $\int e^{\sqrt{x}}\,dx$, substitute $u = \sqrt{x}$ first, and the result, $\int 2ue^u\,du$, is solved by parts.

## Your turn

**What do you choose as $u$ in $\int x^3\ln x\,dx$?** The logarithm. Its derivative is $\frac{1}{x}$, which simplifies with the power, while its integral would complicate everything.

**Why isn't $\int f g\,dx = \int f\,dx \times \int g\,dx$?** Because the derivative of a product isn't the product of the derivatives. With $f = g = 1$ the left side is $x$ and the right side is $x^2$.

**How many times do you need the formula for $\int x^4e^x\,dx$?** Four times, since each application lowers the power by one.

**How do you solve an integral that comes back after two steps?** Give it a name, move it to the other side as in an ordinary equation, and divide.

**What should you check before you use integration by parts?** Whether one factor is the derivative of something in the other. In that case the integral is immediate or needs only a substitution.

## What to take away

Split the integrand into $u$, which you differentiate, and $dv$, which you integrate. Choose $u$ in this order: logarithm, inverse function, power, exponential or sine. Repeat for higher powers, always with the same choice. If the original integral comes back, solve for it. Before you begin, check that it isn't immediate.
