---
title: "Growth and Decay: Functions in the Real World"
level: 2
subject: maths
unit: "H"
order: 13
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Some things double every year and some things halve every year. The functions that describe them are the same function with different settings, and they are everywhere."
---

What do a culture of bacteria that doubles every hour and a radioactive
sample that halves every four days have in common? Each one changes by
the same factor in equal steps of time. The functions that describe them
belong to one family, the **exponential functions**, and so does the
function for money in a savings account.

This lesson shows how to build a model with that family, and how to tell
exponential growth apart from the linear growth it is often mistaken
for.

## What does an exponential function look like?

An exponential function has the form

$$
f(x) = a^x
$$

The base $a$ is a positive number other than 1. If $a > 1$ the function
grows without limit, and if $0 < a < 1$ it shrinks toward zero. At
$x = 0$ the value is always 1, because any positive number to the power
zero is 1, so every curve of this form passes through the point
$(0, 1)$.

Real quantities seldom start at 1, so in practice you use $f(x) = ab^x$,
where $a$ is now the starting amount and $b$ is the growth factor.

## How do linear growth and exponential growth differ?

A **linear** function changes by the same amount in every step. An
exponential function changes by the same factor in every step.

### How do 10 units and 10 percent compare?

Start with 100 units.

With linear growth of 10 units per step, the values are 100, 110, 120,
130, and so on. Each step adds exactly 10.

With exponential growth of 10 percent per step, you multiply by 1.1 each
time, and the values are 100, 110, 121, 133.1, and so on. The steps add
10, then 11, then 12.1, so the additions themselves keep growing.

$$
f(n) = 100(1.1)^n: \quad 100, 110, 121, 133.1, 146.4
$$

After ten steps the linear version is at 200 and the exponential one is
at 259. After thirty steps they are at 400 and 1,745. The gap widens
without limit.

## How does exponential decay work?

Decay uses the same formula with a factor between 0 and 1. A radioactive
sample with a **half-life** of 5 days follows
$N(t) = N_0 \times \left(\frac{1}{2}\right)^{t/5}$, with $t$ in days. A
drug that has a half-life of 4 hours in the blood follows the same
formula, with a 4 in place of the 5 and $t$ in hours.

### How do you calculate a decaying sample?

A sample has a mass of 200 grams and a half-life of 5 days. Fifteen days
is three half-lives, so the mass is halved three times.

$$
m = 200 \times \left(\tfrac{1}{2}\right)^{15/5} = 200 \times \tfrac{1}{8} = 25 \text{ g}
$$

## How does compound interest work?

Money in a savings account is the most familiar example of exponential
growth. The formula for **compound interest** is

$$
A = P\left(1 + \frac{r}{n}\right)^{nt}
$$

Here $P$ is the principal, the amount you start with, $r$ is the annual rate as a decimal, $n$ is the number of times a year the interest is added, and $t$ is the number of years.

### How do you calculate compound interest?

You put 2,000 dollars into an account at 5 percent a year, and the
interest is added once a year. After 10 years the amount is
$2000 \times 1.05^{10}$, and $1.05^{10}$ is about 1.629, so you have
about 3,258 dollars.

$$
A = 2000(1.05)^{10} \approx 2000 \times 1.629 = 3{,}258
$$

With simple interest, which is calculated on the original amount only,
you would have $2000 + 2000 \times 0.05 \times 10 = 3{,}000$ dollars.
Compound interest gives you 258 dollars more, and the gap grows with
both the rate and the time.

## How long does it take to double?

A quick rule answers that, and it is called the **rule of 70**. The
number of steps it takes to double is about 70 divided by the percentage
growth per step. Money doubles in about 70 years at 1 percent, in about
35 years at 2 percent, and in about 7 years at 10 percent.

The rule comes from the natural logarithm, which is explained at the end
of this lesson. If something doubles in $n$ steps at a rate $r$, then
$(1 + r)^n = 2$, and solving for $n$ gives
$n = \frac{\ln 2}{\ln(1 + r)}$. For a small rate, $\ln(1 + r)$ is very
close to $r$. The top is $\ln 2 \approx 0.693$, so $n$ is about
$\frac{0.693}{r}$, which is 69 divided by the percentage. People use 70
because it is easier to divide.

## How do you decide which model to use?

How do you tell exponential growth from linear growth in real data?
Compare each value with the one before it. If the differences stay
roughly constant, the growth is linear. If the ratios stay roughly
constant, it is exponential.

Nothing real grows exponentially for long. A single bacterium that
divided every 20 minutes would outweigh the Earth in less than two days.
In a real flask the growth slows down within hours, because the food
runs out. The mathematics of the model is right, but it assumes that
nothing limits the growth, and that is true only at the beginning.

## What are the number e and the natural logarithm?

One base is more convenient than all the others. It is the number $e$,
about 2.71828, and it belongs to growth that happens continuously
instead of in separate steps.

You meet it when interest is added more and more often. At a yearly rate
$r$ divided into $n$ steps, a year multiplies the money by
$\left(1 + \frac{r}{n}\right)^n$. As $n$ grows, that factor gets closer
and closer to $e^r$. Any positive base can describe continuous growth,
because $b^t = e^{t \ln b}$, but the function $e^x$ has a property that
no other base gives: its rate of change at every point is equal to its
value there.

The **natural logarithm**, written $\ln x$, undoes $e^x$. If an amount
grows continuously at a rate $r$ from $P$ to $A$, then $A = Pe^{rt}$,
and the time it took is $t = \frac{\ln(A/P)}{r}$. That is how you find
the moment at which something reaches a given value.

## Your turn

**What is the difference between $f(x) = 2^x$ and $g(x) = 2x$?** The
first is multiplied by 2 at every step, so its increases keep doubling.
The second goes up by 2 at every step, so its increases stay the same.

**A drug has a half-life of 6 hours, and the dose is 40 milligrams. How
much is left after 12 hours?** Twelve hours is two half-lives, so
$40 \times \left(\frac{1}{2}\right)^2 = 10$ milligrams are left.

**What do $a$ and $b$ stand for in $f(x) = ab^x$?** $a$ is the starting
value at $x = 0$, and $b$ is the factor that the value is multiplied by
at each step.

**You have 1,000 dollars at 7 percent a year, compounded annually. How
much do you have after 2 years?** You have
$1000 \times 1.07^2 = 1000 \times 1.1449$, which is about 1,145 dollars.

**How can you tell from data whether growth is exponential or linear?**
In exponential growth the ratios between successive values stay roughly
constant, and in linear growth the differences do.

## What to take away

An exponential function has the form $ab^x$, and it changes by the same
factor in every step, while a linear function changes by the same
amount. A factor above 1 gives growth and a factor below 1 gives decay,
and a half-life is the time in which an amount falls to half. Compound
interest is the most familiar example, and the rule of 70 gives its
doubling time: divide 70 by the percentage rate. In the real world
exponential growth always runs into a limit.
