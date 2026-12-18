---
title: "The Techniques for Finding a Primitive"
level: 5
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Most integrals are not obvious. There are three standard techniques that between them find almost every primitive you will ever be asked for."
---
What tools do you need to find an antiderivative? Finding one is the reverse of differentiating, and like any reverse process it needs more than one tool: the **power rule** reversed handles most polynomials, and then **substitution** and **integration by parts** handle everything else that appears regularly.

The reason these work is that they are the reversals of the chain rule and the product rule, which is exactly what you would expect.

## How do you reverse the power rule?

The rule is that:

$$
\int x^n\, dx = \frac{x^{n+1}}{n+1} + C
$$

It works for every $n$ except $-1$, and the reason for that exception is worth seeing. If you apply the rule formally to $n = -1$ you get $\frac{x^0}{0}$, which is division by zero, and the actual answer is the logarithm.

### How do you work through a polynomial integral?

$\int (3x^2 - 4x + 5)\, dx$ is $\frac{3x^3}{3} - \frac{4x^2}{2} + 5x + C = x^3 - 2x^2 + 5x + C$. The check is to differentiate: $3x^2 - 4x + 5$, which is the original.

## How does substitution work in integration?

**Substitution** is the reverse of the chain rule, and it is what you use when the integrand contains a function whose derivative also appears.

The procedure is to spot the inner function, set it equal to $u$, replace $dx$ with $\frac{du}{u'}$, integrate, and then substitute back.

### How do you work through a substitution integral?

You want $\int 2x(x^2 + 1)^4\, dx$. The inner function is $u = x^2 + 1$, and its derivative is $du = 2x\, dx$, which is exactly the other factor.

$$
\int (x^2 + 1)^4 \cdot 2x\, dx = \int u^4\, du = \frac{u^5}{5} + C = \frac{(x^2 + 1)^5}{5} + C
$$

The check is to differentiate, and the chain rule brings the $2x$ back exactly where it started.

Sometimes the substitution needs a small adjustment. $\int \frac{2x}{x^2 + 1}\, dx$ has the same shape, and with $u = x^2 + 1$ it becomes $\int \frac{1}{u}\, du = \ln|u| + C = \ln(x^2 + 1) + C$.

## How does integration by parts work?

**Integration by parts** is the reverse of the product rule, and it is what you use when one factor can be differentiated easily and the other can be integrated easily, and substitution is not working.

The formula is:

$$
\int u\, dv = uv - \int v\, du
$$

The reason it works is that you start from the product rule, $d(uv) = u\, dv + v\, du$, and rearrange.

The choice of which factor to call $u$ is the skill. The standard advice is to call $u$ the factor that gets simpler when you differentiate it, and $dv$ the factor that gets simpler when you integrate it, and the usual list of candidates for $u$ in order is: a power of $x$, a logarithm, an exponential, a sine or cosine, and anything else.

### How do you work through integration by parts?

You want $\int x e^x\, dx$. $u = x$ and $dv = e^x\, dx$, so $du = dx$ and $v = e^x$. Then:

$$
\int x e^x\, dx = x e^x - \int e^x\, dx = x e^x - e^x + C = e^x(x - 1) + C
$$

The check is to differentiate: $\frac{d}{dx}[e^x(x-1)] = e^x(x-1) + e^x = xe^x$, which is the original.

### How do you work through the classic case?

You want $\int x\cos x\, dx$. $u = x$ and $dv = \cos x\, dx$, so $du = dx$ and $v = \sin x$.

$$
\int x\cos x\, dx = x\sin x - \int \sin x\, dx = x\sin x + \cos x + C
$$

The check is $\frac{d}{dx}(x\sin x + \cos x) = \sin x + x\cos x - \sin x = x\cos x$, which is right.

## How do you work an example of each technique?

It is worth seeing all three applied to one integral, because the choice between them is the skill.

Consider $\int x^2 e^x\, dx$. The power rule alone does not reach it, because of the exponential. Substitution does not reach it either, because there is no inner function to set. Integration by parts with $u = x^2$ and $dv = e^x\, dx$ gives:

$$
\int x^2 e^x\, dx = x^2 e^x - \int 2x e^x\, dx = x^2 e^x - 2\left(x e^x - e^x\right) + C = e^x(x^2 - 2x + 2) + C
$$

The check is to differentiate, and $e^x(x^2 - 2x + 2) + e^x(2x - 2) = e^x x^2$, which is the original integrand.

Notice that the second integral also needed integration by parts, and that a single application is often not enough.

### How do you choose between them in a calculation?

Consider $\int x\sqrt{x^2 + 1}\, dx$. The power rule does not apply because of the root. Integration by parts would work but is clumsy. Substitution is right, because the inner function $x^2 + 1$ has derivative $2x$, and:

$$
\int x\sqrt{x^2+1}\, dx = \frac{1}{2}\int u^{1/2}\, du = \frac{1}{2} \cdot \frac{u^{3/2}}{3/2} + C = \frac{1}{3}(x^2+1)^{3/2} + C
$$

The rule of thumb that works is this: if you can see an inner function whose derivative appears as a factor outside, substitute, and if you cannot, and one factor is a polynomial, integrate by parts.

## Which choices catch people out?

There are two mistakes that account for most of the wrong answers.

The first is forgetting the constant. $\int 2x\, dx$ is $x^2 + C$ and not $x^2$, and in a definite integral the constant cancels anyway, which is why it does no harm there.

The second is the coefficient in a substitution. When you substitute $u = x^2 + 1$ you must also replace $dx$, and getting that wrong loses a factor of $2x$ and the answer does not check.

## Where do the sciences need these?

The techniques are not decoration, they are how the physical integrals get done. The work done in stretching a spring is $\int kx\, dx$, and the energy stored is $\int_0^x kx'\, dx'$. The charge on a capacitor is $\int \frac{V}{R} e^{-t/RC}\, dt$, and that is a substitution. The mass of a thin rod, and the moment of inertia of a disk, are both integrals where by parts or by substitution is what makes them manageable.

In chemistry the concentration of a product in a reversible reaction needs both techniques in the same integral, because the rate is a difference of two products and one of them wants a substitution and the other wants by parts.

In engineering the volume of a tapered column and the drag force on an aircraft wing are both integrals that come straight out of a physical model once you have integrated them, and the numbers you get from them are what size the structure.

## Your turn

**Find $\int 5x^4\, dx$.** It is $\frac{5x^5}{5} + C = x^5 + C$.

**Find $\int x(x^2 + 3)^3\, dx$.** With $u = x^2 + 3$ and $du = 2x\, dx$, it is $\frac{1}{2} \int u^3\, du = \frac{u^4}{8} + C = \frac{(x^2+3)^4}{8} + C$.

**Find $\int x e^{2x}\, dx$.** By parts with $u = x$ and $dv = e^{2x}\, dx$, so $v = \frac{e^{2x}}{2}$, it is $\frac{x e^{2x}}{2} - \frac{e^{2x}}{4} + C$.

**Why does the power rule not work for $n = -1$?** Because it would give $\frac{x^0}{0}$, and the antiderivative of $\frac{1}{x}$ is the logarithm instead.

**What is wrong with writing $\int 2x\, dx = x^2$?** It omits the constant of integration, and while the constant cancels in a definite integral it matters for an indefinite one.

## What to take away

Most primitives come from the power rule reversed, from a substitution that removes a chain rule, or from integration by parts, which reverses the product rule. Choosing which factor is $u$ in integration by parts is the skill that decides whether it works. Every answer should be checked by differentiating, because that catches the lost constants and the lost factors of 2.
