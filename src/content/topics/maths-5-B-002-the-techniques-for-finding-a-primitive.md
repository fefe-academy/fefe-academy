---
title: "Techniques for Finding an Antiderivative"
level: 5
subject: maths
unit: "E"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Most integrals are not obvious. Three standard techniques between them take care of a large share of the ones you will meet."
---
What tools do you need to find an antiderivative? An **antiderivative**
of a function, also called a **primitive**, is a function whose
derivative is the one you started with, so finding it is the reverse of
differentiating. The **power rule** run backward takes care of
polynomials, and **substitution** and **integration by parts** take care
of many of the others.

Each technique comes from a rule for derivatives. Substitution is the
chain rule run backward, and integration by parts is the product rule
run backward.

## How do you reverse the power rule?

The rule is:

$$
\int x^n\, dx = \frac{x^{n+1}}{n+1} + C
$$

It works for every $n$ except $-1$. If you try it with $n = -1$ you get
$\frac{x^0}{0}$, which is a division by zero. The antiderivative of
$\frac{1}{x}$ is $\ln|x|$ instead.

### How do you integrate a polynomial?

You integrate one term at a time:
$\int (3x^2 - 4x + 5)\, dx = \frac{3x^3}{3} - \frac{4x^2}{2} + 5x + C = x^3 - 2x^2 + 5x + C$.
To check it, differentiate the answer. You get $3x^2 - 4x + 5$, which is
what you started with.

## How does substitution work in integration?

You use **substitution** when the function you are integrating contains
an inner function, and the derivative of that inner function appears as
a factor.

