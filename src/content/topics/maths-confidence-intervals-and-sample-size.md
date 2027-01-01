---
title: "Confidence Intervals and Sample Size"
level: 5
subject: maths
unit: "H"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Build an interval for a mean or a proportion, read it correctly, and decide how many people you need to ask before you spend any money."
---
You want to know the average height of a million people and you have time to measure a hundred. The average of your sample will be close to the true one, but how close? A **confidence interval** answers with two numbers and a percentage. And turned around, the same formula tells you how large the sample must be. That second use is the one that saves money.

## Why does it work?

Take many samples of size $n$ and write down the mean of each. Those means pile up around the true mean $\mu$, in a bell that is much narrower than that of the population:

$$
\bar{X} \sim N\left(\mu, \frac{\sigma}{\sqrt{n}}\right)
$$

The deviation is divided by the **square root** of $n$. If the population isn't normal, it still works for $n \geq 30$, thanks to the central limit theorem.

So 95% of the samples give a mean within $1.96\frac{\sigma}{\sqrt{n}}$ of $\mu$. If $\bar{x}$ is that close to $\mu$, then $\mu$ is that close to $\bar{x}$.

## How do you build the interval for a mean?

$$
\left(\bar{x} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}}, \ \ \bar{x} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right)
$$

The number $z_{\alpha/2}$ is the **critical value**. If the confidence is $1 - \alpha$, half of the rest, $\frac{\alpha}{2}$, remains on each side. For 95%, the area to the left of $z$ is 0.975, so $z = 1.96$.

| Confidence | Area to the left | $z_{\alpha/2}$ |
| --- | --- | --- |
| 90% | 0.95 | 1.645 |
| 95% | 0.975 | 1.96 |
| 98% | 0.99 | 2.326 |
| 99% | 0.995 | 2.576 |

**Example 1.** Heights have $\sigma = 8$ cm. A sample of 100 people gives $\bar{x} = 171$ cm. At 95%:

$$
171 \pm 1.96 \times \frac{8}{\sqrt{100}} = 171 \pm 1.57 \quad \Rightarrow \quad (169.4, 172.6) \text{ cm}
$$

## What does the interval mean?

The true mean is a fixed number. It is either inside or outside. The 95% refers to the **method**. If you repeated the sampling many times, about 95 out of 100 intervals would contain the true mean. You don't know whether yours is one of the lucky ones.

It does **not** mean that 95% of the people measure between 169.4 and 172.6 cm. That would be an interval for persons and not for the mean.

![Twenty confidence intervals drawn as horizontal bars around a vertical line that marks the true mean. Nineteen of them cross the line and one misses it.](/figures/confidence.svg)

## How do you find the sample size?

Half of the width of the interval is the **margin of error**:

$$
E = z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \quad \Rightarrow \quad n = \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2
$$

**Example 2.** How many people do you need for a margin of 0.5 cm at 95%? $n = \left(\frac{1.96 \times 8}{0.5}\right)^2 = 983.4$. You need 984. Always round **up**, because with 983 the margin would be slightly larger than allowed.

To cut the error in half you need four times as many people. To add a decimal you need a hundred times as many. That square root is the reason why surveys rarely exceed a few thousand people.

### What makes an interval narrower?

A larger sample, less confidence or a population that varies less. You can't have high confidence, a small margin and a small sample at the same time.

## How do you do it for a proportion?

In a sample of $n$ people, a fraction $\hat{p}$ says yes. The interval for the true proportion is

$$
\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}
$$

**Example 3.** Of 600 people, 270 support a park. $\hat{p} = 0.45$. At 95%, $0.45 \pm 1.96\sqrt{\frac{0.45 \times 0.55}{600}} = 0.45 \pm 0.040$: between 41% and 49%. The upper end is below 50%, so it is reasonable to say that they aren't a majority.

### What do you do if you don't know $\hat{p}$ before the survey?

Take the worst case, $\hat{p} = 0.5$, which makes $\hat{p}(1 - \hat{p})$ as large as possible, 0.25:

$$
n = \frac{z^2 \times 0.25}{E^2}
$$

For a margin of 3 points at 95%, $n = \frac{1.96^2 \times 0.25}{0.03^2} = 1{,}067.1$, so 1,068 people. That is why so many polls in the news have about a thousand interviews. Notice that the size of the country doesn't appear anywhere.

## How do you read an interval backward?

*With $\sigma = 12$ and $n = 144$, the interval is $(48.04, 51.96)$. What was the confidence?* The center is $\bar{x} = 50$ and the margin $E = 1.96$. So $z = \frac{1.96 \times 12}{12} = 1.96$: 95%.

The center is the average of the ends, and the margin is half of the width. With those two you can recover anything else.

## Your turn

**What happens to the margin of error if you multiply the sample size by 9?** It is divided by $\sqrt{9} = 3$, because the margin depends on the inverse of the square root of $n$.

**What does "95% confidence" mean?** That the method produces intervals that contain the true value in about 95 out of every 100 samples.

**Why do you always round the sample size up?** With fewer items than the formula asks for, the margin of error would be larger than the one you accepted.

**Which value of $\hat{p}$ do you use to plan a survey when you know nothing?** $\hat{p} = 0.5$, the worst case. It gives the largest sample, so the margin is guaranteed whatever the result is.

**If you raise the confidence from 95% to 99% with the same sample, what happens to the interval?** It becomes wider. To be more certain of catching the true value you need a larger net.

## What to take away

The mean of a sample varies with a deviation of $\sigma/\sqrt{n}$, so the interval for the true mean is $\bar{x} \pm z\sigma/\sqrt{n}$. The confidence belongs to the method and not to one interval. Turn the margin around to find the sample size, and round up. For a proportion, use $\sqrt{\hat{p}(1-\hat{p})/n}$, with 0.5 when you plan. Four times the sample halves the error.
