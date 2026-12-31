---
title: "Estimation and the Error in It"
level: 2
subject: maths
unit: "A"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every number you compute carries an error, and knowing how big that error is turns a rough answer into a defensible one."
---

How far off is an answer of 47 kilograms? If the scale reads to the
nearest kilogram, the true value is somewhere between 46.5 and 47.5.
Writing 47.3 would claim a precision that the scale does not have.

This lesson is about saying how large an error can be, following it
through a calculation, and making a useful estimate when you have no
measurement at all.

## What are absolute and relative error?

The **absolute error** of a measurement is the size of the gap between
the measured value and the true one. You rarely know the true value, so
in practice you use the uncertainty, the largest gap you expect. The
**relative error** is the absolute error divided by the size of the
quantity. It is a fraction or a percentage, and it says how good the
measurement is compared with the size of the thing measured.

### How do you compare the errors of two measurements?

You measure a table with a ruler and get 120.0 centimeters, and you
measure a book with the same ruler and get 2.4 centimeters. Each reading
is uncertain by 0.1 centimeters. The absolute errors are the same, and
the relative errors are very different.

$$
\frac{0.1}{120} \approx 0.0008 = 0.08\%, \qquad \frac{0.1}{2.4} \approx 0.042 = 4.2\%
$$

The ruler is good enough for the table and rather poor for the book. To
measure the book as well as the table, you would need an instrument that
is uncertain by only about 0.002 centimeters, such as a micrometer.

## How do errors combine when you do arithmetic?

Errors carry through a calculation, and two simple rules tell you how.

When you **add** or **subtract** two measurements, the absolute errors
add in the worst case, which is when both of them push the result the
same way. Suppose one length is 30.0 centimeters, plus or minus 0.5, and
another is 12.0 centimeters, plus or minus 0.2. Their sum is 42.0
centimeters, plus or minus 0.7. The error of the sum is larger than the
error of either part.

When you **multiply** or **divide**, the relative errors add instead. If
one factor is 3 percent too large and the other is 2 percent too large,
the product is too large by a factor of $1.03 \times 1.02 = 1.0506$,
which is about 5 percent. A long chain of multiplications builds up
error quickly, and the least certain measurement in it usually sets the
accuracy of the result.

### How do you calculate the error of a product?

You measure a rectangle as 12.0 centimeters by 8.0 centimeters, each with an uncertainty of 0.1 centimeters. The area is 96.0 square centimeters. The relative uncertainty of the length is 0.1 over 12, which is 0.83 percent, and of the width 0.1 over 8, which is 1.25 percent. These add, giving 2.08 percent, and the absolute error in the area is 2.08 percent of 96, which is about 2.0 square centimeters.

$$
\frac{\Delta A}{A} \approx \frac{0.1}{12} + \frac{0.1}{8} = 0.0208, \qquad \Delta A \approx 0.0208 \times 96 \approx 2.0 \text{ cm}^2
$$

## What are point estimates and interval estimates?

There are two ways to give an answer when you do not know the exact value, and they are called the **point estimate** and the **interval estimate**.

A point estimate is a single number, such as the mean of repeated
measurements. An interval estimate is a range that is likely to contain
the true value.

The interval is usually the better answer, because it carries
information that the point does not. "The length is 24.0 centimeters"
gives no idea of how far off it might be. "The length is between 23.8
and 24.2 centimeters" does.

### How do you find a range from repeated readings?

You measure a length five times and get 23.9, 24.1, 24.0, 23.8 and 24.2
centimeters. The total is 120.0, so the mean is 24.0 centimeters. The
readings spread from 23.8 to 24.2, and a sensible interval estimate is
24.0 plus or minus 0.2 centimeters.

## How do you estimate when you have no measurements?

Sometimes you have nothing to measure and you need a number anyway. An
estimate built from a few rough facts, each rounded to something easy,
is called a **Fermi estimate**, after the physicist Enrico Fermi, who
was famous for them.

### How do you make a Fermi estimate?

Estimate the mass of an adult. Picture the body as a box 1.7 meters
tall, 0.4 meters wide and 0.2 meters deep. The volume of the box is 1.7
times 0.4 times 0.2, or 0.136 cubic meters. A body barely floats in
water, so its density is close to that of water, 1,000 kilograms per
cubic meter, and the mass comes out at about 140 kilograms. Most adults
are between 50 and 100 kilograms. The box is too big, because a body
does not fill its corners, but the estimate has the right order of
magnitude and is only about a factor of two too high.

A Fermi estimate does not have to be accurate. It has to be quick and of
roughly the right size, and then it can catch a large mistake in a more
careful calculation.

## What is overconfidence?

Most people are **overconfident**, which means that they trust their
estimates too much. In well-known experiments, people answered questions
with a range that they were 90 percent sure was right, and the true
value fell outside the range far more often than 1 time in 10. The
remedy is to make your ranges wider than feels natural, and to check
them against the facts afterward, so that you learn how far off you tend
to be.

## Your turn

**A value is 25.4 with an uncertainty of 0.5. What is its relative
error?** It is $\frac{0.5}{25.4}$, which is about 0.02, or 2 percent.

**Two measurements, $5.0 \pm 0.2$ and $12.0 \pm 0.5$, are added. What is
the uncertainty of the sum?** In the worst case the absolute errors add,
so it is $0.2 + 0.5 = 0.7$, and the sum is $17.0 \pm 0.7$.

**Why do relative errors add when you multiply?** Because
$(1 + a)(1 + b) = 1 + a + b + ab$. When $a$ and $b$ are small, $ab$ is
tiny, so the product is off by about $a + b$.

**What does an interval estimate tell you that a point estimate does
not?** It tells you how far off the answer might be, so you can judge
whether it is good enough for your purpose.

**A Fermi estimate turns out to be a million times too large. What does
that tell you?** It is six orders of magnitude off, so at least one of
its steps is badly wrong, and you have to check them one by one.

## What to take away

Absolute error has the unit of the measurement, and relative error
compares it with the size of the thing measured. In the worst case,
absolute errors add when you add or subtract, and relative errors add
when you multiply or divide. A point estimate is a single number and an
interval estimate is a range, which is usually the more honest answer. A
Fermi estimate gives the right order of magnitude from a few rough
facts. Most people trust their estimates too much, so give a range and
check it.
