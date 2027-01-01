---
title: "What a Function Is"
level: 2
subject: maths
unit: "H"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A function is a machine with one input and exactly one output. That single idea turns a pile of numbers into a rule you can reason about."
---

What is a function? It is a rule that turns each input into exactly one
output. Think of a machine. You drop a number in at the top, another
number comes out at the bottom, and the same input always gives the same
output. The rule inside might be "multiply by 3", or "square it", or
"add 1 and divide by 2".

This lesson is about what functions are, what they can and cannot do, and how to write them down.

## What is the definition of a function?

A function $f$ takes an **input**, also called the argument, and
produces exactly one **output**, also called the value. The set of all
allowed inputs is the **domain**, and the set of all outputs that it
actually produces is the **range**.

The words that matter in that definition are "exactly one". A rule that
gives two different answers for the same input is not a function,
however useful it may be.

### How do you test whether a rule is a function?

You are given the rule "the output is a number whose square is the
input", and asked whether it is a function. Look for an input that gives
two answers. For the input 9, both 3 and minus 3 fit, so one input leads
to two outputs, and the rule is not a function.

$$
3^2 = 9 \quad \text{and} \quad (-3)^2 = 9
$$

By contrast, "the square of the input" gives exactly one output for
every input, so it is a function. Its domain is all the real numbers.
Its range is all the numbers from 0 upward, because the square of a real
number is never negative.

## What are the three ways to write a function?

The same function can be written in three different ways, and each one
shows you something different.

The **rule** is a formula, such as $f(x) = x^2 + 1$. The **table** lists
some pairs of inputs and outputs. The **graph** is the picture made by
all the points.

### How do you write the same function three ways?

Take $f(x) = 2x + 1$.

The rule is $f(x) = 2x + 1$, with domain all the real numbers, and range also all the real numbers, since $2x + 1$ takes every value as $x$ varies.

The table lists some of the pairs.

| $x$ | $-1$ | 0 | 1 | 2 |
|---|---|---|---|---|
| $f(x)$ | $-1$ | 1 | 3 | 5 |

The graph is the straight line through those points. It crosses the
$y$-axis at 1 and climbs 2 units for every unit you move to the right.

All three describe the same function, so they must agree. If they do
not, one of them is wrong.

## What functions are not given by formulas?

A function does not have to be given by a formula at all. The definition
asks only for one output per input. "The capital of each state" is a
function defined on the fifty states, because every state has exactly
one capital. "The number of days in each month" is a function of the
month and the year together, because February has 28 days in some years
and 29 in others.

What makes something a function is the way the inputs and outputs are
paired, whatever form it is written in. When a computer scientist talks
about a mapping from one set to another, with exactly one output for
each input, it is the same idea in other words.

## What are functions allowed to do?

Two points often cause confusion.

The first is that a function can never have two outputs for one input,
but it can have two inputs with the same output. $f(x) = x^2$ sends both
3 and minus 3 to 9, and that is completely fine.

The second is that a function does not have to be smooth, or even
possible to draw. The rule that gives 0 for every rational number and 1
for every irrational number is a perfectly good function. It jumps
between 0 and 1 in every interval, however small, so it has no limit
anywhere.

## What does composition of functions mean?

You can feed the output of one function into another. That is called
**composition**, and it is written $f(g(x))$.

### How do you compose two functions?

Let $f(x) = x + 1$ and $g(x) = 2x$. In $f(g(x))$ you apply $g$ first and
then $f$. For the input 3, $g(3) = 6$ and then $f(6) = 7$. In general,
$f(g(x)) = g(x) + 1 = 2x + 1$.

$$
f(g(x)) = 2x + 1, \qquad f(g(3)) = 7
$$

The order matters. The other way around, $g(f(x)) = 2(x+1) = 2x + 2$,
which is a different function. In a composition the inner function
always acts first, and swapping the two usually changes the result.

## Why does the definition insist on one output?

It looks like an arbitrary restriction until you see what it allows.

A rule that gives different answers to the same question is hard to
calculate with. When every input has exactly one output, you can
substitute numbers, compose functions and compare them, and the result
never depends on a choice.

It also lets you work with a function whose formula you do not know. If
a table lists the output for every input in the domain, the table is the
function. If it lists only a sample of them, as a table of measurements
does, the values in between are still open.

## What is the language of functions?

The vocabulary around functions is precise and worth using exactly.

An expression like $f(x) = x^2 + 1$ is read "f of x equals x squared
plus one". The $x$ is only a placeholder, so $f(t) = t^2 + 1$ is the
same function. Its domain is all the real numbers. Its range is all the
real numbers from 1 upward, because $x^2$ is never less than 0.

To find where two functions agree, you solve $f(x) = g(x)$, and the
solutions are the $x$ values where their graphs meet. As long as neither
graph has a break, one of them stays above the other between two
neighboring crossings.

### How do you find where two functions meet?

You want the points where $f(x) = x^2 + 1$ and $g(x) = 3x$ are equal.
Setting them equal gives $x^2 + 1 = 3x$, and collecting the terms gives
$x^2 - 3x + 1 = 0$. The quadratic formula gives two solutions, about
0.38 and about 2.62, and the graphs cross at both. Between them the line
is above the curve, because at $x = 1$ the line is at 3 and the curve is
at 2.

$$
x = \frac{3 \pm \sqrt{5}}{2} \approx 0.38, \ 2.62
$$

## Where do functions turn up in everyday life?

Many things in ordinary life are functions, although nobody calls them
that. The temperature outside your window during one day is a function
of the time. The height of a falling ball is a function of the time
since you let it go.

Seeing this helps you read a graph. If you plot the temperature against
the time, the peaks, the dips and the steep parts all tell you something
about the day.

## Your turn

**What makes a rule a function?** It gives exactly one output for each
allowed input, so the same input can never lead to two different
answers.

**Why is $f(x) = x^2$ a function, even though 3 and $-3$ both give 9?**
Because each input still gives exactly one output. Two different inputs
are allowed to share the same output.

**If $f(x) = 3x - 4$, what is $f(-2)$?** It is
$3 \times (-2) - 4 = -6 - 4 = -10$.

**What is the domain of $f(x) = \frac{1}{x-3}$?** It is all the real
numbers except 3, because at 3 the denominator is zero.

**If $f(x) = x + 1$ and $g(x) = 2x$, what is $g(f(4))$?** The inner
function acts first, so $f(4) = 5$ and then $g(5) = 10$.

## What to take away

A function takes each allowed input to exactly one output. The set of
inputs is the domain, and the set of outputs is the range. The same
function can be given by a rule, a table or a graph, and all three must
agree. Functions can be composed, with the output of one feeding into
another, and the order usually matters.
