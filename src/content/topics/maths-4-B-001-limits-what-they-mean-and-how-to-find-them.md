---
title: "Limits: What They Mean and How to Find Them"
level: 4
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A limit is the value a function closes in on as you get as near as you like to a point without quite arriving. It is the idea that makes calculus possible."
---
What is a limit, and how do you find one? A limit is the value that a
function gets closer and closer to as its input approaches a point. You
need it when you cannot simply put the number in. In
$\frac{x^2 - 4}{x - 2}$, putting in $x = 2$ gives 0 divided by 0, which
has no meaning. Values of $x$ close to 2 cause no trouble, though, and
the closer they are to 2, the closer the expression gets to 4. The limit
is 4.

The **limit** of $f(x)$ as $x$ approaches $a$ is the value that $f(x)$
approaches when $x$ gets as close to $a$ as you like, without having to
reach it. You write it like this:

$$
\lim_{x \to a} f(x) = L
$$

Calculus is built on this idea. Bolzano, Cauchy and Weierstrass made it
precise in the nineteenth century, so that "infinitely close" became
something you can reason about.

## What is the idea behind the definition?

Put loosely, $f(x)$ gets closer and closer to $L$ as $x$ gets closer and
closer to $a$. To make that precise you use two tolerances. For every
positive number $\varepsilon$ there must be a positive number $\delta$
such that whenever $x$ is within $\delta$ of $a$, and not equal to $a$,
the value $f(x)$ is within $\varepsilon$ of $L$.

You can read the definition as a challenge. Someone names a tolerance
$\varepsilon$ for the output, as small as they like, and you have to
answer with a $\delta$ for the input that meets it. If you can always do
that, the limit is $L$.

## Which limits are easy to compute?

Most limits are found by simple algebra, and three techniques cover the
majority of cases.

The first is **direct substitution**, which works whenever the function
is continuous at the point, as most formulas are wherever they have a
value. The second is **factoring**, which is how you deal with a 0
divided by 0. The third is **rationalizing**, which does the same job
when there are square roots.

### How can a limit differ from the value?

You want $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$. Direct substitution
gives $\frac{0}{0}$, so the function has no value there. You factor the
numerator as $(x - 2)(x + 2)$, and for every $x$ close to 2 but not
equal to 2 you can cancel the common factor:

$$
\lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = \lim_{x \to 2} (x + 2) = 4
$$

The cancellation holds for every $x$ near 2 but not for 2 itself. A
limit only looks at the nearby values, so the limit is 4 even though the
function has no value at $x = 2$.

### How do you calculate a limit by rationalizing?

You want $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$. Substituting gives
0 divided by 0 again. You multiply the numerator and the denominator by
the conjugate $\sqrt{x} + 2$, which turns the numerator into a
difference of two squares:

$$
\lim_{x \to 4} \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \lim_{x \to 4} \frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{4}
$$

The answer is 0.25. There is a way to check it. This limit is the slope
of the graph of $\sqrt{x}$ at $x = 4$, and the formula for that slope,
$\frac{1}{2\sqrt{x}}$, also gives $\frac{1}{4}$.

## What are one-sided limits?

You can approach a point from two sides, and sometimes the two answers
differ. The limit exists only if the **left-hand limit** and the
**right-hand limit** agree:

$$
\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L
$$

When both of them exist but are different, the function has a **jump**
at that point, and the limit does not exist.

### How do you calculate a limit with a jump?

Take $f(x) = \frac{|x|}{x}$ for $x \ne 0$. When you approach zero from
the right, $x$ is positive and $|x| = x$, so the ratio is 1. When you
approach it from the left, $|x| = -x$, so the ratio is $-1$. The
one-sided limits differ, so the limit at zero does not exist.

## What are limits at infinity?

Sometimes you want to know what happens as the input grows without
bound. $\lim_{x \to \infty} f(x) = L$ means that $f(x)$ is as close to
$L$ as you ask for, once $x$ is large enough.

