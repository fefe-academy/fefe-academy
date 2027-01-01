---
title: "Immediate Integrals and Substitution"
level: 5
subject: maths
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Read the table of derivatives backward and you have the first integrals. When something is inside something else, look for its derivative and substitute."
---
You know that the derivative of $\ln(x^2 + 1)$ is $\dfrac{2x}{x^2 + 1}$. So when somebody asks for $\displaystyle\int \frac{2x}{x^2 + 1}\,dx$, you already have the answer: $\ln(x^2 + 1) + C$. Integrating is recognizing derivatives. Half of the integrals you will meet can be solved by looking at them for ten seconds, and this lesson trains the look.

## Which integrals must you know?

Each has a simple version and one with a function $u$ inside, whose derivative $u'$ must be present.

| Simple | With a function inside |
| --- | --- |
| $\int x^n\,dx = \dfrac{x^{n+1}}{n + 1}$ | $\int u^nu'\,dx = \dfrac{u^{n+1}}{n + 1}$ |
| $\int \dfrac{1}{x}\,dx = \ln\lvert x\rvert$ | $\int \dfrac{u'}{u}\,dx = \ln\lvert u\rvert$ |
| $\int e^x\,dx = e^x$ | $\int u'e^u\,dx = e^u$ |
| $\int \cos x\,dx = \sin x$ | $\int u'\cos u\,dx = \sin u$ |
| $\int \sin x\,dx = -\cos x$ | $\int u'\sin u\,dx = -\cos u$ |
| $\int \dfrac{1}{\cos^2 x}\,dx = \tan x$ | $\int \dfrac{u'}{\cos^2 u}\,dx = \tan u$ |
| $\int \dfrac{1}{1 + x^2}\,dx = \tan^{-1}x$ | $\int \dfrac{u'}{1 + u^2}\,dx = \tan^{-1}u$ |
| $\int \dfrac{1}{\sqrt{1 - x^2}}\,dx = \sin^{-1}x$ | $\int \dfrac{u'}{\sqrt{1 - u^2}}\,dx = \sin^{-1}u$ |

And always add $+C$ to an indefinite integral. All the functions with the same derivative differ by a constant.

## How do you adjust a constant?

You often have $u'$ except for a number. Multiply and divide by it.

$$
\int x\sqrt{x^2 + 9}\,dx = \frac{1}{2}\int 2x(x^2 + 9)^{1/2}\,dx = \frac{1}{2} \times \frac{(x^2 + 9)^{3/2}}{3/2} = \frac{1}{3}\sqrt{(x^2 + 9)^3} + C
$$

$$
\int e^{5x - 2}\,dx = \frac{1}{5}e^{5x - 2} + C \qquad\qquad \int \frac{x^2}{x^3 - 7}\,dx = \frac{1}{3}\ln|x^3 - 7| + C
$$

You can do this only with **numbers**. $\int e^{x^2}\,dx$ would need a $2x$ that isn't there, and you can't put an $x$ outside the integral. In fact that integral has no formula with the usual functions.

### What do you do before you start?

Simplify. Expand a product, divide a fraction, rewrite the roots as powers:

$$
\int \frac{(x + 1)^2}{x}\,dx = \int \left(x + 2 + \frac{1}{x}\right)dx = \frac{x^2}{2} + 2x + \ln|x| + C
$$

For the squares of sines and cosines, use the half-angle formulas: $\int \cos^2 x\,dx = \int \dfrac{1 + \cos 2x}{2}\,dx = \dfrac{x}{2} + \dfrac{\sin 2x}{4} + C$.

## How does substitution work?

When you don't see the pattern, change the variable.

1. Choose $u$, usually the inside of a root, of an exponential or of a denominator.
2. Find $du = u'\,dx$ and replace $dx$.
3. Everything must be written with $u$. No $x$ may remain.
4. Integrate and return to $x$.

**Example.** $\displaystyle\int \frac{x}{\sqrt{x + 1}}\,dx$. Take $u = \sqrt{x + 1}$, so $x = u^2 - 1$ and $dx = 2u\,du$:

$$
\int \frac{u^2 - 1}{u} \times 2u\,du = \int (2u^2 - 2)\,du = \frac{2u^3}{3} - 2u + C = \frac{2}{3}\sqrt{(x + 1)^3} - 2\sqrt{x + 1} + C
$$

**Example.** $\displaystyle\int \frac{e^x}{e^{2x} + 1}\,dx$. With $u = e^x$, $du = e^x\,dx$, and the integral is $\int \dfrac{du}{u^2 + 1} = \tan^{-1}(e^x) + C$.

### What changes in a definite integral?

Change the **limits** too, and you never have to return to $x$.

$$
\int_0^2 x e^{x^2}\,dx \qquad u = x^2, \quad du = 2x\,dx, \quad x = 0 \to u = 0, \quad x = 2 \to u = 4
$$

$$
= \frac{1}{2}\int_0^4 e^u\,du = \frac{e^4 - 1}{2} = 26.8
$$

Mixing the old limits with the new variable is a very common mistake.

## How do you find one particular primitive?

If you know a point, you can find $C$. Find $F$ with $F'(x) = \dfrac{\ln x}{x}$ and $F(1) = 3$. The pattern is $u\,u'$ with $u = \ln x$, so $F(x) = \dfrac{(\ln x)^2}{2} + C$. With $F(1) = 0 + C = 3$, $C = 3$.

And differentiate your answer. It takes thirty seconds and it tells you with complete certainty whether you are right. No other topic in mathematics gives you that for free.

## Your turn

**What is $\int \frac{3x^2}{x^3 + 5}\,dx$?** The top is the derivative of the bottom, so it is $\ln|x^3 + 5| + C$.

**Why can't you solve $\int e^{x^2}\,dx$ by multiplying and dividing by $2x$?** Only constants can leave the integral. The $x$ is a variable, and taking it out would change the result.

**Which substitution fits $\int \frac{\cos\sqrt{x}}{\sqrt{x}}\,dx$?** $u = \sqrt{x}$, since $du = \frac{dx}{2\sqrt{x}}$ is already there. The result is $2\sin\sqrt{x} + C$.

**What do you do with the limits when you substitute in a definite integral?** Convert them with the same formula as the variable. Then you can finish with $u$ and don't need to go back to $x$.

**How can you check an integral?** Differentiate the result. If you get the function you started from, it is correct.

## What to take away

Look for a function and its derivative side by side, and adjust constants if you need to. Simplify before you integrate. When the pattern isn't clear, substitute the inside, change $dx$ and the limits, and leave no trace of the old variable. Add the constant, and differentiate to check.
