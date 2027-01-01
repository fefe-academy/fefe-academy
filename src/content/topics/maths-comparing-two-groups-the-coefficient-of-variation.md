---
title: "Comparing Two Groups: The Coefficient of Variation"
level: 2
subject: maths
unit: "L"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Is 5 cm a lot? For mice yes, for giraffes no. Compare spreads in percent, and compare people from different groups fairly."
---
The scale in the bathroom can be off by half a kilogram. You don't care. But if the scale in a pharmacy were off by half a kilogram, it'd be a catastrophe. Half a kilogram is half a kilogram, isn't it? A spread only means something if you know what it belongs to. To compare the two, you need a ruler that shrinks and grows with the things you measure.

## Spread in percent

The **coefficient of variation** divides the standard deviation by the mean:

$$
CV = \frac{\sigma}{\bar{x}}
$$

It has no unit. You usually give it in percent.

**Example 1.** Newborn babies have a mean of 3.4 kg with $\sigma = 0.5$ kg. Their fathers have a mean of 80 kg with $\sigma = 12$ kg. In kilograms, the fathers are spread 24 times as much. But: babies $\frac{0.5}{3.4} \approx 14.7\%$, and fathers $\frac{12}{80} = 15\%$. They're nearly the same.

Rough guide: under 10%, the values are close together, and above 30%, the mean doesn't say very much.

It works for different **units**, too. What varies more, people's height or people's mass? Height: 170 cm with 8 cm, so 4.7%. Mass: 70 kg with 11 kg, so 15.7%. Our mass varies three times as much as our height.

**When it doesn't work.** The mean must be positive, and zero must really mean "nothing". With temperatures in °C, it's nonsense: if it's 0 °C on average, you'd divide by zero. And at 20 °C, you'd get a different percentage from what you'd get for the same air in °F.

## Comparing two groups

![Two histograms one above the other on the same axis: eggs from farm A close around 60 grams, eggs from farm B with the same mean but spread from 40 to 80 grams.](/figures/twofarms.svg)

**Example 2.** Two machines fill bags of 500 g. Machine A: $\bar{x} = 502$ g, $\sigma = 2$ g. Machine B: $\bar{x} = 500$ g, $\sigma = 9$ g. Which one's better? B hits the 500 exactly on average. But in every second bag, there isn't enough, and sometimes 18 g are missing. With A, almost every bag is between 498 and 506. For the factory, A is the better machine, and if you turn its mean up to 504, hardly any bag will be too light. A mean's easy to adjust. A spread isn't.

So always compare both: first the **means** (who's higher?), then the **spread** (who's more even?).

## Comparing two people

**Example 3.** Mia got 7.5 in math, and Leo got 7.5 in history. In math, the class had a mean of 6 and $\sigma = 1$. In history, the mean was 7 and $\sigma = 0.8$. Who did better, compared with the others? Measure how many standard deviations they're above the mean:

$$
z = \frac{x - \bar{x}}{\sigma}
$$

Mia: $\frac{1.5}{1} = 1.5$. Leo: $\frac{0.5}{0.8} = 0.625$. Mia's result is a lot more special. That number is called the **z-score**.

It works across different units as well. Is a 100 m runner with 9.9 s "better" than a long jumper with 8.6 m? If you know the mean and the spread of all the athletes in each sport, you can at least say who stands out more.

**Example 4.** A negative $z$ is below the mean. In a race, that's good! A runner with 50 s, when the mean's 56 s and $\sigma = 2.5$ s, has $z = -2.4$.

## Mixing two groups

**Example 5.** Group 1: 10 people, mean 20, $\sigma = 2$. Group 2: 10 people, mean 30, $\sigma = 2$. What's the spread of all 20 together? Not 2! They're in two heaps now. The mean of the squares: in group 1 it's $4 + 400 = 404$, in group 2 it's $4 + 900 = 904$. Together 654. Mean 25: $\sigma^2 = 654 - 625 = 29$, $\sigma \approx 5.4$. If you mix groups that are different, you get more spread than in any of them.

## A short report

If you're asked to compare two sets of data, four sentences are enough. Which mean's higher, and by how much? Which one's more spread, in units and in percent? Are there any outliers? And what does that mean for the question? The last one's the most important, and it's the one most people leave out.

## How much can you trust a difference?

Group A has a mean of 7.1, and group B has 6.9. Is A better? That depends on the spread and on how many there are. If $\sigma$ is 1.5 and there are only ten people in each group, a difference of 0.2 is nothing. Next week, it might be the other way round. If there are 10,000 in each group, the same difference is real. So be careful with sentences such as "boys are better than girls at..." Look at how much the two histograms overlap. Most of the time, they overlap nearly completely, and then the group tells you almost nothing about a single person.

## Your turn

**What's the coefficient of variation?** The standard deviation divided by the mean, in percent.

**What's CV for a mean of 40 and σ = 6?** 15%.

**Why does CV have no unit?** Both the mean and σ have the same unit, and it cancels.

**What does z = −1 mean?** The value is one standard deviation below the mean.

**Two machines have the same mean. Which one's better?** Usually the one with the smaller standard deviation, because it works more evenly.

## What to take away

σ tells you the spread in units, and CV = σ/mean tells you how big it is in percent, so you can compare mice with giraffes. The z-score says how many σ a value is from its mean, which makes people from different groups comparable.