For a rational function, one polynomial divided by another, you find the
limit at infinity by looking at the highest powers. If the numerator and
the denominator have the same degree, the limit is the ratio of their
leading coefficients. If the numerator has the lower degree, the limit
is 0. If it has the higher degree, the function grows in size without
bound.

The denominator also shows you where the **vertical asymptotes** are.
Cancel any common factors first. Wherever the denominator is then zero,
the function grows in size without limit, and the graph has a vertical
asymptote. If a common factor made both the top and the bottom zero, as
in the first example, and it cancels completely, the graph has only a
hole there.

### How do you calculate a limit at infinity?

You want $\lim_{x \to \infty} \frac{3x^2 + 5x}{x^2 - 2}$. The degrees
are equal, so the limit is the ratio of the leading coefficients, 3 over
1, which is 3. You can see why by dividing the numerator and the
denominator by $x^2$ and letting $x$ grow:
$\frac{3 + 5/x}{1 - 2/x^2} \to \frac{3}{1} = 3$.

## How do limits explain graphs?

A limit answers a question you can also ask about a graph. The limit of
$f(x)$ as $x$ approaches $a$ is the height that the graph is heading
toward as it nears the vertical line $x = a$, whether or not it gets
there.

Read that way, the ways a limit can go wrong are easy to see. A hole is
a single missing point in the graph, a jump is a step, and a vertical
asymptote is a place where the graph runs away to infinity.

Limits at infinity show up on the graph too. If
$\lim_{x \to \infty} f(x) = L$, then the horizontal line $y = L$ is an
**asymptote** of the graph. For a rational function, comparing the two
degrees tells you at once whether there is one.

## How are limits used in the sciences?

In physics, a limit is how you define a velocity at a single instant.
You take the average velocity over shorter and shorter times, and the
limit of those averages is the velocity at that moment, even when it
keeps changing. In relativity, the factor
$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ grows without bound as the speed
$v$ approaches the speed of light $c$, which is why nothing with mass
can reach it.

In chemistry, the limit of a concentration as time goes to infinity
tells you where a reaction is heading, and for an exponential decay that
limit is zero.

### How do you calculate a limit in chemistry?

In a first-order reaction the concentration of the starting material is
$[A] = [A]_0e^{-kt}$. As $t$ grows, the exponent goes to $-\infty$ and
the exponential goes to 0, so $\lim_{t \to \infty} [A] = 0$. If you wait
long enough, practically all of the starting material is used up.

## What are the limit laws?

The limit of a sum, a difference or a product is the sum, the difference
or the product of the limits, as long as those limits exist. The same
holds for a quotient if the limit of the denominator is not zero. One
limit surprises people. As $x$ approaches 0, both $\sin x$ and $x$
approach 0, and their ratio $\frac{\sin x}{x}$ approaches 1, provided
that $x$ is measured in radians. The derivatives of the sine and the
cosine are built on it.

## Your turn

**What is $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$?** The numerator
factors as $(x - 3)(x + 3)$, so near 3 the expression equals $x + 3$,
and the limit is 6.

**What is $\lim_{x \to 0} \frac{\sin x}{x}$ when $x$ is in radians?** It
is 1, and the derivatives of the sine and the cosine are built on it.

**Does $\lim_{x \to 0} \frac{x^2}{|x|}$ exist?** It does, and it is 0.
The expression equals $|x|$ for every $x$ except 0, and $|x|$ approaches
0 from both sides.

**Why is the limit of $\frac{x^2 - 4}{x - 2}$ at 2 equal to 4 when the
function is undefined there?** Because a limit describes what happens
near the point, and near 2 the expression equals $x + 2$, which
approaches 4 from both sides.

**What is $\lim_{x \to \infty} \frac{1}{x}$?** It is 0, because 1
divided by a very large number is very small.

## What to take away

A limit is the value a function approaches, and the precise definition
says that any tolerance in the output can be met by some tolerance in
the input. Most limits are found by substituting, factoring or
rationalizing. A limit exists only when the two one-sided limits agree.
For a rational function, the limit at infinity can be read off from the
leading terms.
