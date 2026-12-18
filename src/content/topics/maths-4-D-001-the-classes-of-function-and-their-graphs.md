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
cover: "Every function you will ever graph belongs to one of a small number of families. And once you know the families, you can read a graph like a sentence."
---
And a function is a rule that sends each input to exactly one output, and almost every function you will meet is built from one of a small number of families. And each family has a characteristic shape, a characteristic rate of change, and a characteristic set of behaviors, and learning the families is the fastest way to become fluent in the subject.

And the first question to ask about any function is what happens at the ends. And what the graph does as $x$ grows decides most of what you need to know.

## The families

And a **linear** function is $f(x) = mx + c$, a straight line with gradient $m$, and it is the only family with a constant rate of change.

And an **exponential** function is $f(x) = ab^x$, and its rate of change is proportional to its value, which is why it grows faster and faster.

And a **logarithmic** function is $f(x) = a\log_b x + c$, and it is the inverse of an exponential, and it grows fast at first and then slowly, and it is defined only for positive inputs.

And an **absolute value** function, $f(x) = a|x - h| + k$, is a V shape with its corner at $(h, k)$.

### Worked calculation: matching a graph to a family

And a graph passes through $(0, 3)$, $(1, 6)$ and $(2, 15)$. And the first differences in $y$ are 3 and then 9, and they are not equal, so the function is not linear. And an exponential would multiply by a constant factor, and $6/3 = 2$ but $15/6 = 2.5$, so it is not exponential either. And so it is quadratic, and fitting $f(x) = ax^2 + bx + c$ to the three points gives $c = 3$, $a + b = 3$ and $4a + 2b = 12$, and subtracting twice the first from the second gives $2a = 6$, so $a = 3$ and $b = 0$. And the function is $f(x) = 3x^2 + 3$, and checking at $x = 2$ gives 15, which is right.

And a line is straight, a parabola is a symmetric bowl, an exponential is flat on the left and steep on the right, and a logarithm is the mirror image of an exponential.

## The graphs in detail

And each family has a signature, and the signature is a quick way to identify an unknown function.

And a **linear** function has a constant gradient and no turning point, and its graph is a straight line that extends forever in both directions. And a **quadratic** function has exactly one turning point, and the axis of symmetry passes through it, and the two roots, if there are two, sit symmetrically either side of the axis.

And an **exponential** function is defined for every real input, is always positive, and has a horizontal asymptote at $y = 0$ that it approaches but never reaches. And a **logarithmic** function is the picture flipped left to right, with a vertical asymptote at $x = 0$ and no horizontal asymptote at all, because it grows without limit.

And a **rational** function has a vertical asymptote wherever the denominator is zero, and a horizontal asymptote determined by the degrees. And an **absolute value** function has a sharp corner at its vertex and straight lines on either side.

### Worked calculation: reading asymptotes

And $f(x) = \frac{3x^2 + 1}{x^2 + 2}$. And the denominator is never zero for real $x$, because $x^2 + 2 \ge 2$, so there is no vertical asymptote. And the degrees of numerator and denominator are equal, so the horizontal asymptote is the ratio of the leading coefficients, which is 3, and that is the value the function approaches for large $|x|$.

## Domain and range

And the **domain** is the set of inputs the function accepts, and the **range** is the set of outputs it produces.

And a linear and a quadratic function accept every real number, so their domain is all of $\mathbb{R}$. And an exponential accepts every real number but never produces zero or a negative value, so its range is $y > 0$. And a logarithm accepts only positive inputs, so its domain is $x > 0$. And a rational function is defined everywhere except where the denominator vanishes.

### Worked calculation: the domain of a rational function

And $f(x) = \frac{x^2 + 1}{x - 3}$. And the numerator is never zero for real $x$, so the only restriction comes from the denominator, and $x = 3$ is excluded. And so the domain is all real numbers except 3.

And $\frac{x^2 - 9}{x - 3} = \frac{(x-3)(x+3)}{x - 3} = x + 3$ for every $x \ne 3$, so the function is really a straight line with a removable hole at $x = 3$, and its domain excludes 3 even though the simplified expression does not.

## Transformations

And a vertical shift adds or subtracts a constant inside the $y$ expression, and a horizontal shift replaces $x$ by $x - h$, and a vertical stretch multiplies the whole expression by a number, and a horizontal stretch replaces $x$ by $kx$. And the direction of that last one is the classic trap, because a horizontal stretch by a factor of 3 makes the graph three times **wider**, not narrower.

### Worked calculation: transforming a function

And $f(x) = x^2$ and you want the graph of $g(x) = 2(x - 4)^2 + 1$. And the order of operations is the story. And the inner $(x - 4)$ shifts the graph 4 to the right, the square is the original shape, the factor 2 stretches it vertically by 2, and the $+1$ lifts it by 1. And so the vertex moves from the origin to $(4, 1)$, and the vertex is still the minimum.

## Composing functions

And a satellite dish is a composition, because the dish sends the signal to the focus and the receiver picks it up, and the final position depends on both in order.

And the order matters. And $f(g(x))$ and $g(f(x))$ are generally different functions, and the only way to tell them apart is to say which one you do first.

### Worked calculation: a composition

And $f(x) = x + 3$ and $g(x) = 2x$. And $f(g(x)) = 2x + 3$ and $g(f(x)) = 2(x+3) = 2x + 6$, and they are different functions even though they look similar.

## The sciences lean on these shapes

And in physics these are not pictures, they are behaviors. And a linear position means constant velocity, and a quadratic position means constant acceleration, and an exponential position means exponential growth, and a logarithmic position means the quantity grows more slowly as time goes on.

And in chemistry an exponential concentration is first-order kinetics, and a linear concentration against time is zero-order, and the shape of the graph tells you the order of the reaction without any calculation at all.

And in electronics a capacitor charging up follows an exponential, and a resistor and capacitor in series give the familiar curve that rises toward the supply voltage and never quite reaches it.

And it starts slow, grows fast, and then slows as the population runs into the limits of the food supply, and it is the standard model for the growth of a population or the spread of an epidemic.

## Your turn

**What is the domain of $f(x) = \frac{1}{x^2 - 9}$?** All real numbers except $x = 3$ and $x = -3$.

**What is the range of $f(x) = 2^x + 1$?** It is $y > 1$, because $2^x$ is always positive and so the function is always above 1 and approaches 1 as $x$ goes to $-\infty$.

**Describe the graph of $f(x) = -3(x - 1)^2 + 4$.** It is a downward-opening parabola with vertex at $(1, 4)$, and the axis of symmetry is $x = 1$.

**What happens to $y = f(x)$ if you replace $x$ by $2x$?** The graph is stretched horizontally by a factor of 2, so it becomes twice as wide.

**Why does the graph of a logarithmic function have no points for negative $x$?** Because $\log_b x$ is only defined for positive $x$, and the domain is the set of inputs the function accepts.

## What to take away

Every function belongs to a family, and each family has a shape, a rate of change and a domain and range you can predict without graphing. And transformations shift and stretch a graph in four predictable ways. And in the sciences the shape of a graph is the behavior, and reading the shape tells you what is going on before any calculation.
