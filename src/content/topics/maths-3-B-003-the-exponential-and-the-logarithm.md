---
title: "The Exponential and the Logarithm"
level: 3
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Some things grow by a factor instead of an amount, and their curves get steeper and steeper. The logarithm is the question you ask when you want to undo that growth."
---
How does a **linear** function differ from an **exponential** function?
A linear function adds the same amount at every step, and an exponential
function multiplies by the same factor at every step. Start both at 100.
If you add 10 each time, you reach 600 after fifty steps, and if you
multiply by 1.1 each time, you pass 11,000. When the factor is smaller
than 1, an exponential function shrinks instead. It falls quickly at
first and then more and more slowly toward zero, as in 100, 50, 25,
12.5.

The **logarithm** is the function that undoes the exponential. Between
them they describe radioactive decay, compound interest, the growth of
bacteria, the pH scale, and the way air pressure drops with altitude.

## What are exponential growth and decay?

An exponential function has the form $f(x) = a \times b^x$, where $a$ is the starting value and $b$ is the **base**, the factor by which the value changes for every unit of $x$. When $b > 1$ the function grows, and when $0 < b < 1$ it decays.

### How do you calculate growth and decay?

A culture of bacteria starts with 500 cells and doubles every hour. The
number after $n$ hours is:

$$
N(n) = 500 \times 2^n
$$

After 10 hours that is $500 \times 1{,}024 = 512{,}000$ cells. Two to
the power of 10 is 1,024, so ten doublings make the population about a
thousand times larger.

The same formula with a base below 1 describes decay. With a base of
$\frac{1}{2}$, for example, the value halves at every step.

## What are the natural exponential and the number e?

One exponential function has a special status. It is written $e^x$,
where $e \approx 2.71828$ is **Euler's number**, and it is called the
**natural exponential function**. What makes it special is that it is
its own derivative, which means that the slope of the curve $y = e^x$ at
any point equals the height of the curve at that point. Many laws of
physics are about rates of change, and that is why $e$ turns up in them
so often.

## What is a logarithm?

The **logarithm** of a number $x$ to the base $b$ is the exponent that
turns $b$ into $x$. In symbols:

$$
\log_b x = y \quad \Longleftrightarrow \quad b^y = x
$$

For example, $\log_2 16 = 4$ because $2^4 = 16$, and
$\log_{10} 1{,}000 = 3$ because $10^3 = 1{,}000$. The logarithm to the
base 10 is called the **common logarithm**, and it is the one you find
on slide rules and in old tables. The logarithm to the base $e$ is
written $\ln x$ and is called the **natural logarithm**.

Logarithms became important because of one identity. The logarithm of a
product is the sum of the logarithms:

$$
\log_b(xy) = \log_b x + \log_b y
$$

That turns a multiplication into an addition. John Napier published the
first tables of logarithms in 1614, and with them astronomers and
navigators could multiply two long numbers by looking up two entries and
adding them.

### How do you solve an equation with a logarithm?

You want to solve $2^x = 40$. Take the natural logarithm of both sides, which gives $x\ln 2 = \ln 40$, and then divide:

$$
x = \frac{\ln 40}{\ln 2} = \frac{3.689}{0.693} = 5.32
$$

You can check it directly, because $2^{5.32} \approx 40$. The answer is
not a round number, and most exponential equations are like that.

## How do you solve exponential and logarithmic equations?

When the unknown is in an exponent, take a logarithm of both sides. When
the unknown is inside a logarithm, turn both sides into exponents.

For example, $e^{2x} = 7$ becomes $2x = \ln 7 = 1.946$, so $x = 0.97$.

In the same way, $3\log_{10} x = 6$ becomes $\log_{10} x = 2$, so
$x = 10^2 = 100$.

## How are the two graphs related?

Each function undoes the other, so the graphs of $y = b^x$ and
$y = \log_b x$ are reflections of each other in the line $y = x$. The
exponential passes through $(0, 1)$ and the logarithm passes through
$(1, 0)$. With the usual bases, 2, $e$ and 10, the two curves never
meet. When the base is greater than 1, both functions always increase,
and when it is between 0 and 1, both always decrease. The exponential is
positive everywhere, and the logarithm is defined only for positive
numbers.

