---
title: "Estimation and the Error in It"
level: 2
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Every number you compute carries an error, and knowing how big that error is turns a rough answer into a defensible one."
---

The answer is 47.3 kilograms. How far off is that? If you measured with a scale that reads to the nearest kilogram, then the true value is somewhere between 46.5 and 47.5, and saying "47.3 kilograms" without saying that is claiming a precision you do not have.

How far off is an answer of 47.3 kilograms? If you measured with a scale that reads to the nearest kilogram, then the true value is somewhere between 46.5 and 47.5, and saying "47.3 kilograms" without saying that is claiming a precision you do not have.

## What are absolute and relative error?

The **absolute error** in a measurement is the size of the gap between the measured value and the true value. The **relative error** is that gap divided by the true value, which makes it a fraction, and which is the more useful of the two, because it says how good the measurement is compared with the size of the thing measured.

### How do you compare errors in two measurements?

A ruler measures a length as 24.0 centimeters with an uncertainty of 0.1 centimeters, and a caliper measures the same length as 24.03 centimeters with an uncertainty of 0.01 centimeters. The absolute errors are 0.1 and 0.01 centimeters, and the relative errors are 0.1 over 24, which is about 0.42 percent, and 0.01 over 24, which is about 0.04 percent.

$$
\delta_{\text{rel}} = \frac{0.1}{24} \approx 0.0042 = 0.42\%, \qquad \frac{0.01}{24} \approx 0.04\%
$$

The caliper is ten times better in absolute terms and ten times better in relative terms, and here the two measures happen to agree. When a cheap instrument and an expensive one give different answers, the relative error is what tells you which to trust for which purpose.

## How do errors combine when you do arithmetic?

Errors do not stay put when you do arithmetic. They combine according to rules that are worth knowing, because they tell you how careful you need to be at each stage.

When you **add** or **subtract** two measurements, the absolute errors add, because the worst case is when both are wrong in the same direction. Adding 30.0 plus 12.0 gives a result whose absolute error is the sum of the two, which is 0.5 plus 0.2, that is, 0.7. This is the rule that catches people, because the sum is given to one decimal place but its error now spans more than one.

When you **multiply** or **divide**, the relative errors add instead. If one factor is 3 percent uncertain and the other is 2 percent uncertain, the product is about 5 percent uncertain. This is why a chain of many multiplications accumulates error quickly, and why the worst-determined measurement in a chain tends to set the accuracy of the whole.

### How do you calculate the error in a product?

You measure a rectangle as 12.0 centimeters by 8.0 centimeters, each with an uncertainty of 0.1 centimeters. The area is 96.0 square centimeters. The relative uncertainty of the length is 0.1 over 12, which is 0.83 percent, and of the width 0.1 over 8, which is 1.25 percent. These add, giving 2.08 percent, and the absolute error in the area is 2.08 percent of 96, which is about 2.0 square centimeters.

$$
\frac{\Delta A}{A} \approx \frac{0.1}{12} + \frac{0.1}{8} = 0.0208, \qquad \Delta A \approx 0.0208 \times 96 \approx 2.0 \text{ cm}^2
$$

## What are point estimates and interval estimates?

There are two ways to give an answer when you do not know the exact value, and they are called the **point estimate** and the **interval estimate**.

A point estimate is a single number you believe to be close, and it is what you get when you take the mean of repeated measurements. An interval estimate is a range, and it says how confident you are.

The reason the interval is usually the better answer is that it carries information the point does not. "The length is 24.0 centimeters" and "the length is between 23.5 and 24.5 centimeters" are not equally informative, and the second one is honest about what you know.

### How do you calculate a range from repeated readings?

You measure a length five times and get 23.9, 24.1, 24.0, 23.8 and 24.2 centimeters. The mean is the total, which is 120.0, divided by 5, which is 24.0 centimeters. The readings spread from 23.8 to 24.2, so a sensible interval estimate is 24.0 plus or minus 0.2 centimeters, and that is much more defensible than the bare mean.

## How do you estimate when you have nothing?

Sometimes you have no measurements at all, and you need a number anyway, and that is a **Fermi problem**: an estimate made from the fewest possible facts, each one rounded to something friendly.

### How do you calculate a Fermi problem?

Estimate the mass of a human. You know a typical human is roughly a box 1.7 meters tall, 0.4 meters wide and 0.2 meters deep, and treating the body as that box gives a volume of 1.7 times 0.4 times 0.2, which is 0.136 cubic meters. The density of the body is close to that of water, which is 1,000 kilograms per cubic meter. The mass is about 0.136 times 1,000, which is about 140 kilograms, and the real answer for an adult is in the 60 to 100 kilogram range, so the estimate is the right order of magnitude and about a factor of two too big.

That is the point of a Fermi estimate. It does not need to be accurate. It needs to be right in its order of magnitude and fast enough to do in your head, and then the exact calculation becomes a check rather than a source of truth.

## What is overconfidence?

One warning is worth including. Human estimators are systematically **overconfident**, which means they routinely believe their rough guesses are better than they are, and the studies of this show that people consistently overestimate how often their estimates land within a factor of two. The fix is not to stop estimating but to give a range, and to check the range against reality afterwards, because the estimate that never gets checked is the one that goes wrong.

## Your turn

**A value is 25.4 with an uncertainty of 0.5. What is the relative error?** $0.5/25.4$, which is about 2 percent.

**Two measurements of 5.0 and 12.0 have uncertainties of 0.2 and 0.5. What is the uncertainty in their sum?** The absolute errors add, so $0.2 + 0.5 = 0.7$, giving 17.0 plus or minus 0.7.

**Why do relative errors add when you multiply?** Because the fractional error in a product is roughly the sum of the fractional errors in the factors.

**What is the advantage of an interval estimate over a point estimate?** It states how much you know, so a reader can judge whether the estimate is good enough for their purpose.

**A Fermi estimate of the number of grains of sand on a beach is a million times too large. Is it useless?** No, if it is right to within an order of magnitude it tells you the scale, and it can be used as a sanity check on a more careful calculation.

## What to take away

Absolute error is a gap in the units of the measurement and relative error is that gap as a fraction. Errors add when you add or subtract and their relative versions add when you multiply or divide. A point estimate is a single number while an interval estimate is a range, and the range is usually the more honest answer. Overconfidence is the normal failure mode, so estimates should be ranges and should be checked.
