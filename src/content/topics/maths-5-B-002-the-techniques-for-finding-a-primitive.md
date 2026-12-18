---
title: "The Techniques for Finding a Primitive"
level: 5
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Most integrals are not obvious. And there are three standard techniques that between them find almost every primitive you will ever be asked for."
---
And finding an antiderivative is the reverse of differentiating, and like any reverse process it needs more than one tool. And the **power rule** reversed handles most polynomials, and then **substitution** and **integration by parts** handle everything else that appears regularly.

And the reason these work is that they are the reversals of the chain rule and the product rule, which is exactly what you would expect.

## The power rule reversed

And the rule is that:

$$
\int x^n\, dx = \frac{x^{n+1}}{n+1} + C
$$

And it works for every $n$ except $-1$, and the reason for that exception is worth seeing. And if you apply the rule formally to $n = -1$ you get $\frac{x^0}{0}$, which is division by zero, and the actual answer is the logarithm.

### Worked calculation: a polynomial integral

And $\int (3x^2 - 4x + 5)\, dx$ is $\frac{3x^3}{3} - \frac{4x^2}{2} + 5x + C = x^3 - 2x^2 + 5x + C$. And the check is to differentiate: $3x^2 - 4x + 5$, which is the original.

## Substitution

And **substitution** is the reverse of the chain rule, and it is what you use when the integrand contains a function whose derivative also appears.