## What are the laws of logarithms?

Three laws make the logarithm useful, and each one comes from a law of
exponents.

The product law says $\log_b(xy) = \log_b x + \log_b y$. The quotient
law says $\log_b\left(\frac{x}{y}\right) = \log_b x - \log_b y$. The
power law says $\log_b(x^n) = n\log_b x$.

### How do you break up a complicated logarithm?

You want to write $\log_{10}\left(\frac{x^3 \sqrt{y}}{z^2}\right)$ as a
sum of simple logarithms. The quotient law splits the fraction, the
product law splits the top of it, and the power law brings the exponents
3, $\frac{1}{2}$ and 2 to the front:

$$
\log_{10}\left(\frac{x^3 \sqrt{y}}{z^2}\right) = 3\log_{10} x + \frac{1}{2}\log_{10} y - 2\log_{10} z
$$

## How do you change the base of a logarithm?

A calculator usually has keys for the bases 10 and $e$ only. The
**change of base** formula gives you any other base:

$$
\log_b x = \frac{\log_{10} x}{\log_{10} b} = \frac{\ln x}{\ln b}
$$

For example, $\log_2 10$ becomes
$\frac{\ln 10}{\ln 2} = \frac{2.303}{0.693} = 3.32$.

## Why do the sciences use both?

In chemistry, pH is a negative logarithm, $\text{pH} = -\log_{10}[\mathrm{H^+}]$.
One step on the pH scale is therefore a factor of 10, so a solution at
pH 3 has ten times the hydrogen ion concentration of one at pH 4. In
physics, the pressure of the air falls roughly exponentially with
altitude, and so do the activity of a radioactive sample and the swings
of a lightly damped pendulum as time goes by.

In biology, a culture in the exponential phase of its growth doubles at
regular intervals, and the time it takes to double is called the
**doubling time**.

Exponential decay also describes how many drugs leave the body, how a
hot drink cools toward the temperature of the room, and how a capacitor
loses its charge. In each case, the rate of the loss is proportional
to what is left. The number that links the two is called the **decay constant** $\lambda$, and it is related to the half-life by
$\lambda = \frac{\ln 2}{t_{1/2}}$.

Logarithms turn awkward numbers into ones you can hold in your head. A
hydrogen ion concentration of $3.2 \times 10^{-5}$ moles per liter
becomes a pH of 4.49. Most solutions in water have a pH between 0 and
14, and very concentrated acids and bases can go beyond both ends.

A whisper and a shout differ by a factor of about a million in
intensity, and on the decibel scale that is a difference of 60 decibels.

## Your turn

**A radioactive sample of 400 milligrams has a half-life of 3 days. How
much of it remains after 12 days?** That is four half-lives, which
leaves $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$ of the sample, or 25
milligrams.

**What is $\log_5 125$, and why?** It is 3, because you have to raise 5
to the third power to get 125.

**What value of $x$ solves $4^x = 64$?** Taking logarithms gives
$x \ln 4 = \ln 64$, so
$x = \frac{\ln 64}{\ln 4} = \frac{4.159}{1.386} = 3$.

**Why is pH a logarithmic scale instead of a linear one?** Because
hydrogen ion concentrations span many powers of ten, and the logarithm
turns that huge range into a short, readable scale.

**What is the difference between $\log_2 8$ and $\log_8 2$?** The first is 3, because $2^3 = 8$, and the second is $\frac{1}{3}$, because $8^{1/3} = 2$.

## What to take away

An exponential function multiplies by a fixed factor at every step. It
grows faster and faster when the factor is above 1, and it falls more
and more slowly toward zero when the factor is below 1. The logarithm
undoes it, and it turns products into sums, which is what made it so
valuable for calculating by hand. The base $e$ is the natural choice in
physics, because the slope of $e^x$ equals its height.
