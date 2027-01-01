---
title: "Frequency and Probability: Throwing a Die 600 Times"
level: 1
subject: maths
unit: "S"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Throw a die six times, and anything can happen. Throw it 600 times, and it becomes almost predictable. Learn what chance does in the long run, and how to measure a chance that nobody can calculate."
---
Throw a die six times. Does each number come up exactly once? Try it. It almost never happens. Sometimes you get three fives and no two at all. So is it wrong that the chance for a five is $\frac{1}{6}$? Now throw it 600 times. You'll get about a hundred fives. Perhaps 92, perhaps 109, but certainly not 300. Something strange happens with chance. Each single throw is completely unpredictable, and all of them together are almost as reliable as a clock.

## What happens in the long run?

Write down how often the five comes up after 6, 60, 600 and more throws, and divide by the number of throws. That's the **relative frequency**.

| Throws | Fives | Relative frequency |
| --- | --- | --- |
| 6 | 3 | 0.500 |
| 30 | 7 | 0.233 |
| 60 | 8 | 0.133 |
| 600 | 109 | 0.182 |
| 6,000 | 987 | 0.1645 |

It jumps around wildly at first, then it calms down, and it comes closer and closer to $\frac{1}{6} \approx 0.1667$.

![The relative frequency of a five against the number of throws. At the beginning the line jumps up and down, and then it settles closer and closer to the dashed line at one sixth.](/figures/longrun.svg)

This is called the **law of large numbers**. The probability is the number that the relative frequency settles on if you repeat the experiment again and again.

## Two ways to a probability

**By thinking.** If all outcomes are equally likely, count them: $P = \frac{\text{favorable}}{\text{possible}}$. That works for dice, coins, cards and balls in a bag.

**By trying it out.** If they're not equally likely, or if nobody can count them, then repeat it many times, and take the relative frequency. That gives you an **estimate**.

**Example 1.** Drop a thumbtack. It lands on its back or on its side. Are both equally likely, just because there are two outcomes? No! You throw it 200 times, and it lands on its back 124 times. Estimate: $124 \div 200 = 0.62$.

**Example 2.** A basketball player has scored with 153 of 180 free throws. Nobody can calculate what she'll do next. But you can estimate: $153 \div 180 = 0.85$. Insurance companies work like that too. They don't know who'll have an accident. They only know very precisely how many there will be.

## How many do you expect?

Multiply the probability by the number of tries.

$$
 \text{expected number} = n \cdot P 
$$

**Example 3.** In 600 throws, you expect $600 \times \frac{1}{6} = 100$ fives. In 90 throws, the thumbtack lands on its back about $90 \times 0.62 \approx 56$ times.

Expected doesn't mean that it will be exactly like that. It means about that many, give or take a few. How many are "a few"? A rough rule: the square root of the expected number, perhaps twice that. For 100 expected fives, it's around 10 to 20 more or less. So 109 is nothing special. But 180 fives would be.

**Example 4.** *Is the die fair?* Somebody throws it 600 times, and the six comes up 152 times. You'd expect 100. It's 52 too many, far more than 20. So the die's most probably loaded. With only 6 throws, two sixes instead of one wouldn't have told you anything.

**Example 5.** *Counting fish.* How many fish are there in a lake? Nobody can count them. Catch 80 of them, mark them, and let them go. A week later, catch 100, and look: 5 of them have a mark. So about $\frac{5}{100}$ of all the fish are marked. If 5% are 80 fish, there are $80 \div 0.05 = 1{,}600$ in the lake. Biologists really do it this way.

## Does chance have a memory?

**Example 6.** The coin has just shown heads five times in a row. "Now it has to be tails!" says almost everyone. No. The coin doesn't remember anything. It has no head, apart from the one that's printed on it. The next toss is fifty-fifty, as always. This mistake is so common that it has a name, the **gambler's fallacy**.

But doesn't the law of large numbers say that it evens out? Look closely. It evens out **without** any payback.

**Example 7.** After 10 tosses, you have 8 heads, which is 80%. Suppose the next 990 tosses are exactly fifty-fifty: 495 heads. Then you have $503$ out of 1,000, so 50.3%. The 3 extra heads at the beginning haven't been paid back. They've just been drowned in the crowd.

**Example 8.** *What does 30% chance of rain mean?* On all the days on which the forecast says 30%, it rains on about 3 out of 10. So if it rains today, the forecast wasn't wrong. You'd have to look at a hundred such days to check whether the forecasters do a good job. A single day proves nothing.

## Your turn

**What's the law of large numbers?** The more often you repeat a random experiment, the closer the relative frequency of an event comes to its probability.

**A thumbtack lands on its back 45 times in 75 throws. What's your estimate?** It's 0.6, which is 45 divided by 75.

**How many sixes do you expect in 300 throws of a fair die?** About 50, one sixth of 300, but it can easily be a few more or fewer.

**Heads has come up six times in a row. How likely is heads next time?** It's still one half. The coin doesn't remember what happened before.

**When do you have to estimate a probability by trying?** When the outcomes aren't equally likely or can't be counted, as with a thumbtack or a free throw.

## What to take away

In the long run, the relative frequency settles down at the probability. So you can find a probability by counting equal cases, or by repeating an experiment very often. Expect the number of tries times the probability, give or take a little. And chance has no memory, so nothing ever has to be paid back.
