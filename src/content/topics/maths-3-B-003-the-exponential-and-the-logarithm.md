---
title: "The Exponential and the Logarithm"
level: 3
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Some things grow by a factor, not by an amount, and those curves never flatten out. The logarithm is the question you ask when you want to undo that growth."
---
How does a **linear** function differ from an **exponential** function? A **linear** function adds the same amount for every step, and an **exponential** function multiplies by the same factor for every step; that difference sounds small and is enormous, because a linear function stays controllable while an exponential function grows faster and faster forever, or decays toward zero faster and faster.

The **logarithm** is the function that undoes the exponential, and between them they describe radioactive decay, compound interest, bacterial growth, the pH scale, and the way the pressure drops with altitude in the atmosphere.

## What are exponential growth and decay?

An exponential function has the form $f(x) = a \times b^x$, where $a$ is the starting value and $b$ is the **base**, the factor by which the value changes for every unit of $x$. When $b > 1$ the function grows, and when $0 < b < 1$ it decays.

### How do you calculate growth and decay?

A culture of bacteria doubles every hour, and starts with 500 cells. The number after $n$ hours is:

$$
N(n) = 500 \times 2^n
$$

After 10 hours that is $500 \times 1024 = 512{,}000$ cells, and the arithmetic is worth doing out loud: two to the ten is 1024, so the population has multiplied by a factor of about a thousand in ten hours.

The same shape with a base below 1 describes decay.

## What are the natural exponential and the number e?

There is one exponential function with a special status. It is written $e^x$, where $e \approx 2.71828$ is **Euler's number**, and it is the base of what is called the **natural exponential function**. What makes it special is that it is its own derivative, in the sense that the slope of the curve $y = e^x$ at any point equals the height of the curve at that point. That single property is why it appears so often in the laws of physics, because physical laws are usually about rates.

## What is a logarithm?

The **logarithm** of a number $x$ to base $b$ is the exponent you need to raise $b$ to in order to get $x$. In symbols:

$$
\log_b x = y \quad \Longleftrightarrow \quad b^y = x
$$

$\log_2 16 = 4$, because $2^4 = 16$, and $\log_{10} 1000 = 3$, because $10^3 = 1000$. The base 10 logarithm is called the **common logarithm** and is the one on old slide rules and log tables, and the base $e$ logarithm is written $\ln x$ and is called the **natural logarithm**.

The reason logarithms matter is one remarkable identity, which says that the logarithm of a product is the sum of the logarithms:

$$
\log_b(xy) = \log_b x + \log_b y
$$

That turns multiplication into addition, and it is the reason John Napier could help navigators in 1614 with tables that turned a multiplication into a sum of two lookups.

### How do you use the laws of logarithms?

You want to solve $2^x = 40$. Take the natural logarithm of both sides, which gives $x\ln 2 = \ln 40$, and then divide:

$$
x = \frac{\ln 40}{\ln 2} = \frac{3.689}{0.693} = 5.32
$$

The check is direct: $2^{5.32} \approx 40$. The answer is not a round number, and that is normal, because exponential equations rarely have tidy answers.

## How do you solve exponential and logarithmic equations?

The rule of thumb is that you take a logarithm of both sides whenever the unknown is in the exponent, and you exponentiate both sides whenever the unknown is inside a logarithm.

$e^{2x} = 7$ becomes $2x = \ln 7 = 1.946$, giving $x = 0.97$.

$3 \log(x) = 6$ becomes $\log(x) = 2$, so $x = 100$ in base 10.

## Where do the two curves meet?

The graph of $y = b^x$ and the graph of $y = \log_b x$ are reflections of each other in the line $y = x$, and they cross on that line at the point $(1, 1)$. The exponential is always above the horizontal axis and always increasing, and the logarithm is always increasing and always defined only for positive arguments.

## What are the laws of logarithms?

The three laws that make the logarithm useful come from the three laws of exponents, and they are worth writing out because you will use them constantly.

The product law says $\log_b(xy) = \log_b x + \log_b y$, and the quotient law says $\log_b\left(\frac{x}{y}\right) = \log_b x - \log_b y$, and the power law says $\log_b(x^n) = n\log_b x$.

### How do you simplify a logarithm?

You want to write $\log_{10}\left(\frac{x^3 \sqrt{y}}{z^2}\right)$ as a sum of simple logarithms. The power law takes the 3 and the half outside, and the quotient law splits the fraction, and the product law splits the product:

$$
\log_{10}\left(\frac{x^3 \sqrt{y}}{z^2}\right) = 3\log_{10} x + \frac{1}{2}\log_{10} y - 2\log_{10} z
$$

## How do you change the base of a logarithm?

There is rarely an inverse key for the base you want, and the **change of base** formula gets around that:

$$
\log_b x = \frac{\log_{10} x}{\log_{10} b} = \frac{\ln x}{\ln b}
$$

$\log_2 10$ becomes $\frac{\ln 10}{\ln 2} = \frac{2.303}{0.693} = 3.32$, and any calculator can do that even if it only has a natural logarithm key.

## Why do the sciences lean on both?

In chemistry, pH is a negative logarithm, $\text{pH} = -\log_{10}[H^+]$, and that is why the pH scale runs from 0 to 14 and not from 1 to 100. In physics, the pressure of the atmosphere falls off exponentially with altitude, and the radioactive decay of a sample is exponential, and the decay of the amplitude in a damped oscillator is exponential.

In biology, a culture in the exponential phase of its growth doubles on a fixed schedule, and the time to double is called the **doubling time**.

Exponential decay also describes the loss of a drug from a body, and the loss of heat from a cooling object, and the fading of a capacitor's charge, and the fade of an isotope used in medicine. In all of these the constant that appears is the ratio of the rate of loss to the amount left, and it is called the **decay constant**, and for radioactive decay it is linked to the half-life by $\lambda = \frac{\ln 2}{t_{1/2}}$.

The logarithms turn those into numbers you can actually use. The pH of a solution is a negative logarithm of a concentration that might be $3.2 \times 10^{-5}$ moles per liter, and writing that as a pH of 4.49 is what makes the number usable at all, because it puts the whole range of possible acidities on a scale from 0 to 14 that a person can hold in their head.

A whisper and a shout differ by a factor of a million in intensity, and the decibel scale compresses that into a difference of 60 decibels.

## Your turn

**A sample of 400 atoms has a half-life of 3 days. How many remain after 12 days?** Four half-lives give a factor of $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$, so 400 divided by 16 is 25 atoms.

**What is $\log_5 125$?** It is 3, because $5^3 = 125$.

**Solve $4^x = 64$.** Taking logarithms gives $x \ln 4 = \ln 64$, so $x = \frac{\ln 64}{\ln 4} = \frac{4.159}{1.386} = 3$.

**Why is pH a logarithmic scale rather than a linear one?** Because the hydrogen ion concentration spans many orders of magnitude, and the logarithm turns that huge range into a short readable scale.

**What is the difference between $\log_2 8$ and $\log_8 2$?** The first is 3, because $2^3 = 8$, and the second is $\frac{1}{3}$, because $8^{1/3} = 2$.

## What to take away

An exponential function multiplies by a fixed factor for every step, and it grows or decays faster and faster rather than settling down. The logarithm is its inverse, and the law that turns products into sums is what made it valuable for four centuries. $e$ is the base that physics prefers, because it is its own derivative.