And the procedure is to spot the inner function, set it equal to $u$, replace $dx$ with $\frac{du}{u'}$, integrate, and then substitute back.

### Worked calculation: a substitution

And you want $\int 2x(x^2 + 1)^4\, dx$. And the inner function is $u = x^2 + 1$, and its derivative is $du = 2x\, dx$, which is exactly the other factor. And so:

$$
\int (x^2 + 1)^4 \cdot 2x\, dx = \int u^4\, du = \frac{u^5}{5} + C = \frac{(x^2 + 1)^5}{5} + C
$$

And the check is to differentiate, and the chain rule brings the $2x$ back exactly where it started.

And sometimes the substitution needs a small adjustment. And $\int \frac{2x}{x^2 + 1}\, dx$ has the same shape, and with $u = x^2 + 1$ it becomes $\int \frac{1}{u}\, du = \ln|u| + C = \ln(x^2 + 1) + C$.

## Integration by parts

And **integration by parts** is the reverse of the product rule, and it is what you use when one factor can be differentiated easily and the other can be integrated easily, and substitution is not working.

And the formula is:

$$
\int u\, dv = uv - \int v\, du
$$

And the reason it works is that you start from the product rule, $d(uv) = u\, dv + v\, du$, and rearrange.

And the choice of which factor to call $u$ is the skill. And the standard advice is to call $u$ the factor that gets simpler when you differentiate it, and $dv$ the factor that gets simpler when you integrate it, and the usual list of candidates for $u$ in order is: a power of $x$, a logarithm, an exponential, a sine or cosine, and anything else.

### Worked calculation: integration by parts

And you want $\int x e^x\, dx$. And $u = x$ and $dv = e^x\, dx$, so $du = dx$ and $v = e^x$. And then:

$$
\int x e^x\, dx = x e^x - \int e^x\, dx = x e^x - e^x + C = e^x(x - 1) + C
$$

And the check is to differentiate: $\frac{d}{dx}[e^x(x-1)] = e^x(x-1) + e^x = xe^x$, which is the original.

### Worked calculation: the classic case

And you want $\int x\cos x\, dx$. And $u = x$ and $dv = \cos x\, dx$, so $du = dx$ and $v = \sin x$. And:

$$
\int x\cos x\, dx = x\sin x - \int \sin x\, dx = x\sin x + \cos x + C
$$

And the check is $\frac{d}{dx}(x\sin x + \cos x) = \sin x + x\cos x - \sin x = x\cos x$, which is right.

## A worked example of each technique

And it is worth seeing all three applied to one integral, because the choice between them is the skill.

And consider $\int x^2 e^x\, dx$. And the power rule alone does not reach it, because of the exponential. And substitution does not reach it either, because there is no inner function to set. And so integration by parts with $u = x^2$ and $dv = e^x\, dx$ gives:

$$
\int x^2 e^x\, dx = x^2 e^x - \int 2x e^x\, dx = x^2 e^x - 2\left(x e^x - e^x\right) + C = e^x(x^2 - 2x + 2) + C
$$

And the check is to differentiate, and $e^x(x^2 - 2x + 2) + e^x(2x - 2) = e^x x^2$, which is the original integrand.

And notice that the second integral also needed integration by parts, and that a single application is often not enough.

### Worked calculation: choosing between them

And consider $\int x\sqrt{x^2 + 1}\, dx$. And the power rule does not apply because of the root. And integration by parts would work but is clumsy. And substitution is right, because the inner function $x^2 + 1$ has derivative $2x$, and:

$$
\int x\sqrt{x^2+1}\, dx = \frac{1}{2}\int u^{1/2}\, du = \frac{1}{2} \cdot \frac{u^{3/2}}{3/2} + C = \frac{1}{3}(x^2+1)^{3/2} + C
$$

And the rule of thumb that works is this: if you can see an inner function whose derivative appears as a factor outside, substitute, and if you cannot, and one factor is a polynomial, integrate by parts.

## The choices that catch people out

And there are two mistakes that account for most of the wrong answers.

And the first is forgetting the constant. And $\int 2x\, dx$ is $x^2 + C$ and not $x^2$, and in a definite integral the constant cancels anyway, which is why it does no harm there.

And the second is the coefficient in a substitution. And when you substitute $u = x^2 + 1$ you must also replace $dx$, and getting that wrong loses a factor of $2x$ and the answer does not check.

## Where the sciences need these

And the techniques are not decoration, they are how the physical integrals get done. And the work done in stretching a spring is $\int kx\, dx$, and the energy stored is $\int_0^x kx'\, dx'$. And the charge on a capacitor is $\int \frac{V}{R} e^{-t/RC}\, dt$, and that is a substitution. And the mass of a thin rod, and the moment of inertia of a disk, are both integrals where by parts or by substitution is what makes them manageable.

And in chemistry the concentration of a product in a reversible reaction needs both techniques in the same integral, because the rate is a difference of two products and one of them wants a substitution and the other wants by parts.

And in engineering the volume of a tapered column and the drag force on an aircraft wing are both integrals that come straight out of a physical model once you have integrated them, and the numbers you get from them are what size the structure.

## Your turn

**Find $\int 5x^4\, dx$.** It is $\frac{5x^5}{5} + C = x^5 + C$.

**Find $\int x(x^2 + 3)^3\, dx$.** With $u = x^2 + 3$ and $du = 2x\, dx$, it is $\frac{1}{2} \int u^3\, du = \frac{u^4}{8} + C = \frac{(x^2+3)^4}{8} + C$.

**Find $\int x e^{2x}\, dx$.** By parts with $u = x$ and $dv = e^{2x}\, dx$, so $v = \frac{e^{2x}}{2}$, it is $\frac{x e^{2x}}{2} - \frac{e^{2x}}{4} + C$.

**Why does the power rule not work for $n = -1$?** Because it would give $\frac{x^0}{0}$, and the antiderivative of $\frac{1}{x}$ is the logarithm instead.

**What is wrong with writing $\int 2x\, dx = x^2$?** It omits the constant of integration, and while the constant cancels in a definite integral it matters for an indefinite one.

## What to take away

Most primitives come from the power rule reversed, from a substitution that removes a chain rule, or from integration by parts, which reverses the product rule. And choosing which factor is $u$ in integration by parts is the skill that decides whether it works. And every answer should be checked by differentiating, because that catches the lost constants and the lost factors of 2.
