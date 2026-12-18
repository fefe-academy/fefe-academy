---
title: "The Classes of Function and Their Graphs"
level: 4
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every function you will ever graph belongs to one of a small number of families. Once you know the families, you can read a graph like a sentence."
---
What are function families, and why learn them? A function is a rule that sends each input to exactly one output, and almost every function you will meet is built from one of a small number of families. Each family has a characteristic shape, a characteristic rate of change, and a characteristic set of behaviors, and learning the families is the fastest way to become fluent in the subject.

The first question to ask about any function is what happens at the ends. What the graph does as $x$ grows decides most of what you need to know.

## What are the families of functions?

A **linear** function is $f(x) = mx + c$, a straight line with gradient $m$, and it is the only family with a constant rate of change.

An **exponential** function is $f(x) = ab^x$, and its rate of change is proportional to its value, which is why it grows faster and faster.

A **logarithmic** function is $f(x) = a\log_b x + c$, and it is the inverse of an exponential, and it grows fast at first and then slowly, and it is defined only for positive inputs.

An **absolute value** function, $f(x) = a|x - h| + k$, is a V shape with its corner at $(h, k)$.

### How do you match a graph to a family?

A graph passes through $(0, 3)$, $(1, 6)$ and $(2, 15)$. The first differences in $y$ are 3 and then 9, and they are not equal, so the function is not linear. An exponential would multiply by a constant factor, and $6/3 = 2$ but $15/6 = 2.5$, so it is not exponential either. It is quadratic, and fitting $f(x) = ax^2 + bx + c$ to the three points gives $c = 3$, $a + b = 3$ and $4a + 2b = 12$, and subtracting twice the first from the second gives $2a = 6$, so $a = 3$ and $b = 0$. The function is $f(x) = 3x^2 + 3$, and checking at $x = 2$ gives 15, which is right.

A line is straight, a parabola is a symmetric bowl, an exponential is flat on the left and steep on the right, and a logarithm is the mirror image of an exponential.

## What do the graphs look like in detail?

Each family has a signature, and the signature is a quick way to identify an unknown function.

A **linear** function has a constant gradient and no turning point, and its graph is a straight line that extends forever in both directions. A **quadratic** function has exactly one turning point, and the axis of symmetry passes through it, and the two roots, if there are two, sit symmetrically either side of the axis.

An **exponential** function is defined for every real input, is always positive, and has a horizontal asymptote at $y = 0$ that it approaches but never reaches. A **logarithmic** function is the picture flipped left to right, with a vertical asymptote at $x = 0$ and no horizontal asymptote at all, because it grows without limit.

A **rational** function has a vertical asymptote wherever the denominator is zero, and a horizontal asymptote determined by the degrees. An **absolute value** function has a sharp corner at its vertex and straight lines on either side.

### How do you read asymptotes from a formula?

$f(x) = \frac{3x^2 + 1}{x^2 + 2}$. The denominator is never zero for real $x$, because $x^2 + 2 \ge 2$, so there is no vertical asymptote. The degrees of numerator and denominator are equal, so the horizontal asymptote is the ratio of the leading coefficients, which is 3, and that is the value the function approaches for large $|x|$.

## What are the domain and range of a function?

The **domain** is the set of inputs the function accepts, and the **range** is the set of outputs it produces.

A linear and a quadratic function accept every real number, so their domain is all of $\mathbb{R}$. An exponential accepts every real number but never produces zero or a negative value, so its range is $y > 0$. A logarithm accepts only positive inputs, so its domain is $x > 0$. A rational function is defined everywhere except where the denominator vanishes.

### How do you find a rational function's domain?

$f(x) = \frac{x^2 + 1}{x - 3}$. The numerator is never zero for real $x$, so the only restriction comes from the denominator, and $x = 3$ is excluded. The domain is all real numbers except 3.

$\frac{x^2 - 9}{x - 3} = \frac{(x-3)(x+3)}{x - 3} = x + 3$ for every $x \ne 3$, so the function is really a straight line with a removable hole at $x = 3$, and its domain excludes 3 even though the simplified expression does not.

## How do transformations change a function's graph?

A vertical shift adds or subtracts a constant inside the $y$ expression, and a horizontal shift replaces $x$ by $x - h$, and a vertical stretch multiplies the whole expression by a number, and a horizontal stretch replaces $x$ by $kx$. The direction of that last one is the classic trap, because a horizontal stretch by a factor of 3 makes the graph three times **wider**, not narrower.

### How do you carry out a function transformation?

$f(x) = x^2$ and you want the graph of $g(x) = 2(x - 4)^2 + 1$. The order of operations is the story. The inner $(x - 4)$ shifts the graph 4 to the right, the square is the original shape, the factor 2 stretches it vertically by 2, and the $+1$ lifts it by 1. The vertex moves from the origin to $(4, 1)$, and the vertex is still the minimum.

## How do you compose functions?

A satellite dish is a composition, because the dish sends the signal to the focus and the receiver picks it up, and the final position depends on both in order.

The order matters. $f(g(x))$ and $g(f(x))$ are generally different functions, and the only way to tell them apart is to say which one you do first.

### How do you calculate a composition of functions?

$f(x) = x + 3$ and $g(x) = 2x$. $f(g(x)) = 2x + 3$ and $g(f(x)) = 2(x+3) = 2x + 6$, and they are different functions even though they look similar.

## How do the sciences lean on these shapes?

In physics these are not pictures, they are behaviors. A linear position means constant velocity, and a quadratic position means constant acceleration, and an exponential position means exponential growth, and a logarithmic position means the quantity grows more slowly as time goes on.

In chemistry an exponential concentration is first-order kinetics, and a linear concentration against time is zero-order, and the shape of the graph tells you the order of the reaction without any calculation at all.

In electronics a capacitor charging up follows an exponential, and a resistor and capacitor in series give the familiar curve that rises toward the supply voltage and never quite reaches it.

It starts slow, grows fast, and then slows as the population runs into the limits of the food supply, and it is the standard model for the growth of a population or the spread of an epidemic.

## Your turn

**What is the domain of $f(x) = \frac{1}{x^2 - 9}$?** All real numbers except $x = 3$ and $x = -3$.

**What is the range of $f(x) = 2^x + 1$?** It is $y > 1$, because $2^x$ is always positive and so the function is always above 1 and approaches 1 as $x$ goes to $-\infty$.

**Describe the graph of $f(x) = -3(x - 1)^2 + 4$.** It is a downward-opening parabola with vertex at $(1, 4)$, and the axis of symmetry is $x = 1$.

**What happens to $y = f(x)$ if you replace $x$ by $2x$?** The graph is stretched horizontally by a factor of 2, so it becomes twice as wide.

**Why does the graph of a logarithmic function have no points for negative $x$?** Because $\log_b x$ is only defined for positive $x$, and the domain is the set of inputs the function accepts.

## What to take away

Every function belongs to a family, and each family has a shape, a rate of change and a domain and range you can predict without graphing. Transformations shift and stretch a graph in four predictable ways. In the sciences the shape of a graph is the behavior, and reading the shape tells you what is going on before any calculation.
