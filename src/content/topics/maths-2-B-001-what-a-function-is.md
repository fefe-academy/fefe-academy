---
title: "What a Function Is"
level: 2
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A function is a machine with one input and exactly one output. That single idea turns a pile of numbers into a rule you can reason about."
---

What is a function? Take a machine into which you drop a number and out of which comes a number. Every time you drop in the same number, the same number comes out. The machine might be "multiply by 3", or "square it", or "add 1 and divide by 2". That machine is a **function**, and it is one of the most useful ideas in mathematics.

This lesson is about what functions are, what they can and cannot do, and how to write them down.

## What is the definition of a function?

A function $f$ takes an input, called the **argument** or the **input**, and produces exactly one output, called the **value** or the **image**. The set of all allowed inputs is the **domain**, and the set of all outputs produced is the **range**.

The word that does the work in that definition is "exactly one". It is a restriction, not a description of something convenient. A rule that gives two different answers for the same input is not a function, no matter how useful you find it.

### How do you test a rule as a function?

You are given the rule "the square of the input, or 5 if the input is 3", and asked whether it is a function. You look for an input that gives two answers. For the input 3, the rule says both "the square of 3, which is 9" and "5", so the input 3 produces two different outputs, and so the rule is not a function.

$$
f(3) = 3^2 = 9 \quad \text{and} \quad f(3) = 5
$$

By contrast, "the square of the input" gives exactly one output for every input, so that one is a function, with domain all the real numbers and range all the numbers from 0 upward, because you cannot square a real number and get a negative one.

## What are the three ways to write a function?

The same function can be written down in three different ways, and each one shows you something different.

The **rule** is the algebraic form, like $f(x) = x^2 + 1$. The **table** lists some input-output pairs. The **graph** is the picture of the set of points.

### How do you write the same function three ways?

Take $f(x) = 2x + 1$.

The rule is $f(x) = 2x + 1$, with domain all the real numbers, and range also all the real numbers, since $2x + 1$ takes every value as $x$ varies.

The table is $f(0) = 1$, $f(1) = 3$, $f(2) = 5$, and $f(-1) = -1$.

The graph is the straight line through those points, with a slope of 2 and an intercept of 1.

| $x$ | 0 | 1 | 2 | -1 |
|---|---|---|---|---|
| $f(x)$ | 1 | 3 | 5 | -1 |

The three descriptions must agree, and if they do not, one of them is wrong.

## What functions are not given by formulas?

A function does not have to be given by a formula at all. The definition only requires one output per input. "The number of days in each month" is a function, defined on the months and giving 31, 28, 30 and so on.

This matters more than it sounds, because the definition of a function is about the pairing and not about the form. A computer scientist who says a function is a mapping from one set to another, with each input having exactly one output, has the same idea with different vocabulary.

## What can a function not do?

Two things are worth saying explicitly, because both are common misconceptions.

The first is that a function cannot have two outputs for one input, but it can perfectly well have two inputs with the same output. $f(x) = x^2$ sends 3 to 9 and minus 3 to 9 as well, and that is completely fine. The test for a function is about outputs, not inputs.

The second is that a function does not have to be smooth, or continuous, or even nice. The function that sends each real number to 0 if it is rational and to 1 if it is irrational is a perfectly good function, and it is a famous example because it has no limit anywhere.

## What does composition of functions mean?

One last piece of machinery, and it is the one that makes functions worth studying. You can feed the output of one function into another, and that is called **composition**, written $f(g(x))$.

### How do you compose two functions?

Let $f(x) = x + 1$ and $g(x) = 2x$. Then $f(g(x))$ means you apply $g$ first and then $f$. $g(3) = 6$, and then $f(6) = 7$. Algebraically, $f(g(x)) = g(x) + 1 = 2x + 1$.

$$
f(g(x)) = 2x + 1, \qquad f(g(3)) = 7
$$

The order matters, because $g(f(x))$ is a different function: $g(f(x)) = 2(x+1) = 2x + 2$. This is exactly the order of operations, showing up in a new place.

## Why is the definition stated this way?

It is worth pausing on why the definition insists on exactly one output, because it looks like an arbitrary restriction until you see what it buys.

The reason is that a function is a **rule**, and a rule that gives different answers for the same question is not a rule at all. Once you have a rule like that, you can chain it, and you can substitute, and you can compose it with other rules. Every one of those operations depends on the input determining the output uniquely.

The second thing it buys is the ability to talk about a function's behavior without knowing its formula. A function can be given entirely as a table, and the table is enough to determine everything about it.

## What is the language of functions?

The vocabulary around functions is precise and worth using exactly.

An expression like $f(x) = x^2 + 1$ is read "f of x equals x squared plus one", and the $x$ on the right is a **dummy variable**, because it is a placeholder that could be called anything. The set of inputs the function accepts is its **domain**, and the set of outputs it actually produces is its **range**, and the domain of $f(x) = x^2 + 1$ is all the reals while its range is all the reals from 1 upward.

When two functions are given by rules and you want to know when they agree, you solve $f(x) = g(x)$, and the solutions are the **intersection points** of their graphs. When you want to know when one is above the other, the same equation tells you the boundary and the graphs tell you which side is which.

### How do you find where two functions meet?

You want the points where $f(x) = x^2 + 1$ and $g(x) = 3x$ are equal. You set the right-hand sides equal and solve: $x^2 + 1 = 3x$, so $x^2 - 3x + 1 = 0$. The quadratic formula gives $x = \frac{3 \pm \sqrt{9 - 4}}{2} = \frac{3 \pm \sqrt{5}}{2}$, which is about 0.38 and about 2.62. At those two values the curves cross, and between them one is above the other.

$$
x = \frac{3 \pm \sqrt{5}}{2} \approx 0.38, \ 2.62
$$

## Are functions found everywhere?

It is worth noticing how many things in ordinary life are already functions without anyone calling them that. The temperature at a given hour of the day is a function of the hour. The height of a ball is a function of the time since it was dropped.

The practical value of seeing this is that it tells you what a graph of the thing means. If you plot temperature against time, every feature of the graph, the peaks, the troughs, the rate of change, is a fact about the process.

## Your turn

**What makes a rule a function?** Each allowed input produces exactly one output.

**Is $f(x) = x^2$ a function even though 3 and -3 both give 9?** Yes, because the restriction is on outputs, not inputs, and each input still gives exactly one output.

**If $f(x) = 3x - 4$, what is $f(-2)$?** Six minus 4, which is 2.

**What is the domain of $f(x) = \frac{1}{x-3}$?** All real numbers except 3, because at 3 the denominator is zero.

**If $f(x) = x + 1$ and $g(x) = 2x$, what is $g(f(4))$?** $f(4) = 5$, and then $g(5) = 10$.

## What to take away

A function takes each allowed input to exactly one output, and the set of inputs is the domain and the set of outputs is the range. The same function can be given by a rule, a table or a graph, and all three must agree. Functions may be composed, one feeding into another, and the order of composition matters.
