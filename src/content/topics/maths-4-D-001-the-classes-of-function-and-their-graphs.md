---
title: "Classes of Functions and Their Graphs"
level: 4
subject: maths
unit: "G"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Most of the functions you will ever graph belong to one of a small number of families. Once you know the families, you can read a graph like a sentence."
---
What are the families of functions, and why is it worth knowing them? A
function is a rule that sends each input to exactly one output. Most of
the functions you meet belong to a few families: linear, quadratic,
rational, exponential, logarithmic and absolute value. The members of a
family have the same kind of shape and change in the same kind of way,
so once you recognize the family, you already know a lot about the
function.

A good first question about any function is what happens at the two ends
of its graph, where $x$ is very large or very negative. The answer often
tells you which family you are looking at.

## What are the families of functions?

A **linear** function is $f(x) = mx + b$. Its graph is a straight line
with slope $m$, and this is the only family with a constant rate of
change.

A **quadratic** function is $f(x) = ax^2 + bx + c$ with $a$ not zero,
and its graph is a parabola. A **rational** function is one polynomial
divided by another.

An **exponential** function is $f(x) = ab^x$. Its rate of change is
proportional to its value, so when $b$ is greater than 1 it grows faster
and faster.

A **logarithmic** function is $f(x) = a\log_b x + c$. It is the inverse
of an exponential, it rises fast at first and then more and more slowly,
and it is defined only for positive inputs.

An **absolute value** function, $f(x) = a|x - h| + k$, has a graph in
the shape of a V with its corner at $(h, k)$.

### How do you match a graph to a family?

A graph passes through $(0, 3)$, $(1, 6)$ and $(2, 15)$. The $y$ values
go up by 3 and then by 9, so the function is not linear. An exponential
would multiply by the same factor each time, but $\frac{6}{3} = 2$ and
$\frac{15}{6} = 2.5$, so it is not of the form $ab^x$ either. Try a
quadratic, $f(x) = ax^2 + bx + c$. The three points give $c = 3$,
$a + b = 3$ and $4a + 2b = 12$. Subtracting twice the second equation
from the third gives $2a = 6$, so $a = 3$ and $b = 0$. The function
$f(x) = 3x^2 + 3$ passes through all three points.

As pictures, a line is straight, a parabola is a symmetric bowl, an
exponential is flat on one side and steep on the other, and a logarithm
is the mirror image of an exponential in the line $y = x$.

## What do the graphs look like in detail?

Each family has features that let you recognize it.

A **linear** function has a constant slope and no turning point, and its
graph extends forever in both directions. A **quadratic** function has
exactly one turning point. Its axis of symmetry passes through that
point, and if there are two real roots, they lie at equal distances on
either side of the axis.

An **exponential** function $b^x$ is defined for every real input and is
always positive. It has a horizontal asymptote at $y = 0$, which it
approaches but never reaches. A **logarithmic** function is its
reflection in the line $y = x$, so its asymptote is vertical, at
$x = 0$. It has no horizontal asymptote, because it keeps growing
without limit, only very slowly.

A **rational** function has a vertical asymptote wherever its
denominator is zero once any common factors have been canceled, and the
degrees of its two polynomials decide whether it has a horizontal one.
An **absolute value** function has a sharp corner at its vertex and
straight lines on either side.

### How do you read asymptotes from a formula?

Take $f(x) = \frac{3x^2 + 1}{x^2 + 2}$. The denominator is at least 2
for every real $x$, so it is never zero and there is no vertical
asymptote. The numerator and the denominator have the same degree, so
the horizontal asymptote is at the ratio of their leading coefficients,
which is 3. The function gets close to 3 when $x$ is very large or very
negative.

## What are the domain and range of a function?

The **domain** is the set of inputs the function accepts, and the **range** is the set of outputs it produces.

Linear and quadratic functions accept every real number, so their domain
is all of $\mathbb{R}$. The exponential $b^x$ accepts every real number
too, but it never produces zero or a negative value, so its range is
$y > 0$. A logarithm accepts only positive inputs, so its domain is
$x > 0$. A rational function is defined everywhere except where its
denominator is zero.

