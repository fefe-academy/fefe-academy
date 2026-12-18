---
title: "Growth and Decay: Functions in the Real World"
level: 2
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Some things double every year and some things halve every year. The functions that describe them are the same function with different settings, and they are everywhere."
---

What family of functions describes a culture of bacteria doubling every hour, a sample of a radioactive isotope halving every four days, and populations growing and falling? The mathematics underneath all of these is one family of functions, and it is called the **exponential function**.

## What is the shape of an exponential function?

An exponential function has the form

$$
f(x) = a^x
$$

The base $a$ does all the work. $a$ must be positive, and if $a > 1$ the function grows without limit, and if $0 < a < 1$ the function decays toward zero. The value at $x = 0$ is always 1, whatever the base, because anything to the power zero is 1. That single point is where every exponential curve passes through, and it is worth remembering, because it means the starting value is not a free parameter in this form.

The more common form in applications is $f(x) = ab^x$, where $a$ is the starting amount and $b$ is the growth factor, and that is the version you will actually use.

## How do linear growth and exponential growth differ?

The crucial comparison is with a **linear** function, $f(x) = mx + c$, which grows by the same amount each time. The difference is in the increments.

### How does the same 10 percent work two ways?

You start with 100 units.

With linear growth of 10 units per step, the values are 100, 110, 120, 130, and so on, and each step adds exactly 10.

With exponential growth of 10 percent per step, the values are 100, then 100 times 1.1, which is 110, then 110 times 1.1, which is 121, then 121 times 1.1, which is 133.1. Each step adds 10, then 11, then 12.1, and the additions are themselves growing.

$$
f(n) = 100(1.1)^n: \quad 100, 110, 121, 133.1, 146.4
$$

After ten steps the linear version is at 200 while the exponential is at 259, and after thirty steps the linear is at 400 and the exponential is at 1,746. The gap widens without limit, and that is the practical difference.

## How does decay work?

Decay is the same formula with a factor between 0 and 1. A radioactive sample with a **half-life** of 5 days follows $N(t) = N_0 \times (1/2)^{t/5}$, and so does a drug in a bloodstream with a half-life of 4 hours.

### How do you calculate a decaying sample?

A sample has a mass of 200 grams and a half-life of 5 days. The mass after 15 days is $200 \times (1/2)^3$, because 15 days is three half-lives. $(1/2)^3 = 1/8$, and 200 over 8 is 25. The sample has 25 grams left.

$$
m = 200 \times \left(\tfrac{1}{2}\right)^{15/5} = 200 \times \tfrac{1}{8} = 25 \text{ g}
$$

## How does compound interest work?

The most familiar exponential is money. The **compound interest** formula is

$$
A = P\left(1 + \frac{r}{n}\right)^{nt}
$$

Here $P$ is the principal, the amount you start with, $r$ is the annual rate as a decimal, $n$ is the number of times a year the interest is added, and $t$ is the number of years.

### How do you calculate compound interest?

You put 2,000 into an account at 5 percent a year, compounded annually. Then after 10 years the amount is $2000 \times 1.05^{10}$, and $1.05^{10}$ is about 1.629, and so the amount is about 3,258.

$$
A = 2000(1.05)^{10} \approx 2000 \times 1.629 = 3{,}258
$$

The same money at simple interest, where the interest is calculated on the original amount only, would be $2000 + 2000 \times 0.05 \times 10 = 3{,}000$. Compound interest gives you 258 more, and the gap grows with both the rate and the time.

## How do you find the doubling time?

There is a lovely piece of arithmetic that comes out of this, and it is worth knowing because it needs no formula at all. If something grows by a factor $b$ each step, then the number of steps to double is about 70 divided by the percentage growth. The rule of thumb is that money doubles every 70 years at 1 percent, every 35 years at 2 percent, and every 7 years at 10 percent.

The reason is simple. If it doubles in $n$ steps then $b^n = 2$, and $b = 1 + r$, and for small $r$ the binomial expansion gives $(1+r)^n \approx 1 + nr$, so $nr \approx 1$, and $n \approx 1/r$, which is 100 divided by the percentage.

## How do you decide which model to use?

The practical question is how you tell exponential growth apart from linear growth in real data. The test is simple: look at the increments. If the differences between successive values stay roughly constant, the model is linear. If the ratios between successive values stay roughly constant, the model is exponential.

One warning is worth giving. A population that grows exponentially cannot grow that way for long, because resources run out. The famous example is the rabbits of Australia, imported in 1859, whose population was projected to fill the continent within a few decades, and which in fact crashed within about two years when the pasture ran out. The exponential model was never wrong about the mathematics. It was wrong about the assumptions.

## What are the natural base and natural logarithm?

There is one base in this family that is more natural than the others, and it is $e$, which is about 2.71828. It is called the base of the natural logarithms, and it shows up in continuous growth and decay rather than in the discrete steps of a table.

The reason is worth a paragraph, because it is a nice piece of mathematics. If you want a growth rate $r$ that is independent of how finely you divide the time, then you have to work with $\left(1 + \frac{r}{n}\right)^n$, and as $n$ grows that expression approaches $e^r$ whatever $r$ is. $e$ is the only base for which the continuous exponential and the discrete one agree, and that is why every formula for continuous growth uses it.

The **natural logarithm**, written $\ln x$, is the inverse of $e^x$. If you know the growth has been for $t$ years and the amount has gone from $P$ to $A$, then $t = \ln(A/P)$ divided by $r$. Logarithms are the tool for undoing exponentials, and they are how you find the time at which something reached a given value.

## Your turn

**What is the difference between $f(x) = 2^x$ and $g(x) = 2x$?** The first grows by a factor of 2 each time, so the increments double; the second grows by a constant 2, so the increments stay the same.

This lesson is about that family, about how to model with it, and about how to tell exponential growth apart from the ordinary linear growth that it is easily mistaken for.

**A drug has a half-life of 6 hours and you inject 40 mg. How much remains after 12 hours?** Two half-lives, so $40 \times (1/2)^2 = 10$ mg.

**What does $a$ represent in $f(x) = ab^x$?** The starting value at $x = 0$, while $b$ is the growth factor per step.

**You have 1,000 dollars at 7 percent a year compounded annually. What is the amount after 2 years?** $1000 \times 1.07^2 = 1000 \times 1.1449$, which is about 1,145 dollars.

**What test tells you whether a set of data is exponential rather than linear?** Whether the ratios between successive values are roughly constant, rather than the differences.

## What to take away

An exponential function has the form $ab^x$, and the difference from a linear one is in the increments, which themselves grow or shrink. Growth uses a factor above 1, decay uses a factor below 1, and a half-life is just decay with a factor of one half. Compound interest is the most familiar member of the family, and the 70 percent rule gives the doubling time without any formula at all.