You call the inner function $u$, replace $dx$ with $\frac{du}{u'}$,
integrate with respect to $u$, and then put the original expression
back.

### How do you integrate by substitution?

You want $\int 2x(x^2 + 1)^4\, dx$. The inner function is $u = x^2 + 1$.
Its derivative is $2x$, so $du = 2x\, dx$, which is exactly the other
factor.

$$
\int (x^2 + 1)^4 \cdot 2x\, dx = \int u^4\, du = \frac{u^5}{5} + C = \frac{(x^2 + 1)^5}{5} + C
$$

When you differentiate the answer, the chain rule brings the factor $2x$
back, so it checks.

The same idea works when the inner function is in a denominator. In
$\int \frac{2x}{x^2 + 1}\, dx$, setting $u = x^2 + 1$ gives
$\int \frac{1}{u}\, du = \ln|u| + C = \ln(x^2 + 1) + C$.

## How does integration by parts work?

You use **integration by parts** when you have a product in which one
factor gets simpler when you differentiate it and you know how to
integrate the other.

The formula is:

$$
\int u\, dv = uv - \int v\, du
$$

It comes from the product rule, $d(uv) = u\, dv + v\, du$. If you
integrate both sides and rearrange, you get the formula.

The skill lies in choosing which factor to call $u$. You want a $u$ that
gets simpler when you differentiate it and a $dv$ that you can
integrate. A common order of preference for $u$ is a logarithm first,
then an inverse trigonometric function, then a power of $x$, then a sine
or cosine, and last an exponential. In $\int x\ln x\, dx$, for example,
you have to choose $u = \ln x$, and the answer is
$\frac{x^2}{2}\ln x - \frac{x^2}{4} + C$.

### How do you integrate by parts?

You want $\int x e^x\, dx$. Choose $u = x$ and $dv = e^x\, dx$, so
$du = dx$ and $v = e^x$. Then:

$$
\int x e^x\, dx = x e^x - \int e^x\, dx = x e^x - e^x + C = e^x(x - 1) + C
$$

Differentiating gives $\frac{d}{dx}[e^x(x-1)] = e^x(x-1) + e^x = xe^x$,
which is the function you started with.

### How do you integrate x times a cosine?

You want $\int x\cos x\, dx$. Choose $u = x$ and $dv = \cos x\, dx$, so
$du = dx$ and $v = \sin x$. Then:

$$
\int x\cos x\, dx = x\sin x - \int \sin x\, dx = x\sin x + \cos x + C
$$

The check is
$\frac{d}{dx}(x\sin x + \cos x) = \sin x + x\cos x - \sin x = x\cos x$.

## What if one round is not enough?

Some integrals need the same technique twice.

Consider $\int x^2 e^x\, dx$. The power rule does not reach it because
of the exponential, and there is no inner function to substitute.
Integration by parts with $u = x^2$ and $dv = e^x\, dx$ gives:

$$
\int x^2 e^x\, dx = x^2 e^x - \int 2x e^x\, dx = x^2 e^x - 2\left(x e^x - e^x\right) + C = e^x(x^2 - 2x + 2) + C
$$

To check it, differentiate with the product rule:
$e^x(x^2 - 2x + 2) + e^x(2x - 2) = x^2 e^x$.

The second integral, $\int 2x e^x\, dx$, needed integration by parts as
well. Each round lowers the power of $x$ by one.

### How do you choose a technique?

Consider $\int x\sqrt{x^2 + 1}\, dx$. The power rule does not apply
directly because of the root. Substitution does, because the inner
function $x^2 + 1$ has the derivative $2x$, and the factor $x$ is half
of that:

$$
\int x\sqrt{x^2+1}\, dx = \frac{1}{2}\int u^{1/2}\, du = \frac{1}{2} \cdot \frac{u^{3/2}}{3/2} + C = \frac{1}{3}(x^2+1)^{3/2} + C
$$

A useful rule of thumb is to look for an inner function whose derivative
appears as a factor, apart from a constant. If you see one, substitute.
If you do not, and one of the factors is a polynomial or a logarithm,
try integration by parts.

## Which mistakes are easy to make?

Two mistakes are especially common.

The first is forgetting the constant. $\int 2x\, dx$ is $x^2 + C$, and
$x^2$ on its own is only one of the answers. In a definite integral the
constant cancels, so leaving it out does no harm there.

The second is losing a factor in a substitution. When you set
$u = x^2 + 1$ you also have to replace $dx$ with $\frac{du}{2x}$. If you
forget, the answer is wrong, and differentiating it will show you that.

## Where do the sciences need these?

In physics, the work done in stretching a spring by a distance $x$ is
$\int_0^x kx'\, dx' = \frac{1}{2}kx^2$, which is also the energy stored
in it. The moment of inertia of a uniform disk with a mass per unit area
of $\sigma$ is $\int_0^R r^2 \cdot 2\pi\sigma r\, dr = \frac{1}{2}MR^2$.
Both of those need only the power rule. The charge that reaches a
capacitor is $\int \frac{V}{R} e^{-t/RC}\, dt$, and that one takes a
substitution.

In chemistry, a first-order reaction has a rate proportional to the
concentration, $\frac{dc}{dt} = -kc$. If you bring everything with $c$
to one side, you get $\int \frac{dc}{c} = -\int k\, dt$. The left side
is a logarithm, and solving for $c$ gives an exponential decay. A
reversible first-order reaction takes a substitution first, and its
concentrations approach equilibrium exponentially.

In engineering, integrating the cross-sectional area of a tapered column
along its height gives its volume, and integrating the pressure over the
surface of a wing gives the lift.

## Your turn

**What is $\int 5x^4\, dx$?** Adding 1 to the exponent and dividing by
the new one gives $\frac{5x^5}{5} + C = x^5 + C$.

**What is $\int x(x^2 + 3)^3\, dx$?** With $u = x^2 + 3$ and
$du = 2x\, dx$, it is
$\frac{1}{2} \int u^3\, du = \frac{u^4}{8} + C = \frac{(x^2+3)^4}{8} + C$.

**What is $\int x e^{2x}\, dx$?** By parts with $u = x$ and
$v = \frac{e^{2x}}{2}$, it is
$\frac{x e^{2x}}{2} - \int \frac{e^{2x}}{2}\, dx = \frac{x e^{2x}}{2} - \frac{e^{2x}}{4} + C$.

**Why does the power rule for integrals not work for $n = -1$?** Because
it would mean dividing by zero. The antiderivative of $\frac{1}{x}$ is
$\ln|x|$ instead.

**What is missing from $\int 2x\, dx = x^2$?** The constant of
integration is missing. The answer is $x^2 + C$, because every function
of that form has the derivative $2x$.

## What to take away

Most of the antiderivatives you will meet come from the power rule run
backward, from a substitution, which reverses the chain rule, or from
integration by parts, which reverses the product rule. In integration by
parts, the choice of $u$ decides whether the new integral is easier than
the old one. Check every answer by differentiating it, because that
catches lost factors and wrong signs.