### How do you find a rational function's domain?

Take $f(x) = \frac{x^2 + 1}{x - 3}$. Only the denominator matters here.
It is zero at $x = 3$, so the domain is all real numbers except 3.

A common factor does not change that.
$\frac{x^2 - 9}{x - 3} = \frac{(x-3)(x+3)}{x - 3} = x + 3$ for every
$x \ne 3$, so the graph is a straight line with a hole at $x = 3$. The
domain still excludes 3, even though the simplified expression does not.

## How do transformations change a function's graph?

A vertical shift adds a constant to the whole expression. A horizontal
shift to the right by $h$ replaces $x$ with $x - h$. A vertical stretch
multiplies the whole expression by a number. A horizontal stretch by a
factor of $k$ replaces $x$ with $\frac{x}{k}$. The last one is a classic
trap: replacing $x$ with $3x$ makes the graph three times narrower, and
to make it three times wider you have to replace $x$ with $\frac{x}{3}$.

### How do you carry out a function transformation?

You know the graph of $f(x) = x^2$, and you want the graph of
$g(x) = 2(x - 4)^2 + 1$. You read the formula from the inside out. The
$(x - 4)$ shifts the graph 4 to the right, the factor 2 stretches it
vertically by 2, and the $+1$ lifts it by 1. The vertex moves from the
origin to $(4, 1)$, and it is still the lowest point.

## How do you compose functions?

Composing two functions means feeding the output of the first into the
second. A store might take 10 dollars off a price and then add 8% tax.
Each step is a function, and doing both in order is their
**composition**.

The order matters, because adding the tax first and then taking off the
10 dollars gives a different price. In the notation $f(g(x))$ you do $g$
first and then $f$, and in general that is a different function from
$g(f(x))$.

### How do you calculate a composition of functions?

Take $f(x) = x + 3$ and $g(x) = 2x$. Then $f(g(x)) = 2x + 3$, while
$g(f(x)) = 2(x+3) = 2x + 6$. The two graphs are parallel lines, and the
second one is 3 units higher than the first.

## What do these shapes tell you in the sciences?

In physics, the shape of a graph tells you how something moves. On a
graph of position against time, a straight line means constant velocity,
and a parabola means constant acceleration.

In chemistry, a graph of concentration against time can tell you the
order of a reaction. A falling straight line means that the reaction is
zero order, and an exponential decay means that it is first order.

In electronics, the voltage across a capacitor that is charging through
a resistor rises quickly at first and then levels off toward the supply
voltage. The gap that is still left shrinks exponentially.

In biology, the **logistic function**
$f(x) = \frac{L}{1 + e^{-k(x - x_0)}}$ describes growth with a ceiling
$L$. It starts slowly, speeds up, and then slows down again as it
approaches the ceiling. It is a standard model for a population that
runs short of food, and for an epidemic that runs out of people to
infect.

## Your turn

**What is the domain of $f(x) = \frac{1}{x^2 - 9}$?** It is all real
numbers except $x = 3$ and $x = -3$, because the denominator is zero
there.

**What is the range of $f(x) = 2^x + 1$?** It is $y > 1$, because $2^x$
is always positive, and it gets as close to 0 as you like when $x$ is
very negative.

**What does the graph of $f(x) = -3(x - 1)^2 + 4$ look like?** It is a
parabola that opens downward, with its vertex at $(1, 4)$ and its axis
of symmetry at $x = 1$.

**What happens to the graph of $y = f(x)$ if you replace $x$ with
$2x$?** It is squeezed horizontally by a factor of 2, so it becomes half
as wide.

**Why does the graph of $y = \log_b x$ have no points for negative
$x$?** Because a positive base raised to any power gives a positive
number, so no power of $b$ can equal a negative $x$.

## What to take away

Most of the functions you meet belong to a family, and each family has a
shape, a rate of change, a domain and a range that you can predict
before you draw anything. You can shift a graph, stretch it or reflect
it by changing the formula in a few simple ways. In the sciences, the
shape of a graph often tells you what kind of process is behind it.
