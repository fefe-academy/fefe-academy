---
title: "L'Hôpital's Rule"
level: 5
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When a limit gives zero over zero or infinity over infinity, differentiate the top and the bottom and try again. Six stubborn forms fall with the same tool."
---
Two runners reach the finish line at the same instant. How do you compare them? At the line itself both have zero meters left, and $\frac{0}{0}$ tells you nothing. But just before it, the one who runs faster was farther away. The ratio of the distances left is the ratio of their **speeds**. That is L'Hôpital's rule: when two quantities vanish together, compare their derivatives.

## What does the rule say?

If $f$ and $g$ are differentiable near $a$, the limit of $\dfrac{f}{g}$ has the form $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$, and the limit on the right exists or is infinite, then

$$
\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)}
$$

You differentiate the top and the bottom **separately**. It isn't the quotient rule.

$$
\lim_{x \to 0}\frac{e^{3x} - 1}{\sin 2x} = \lim_{x \to 0}\frac{3e^{3x}}{2\cos 2x} = \frac{3}{2}
$$

If the form comes out again, apply the rule again:

$$
\lim_{x \to 0}\frac{1 - \cos x}{x^2} = \lim_{x \to 0}\frac{\sin x}{2x} = \lim_{x \to 0}\frac{\cos x}{2} = \frac{1}{2}
$$

### What is the most common mistake?

Using it when there is no indeterminate form. $\lim_{x \to 0}\dfrac{x + 1}{x + 2} = \dfrac{1}{2}$. With the rule you would get 1, which is wrong. Substitute first at **every** step, and stop as soon as you get a number.

## How do you treat a product?

$0 \times \infty$ isn't a quotient, so make it one. Move one factor to the denominator as its reciprocal:

$$
\lim_{x \to 0^+}x\ln x = \lim_{x \to 0^+}\frac{\ln x}{\frac{1}{x}} = \lim_{x \to 0^+}\frac{\frac{1}{x}}{-\frac{1}{x^2}} = \lim_{x \to 0^+}(-x) = 0
$$

Leave the logarithm on top. If you move it down, the derivatives get worse instead of better.

## And a difference?

$\infty - \infty$ needs a common denominator:

$$
\lim_{x \to 1}\left(\frac{1}{\ln x} - \frac{1}{x - 1}\right) = \lim_{x \to 1}\frac{x - 1 - \ln x}{(x - 1)\ln x}
$$

Now it is $\frac{0}{0}$. Differentiate: $\dfrac{1 - \frac{1}{x}}{\ln x + \frac{x - 1}{x}} = \dfrac{x - 1}{x\ln x + x - 1}$, still $\frac{0}{0}$. Once more: $\dfrac{1}{\ln x + 1 + 1} \to \dfrac{1}{2}$.

Clean up the fractions between one application and the next. It keeps the derivatives short.

## And the powers?

The forms $1^\infty$, $0^0$ and $\infty^0$ have the unknown in the exponent. Take logarithms, find the limit $L$ of the logarithm, and the answer is $e^L$.

**Example.** $\lim_{x \to 0}(\cos x)^{1/x^2}$, of the form $1^\infty$.

$$
\ln y = \frac{\ln(\cos x)}{x^2} \quad \to \quad \lim_{x \to 0}\frac{-\tan x}{2x} = -\frac{1}{2}
$$

So the limit is $e^{-1/2} = \dfrac{1}{\sqrt{e}} = 0.607$. Don't forget the last step. The limit of the logarithm isn't the answer.

**Example.** $\lim_{x \to 0^+}x^x$, of the form $0^0$. The logarithm is $x\ln x$, which goes to 0, as you saw above. The limit is $e^0 = 1$.

| Form | First step |
| --- | --- |
| $\frac{0}{0}$, $\frac{\infty}{\infty}$ | differentiate top and bottom |
| $0 \times \infty$ | turn it into a quotient |
| $\infty - \infty$ | common denominator, or conjugate if there are roots |
| $1^\infty$, $0^0$, $\infty^0$ | logarithm, and at the end $e^L$ |

## When does it fail to help?

$\lim_{x \to \infty}\dfrac{\sqrt{x^2 + 1}}{x}$ becomes $\dfrac{x}{\sqrt{x^2 + 1}}$, and then the first one again, forever. Dividing by $x$ solves it in a line: the limit is 1. For polynomials at infinity, compare the degrees. The rule is a powerful tool, but not always the shortest.

### What does it say about growth?

$\lim_{x \to \infty}\dfrac{x^3}{e^x}$: after three applications it becomes $\dfrac{6}{e^x} \to 0$. The same happens with any power, since each derivative lowers it by one and leaves the exponential untouched. And $\dfrac{\ln x}{x} \to \dfrac{1/x}{1} \to 0$. So exponentials beat powers and powers beat logarithms, and now you've proved it.

## How do you find a parameter?

Find $a$ and $b$ so that $\lim_{x \to 0}\dfrac{ae^x + b\cos x}{x} = 3$. The denominator goes to 0 and the limit is finite, so the top must go to 0 too: $a + b = 0$. Then the rule gives $ae^0 - b\sin 0 = a$. So $a = 3$ and $b = -3$.

## Your turn

**Do you use the quotient rule when you apply L'Hôpital?** You don't. The top and the bottom are differentiated each on its own, and then you take the limit of the new quotient.

**What must you check before you apply the rule?** That the limit has the form $\frac{0}{0}$ or $\frac{\infty}{\infty}$. If it doesn't, the rule gives a wrong result.

**How do you prepare the form $0 \times \infty$?** Write one of the factors as the reciprocal of its reciprocal, so that the product becomes a quotient.

**If the limit of $\ln y$ is 2, what is the limit of $y$?** It is $e^2$, because the exponential undoes the logarithm.

**What is $\lim_{x \to \infty}\frac{x^{50}}{e^x}$?** It is 0. After 50 derivatives the top is a constant and the exponential is still there.

## What to take away

For $\frac{0}{0}$ or $\frac{\infty}{\infty}$, differentiate top and bottom separately, and repeat only if the form remains. Turn products into quotients and differences into a single fraction. For powers, find the limit of the logarithm and raise $e$ to it. Substitute before each step, because the rule is false when there is nothing indeterminate.
