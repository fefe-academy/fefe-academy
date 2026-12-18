---
title: "Estimation and the Error in It"
level: 2
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every number you compute carries an error, and knowing how big that error is turns a rough answer into a defensible one."
---

The answer is 47.3 kilograms. And how far off is that? And if you measured with a scale that reads to the nearest kilogram, then the true value is somewhere between 46.5 and 47.5, and saying "47.3 kilograms" without saying that is claiming a precision you do not have.

And this lesson is about the error in an answer: how to measure it, how to write it down, and how to use an estimate when a precise number is impossible.

## Absolute and relative error

And the **absolute error** in a measurement is the size of the gap between the measured value and the true value. And the **relative error** is that gap divided by the true value, which makes it a fraction, and which is the more useful of the two, because it says how good the measurement is compared with the size of the thing measured.

### Worked calculation: comparing two measurements

And a ruler measures a length as 24.0 centimeters with an uncertainty of 0.1 centimeters, and a caliper measures the same length as 24.03 centimeters with an uncertainty of 0.01 centimeters. And the absolute errors are 0.1 and 0.01 centimeters, and the relative errors are 0.1 over 24, which is about 0.42 percent, and 0.01 over 24, which is about 0.04 percent.

$$
\delta_{\text{rel}} = \frac{0.1}{24} \approx 0.0042 = 0.42\%, \qquad \frac{0.01}{24} \approx 0.04\%
$$

And the caliper is ten times better in absolute terms and ten times better in relative terms, and here the two measures happen to agree. And when a cheap instrument and an expensive one give different answers, the relative error is what tells you which to trust for which purpose.

## Propagating errors

And errors do not stay put when you do arithmetic. And they combine according to rules that are worth knowing, because they tell you how careful you need to be at each stage.

And when you **add** or **subtract** two measurements, the absolute errors add, because the worst case is when both are wrong in the same direction. And so adding 30.0 plus 12.0 gives a result whose absolute error is the sum of the two, which is 0.5 plus 0.2, that is, 0.7. And this is the rule that catches people, because the sum is given to one decimal place but its error now spans more than one.

And when you **multiply** or **divide**, the relative errors add instead. And so if one factor is 3 percent uncertain and the other is 2 percent uncertain, the product is about 5 percent uncertain. And this is why a chain of many multiplications accumulates error quickly, and why the worst-determined measurement in a chain tends to set the accuracy of the whole.

### Worked calculation: error in a product

And you measure a rectangle as 12.0 centimeters by 8.0 centimeters, each with an uncertainty of 0.1 centimeters. And the area is 96.0 square centimeters. And the relative uncertainty of the length is 0.1 over 12, which is 0.83 percent, and of the width 0.1 over 8, which is 1.25 percent. And these add, giving 2.08 percent, and the absolute error in the area is 2.08 percent of 96, which is about 2.0 square centimeters.

$$
\frac{\Delta A}{A} \approx \frac{0.1}{12} + \frac{0.1}{8} = 0.0208, \qquad \Delta A \approx 0.0208 \times 96 \approx 2.0 \text{ cm}^2
$$

## Point estimates and interval estimates

And there are two ways to give an answer when you do not know the exact value, and they are called the **point estimate** and the **interval estimate**.

And a point estimate is a single number you believe to be close, and it is what you get when you take the mean of repeated measurements. And an interval estimate is a range, and it says how confident you are.

And the reason the interval is usually the better answer is that it carries information the point does not. And "the length is 24.0 centimeters" and "the length is between 23.5 and 24.5 centimeters" are not equally informative, and the second one is honest about what you know.

### Worked calculation: a range from repeated readings

And you measure a length five times and get 23.9, 24.1, 24.0, 23.8 and 24.2 centimeters. And the mean is the total, which is 120.0, divided by 5, which is 24.0 centimeters. And the readings spread from 23.8 to 24.2, so a sensible interval estimate is 24.0 plus or minus 0.2 centimeters, and that is much more defensible than the bare mean.

## Estimating when you have nothing

And sometimes you have no measurements at all, and you need a number anyway, and that is a **Fermi problem**: an estimate made from the fewest possible facts, each one rounded to something friendly.

### Worked calculation: a Fermi problem

And estimate the mass of a human. And you know a typical human is roughly a box 1.7 meters tall, 0.4 meters wide and 0.2 meters deep, and treating the body as that box gives a volume of 1.7 times 0.4 times 0.2, which is 0.136 cubic meters. And the density of the body is close to that of water, which is 1,000 kilograms per cubic meter. And so the mass is about 0.136 times 1,000, which is about 140 kilograms, and the real answer for an adult is in the 60 to 100 kilogram range, so the estimate is the right order of magnitude and about a factor of two too big.

And that is the point of a Fermi estimate. And it does not need to be accurate. And it needs to be right in its order of magnitude and fast enough to do in your head, and then the exact calculation becomes a check rather than a source of truth.

## Overconfidence

And one warning is worth including. And human estimators are systematically **overconfident**, which means they routinely believe their rough guesses are better than they are, and the studies of this show that people consistently overestimate how often their estimates land within a factor of two. And the fix is not to stop estimating but to give a range, and to check the range against reality afterwards, because the estimate that never gets checked is the one that goes wrong.

## Your turn

**A value is 25.4 with an uncertainty of 0.5. What is the relative error?** $0.5/25.4$, which is about 2 percent.

**Two measurements of 5.0 and 12.0 have uncertainties of 0.2 and 0.5. What is the uncertainty in their sum?** The absolute errors add, so $0.2 + 0.5 = 0.7$, giving 17.0 plus or minus 0.7.

**Why do relative errors add when you multiply?** Because the fractional error in a product is roughly the sum of the fractional errors in the factors.

**What is the advantage of an interval estimate over a point estimate?** It states how much you know, so a reader can judge whether the estimate is good enough for their purpose.

**A Fermi estimate of the number of grains of sand on a beach is a million times too large. Is it useless?** No, if it is right to within an order of magnitude it tells you the scale, and it can be used as a sanity check on a more careful calculation.

## What to take away

Absolute error is a gap in the units of the measurement and relative error is that gap as a fraction. Errors add when you add or subtract and their relative versions add when you multiply or divide. And a point estimate is a single number while an interval estimate is a range, and the range is usually the more honest answer. And overconfidence is the normal failure mode, so estimates should be ranges and should be checked.
