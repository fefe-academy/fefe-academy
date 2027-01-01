---
title: "Mendelian Genetics: Harder Problems"
level: 5
subject: biology
unit: "I"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A statistician checks Mendel's numbers and finds them too good to be true. Learn to solve crosses with two, three and ten genes, and to tell chance from a real difference."
---
In 1936, Ronald Fisher, the best statistician of his time, sat down with Gregor Mendel's old paper and added everything up. 7,324 peas: 5,474 round, 1,850 wrinkled. Ratio 2.96 to 1. Then the next experiment, and the next. Each was a bit closer to the ideal than chance would normally allow. Together, they were so good that you'd have to repeat the whole thing tens of thousands of times to be as lucky once. Did the monk cheat? Or his gardener, to please him? Or did he count until the numbers looked nice? People have been arguing about it for almost 90 years. What's certain is that Mendel was right. And to judge the whole matter, you need two tools: probability and the χ² test.

## Toolbox

**1. Work gene by gene.** Genes on different chromosomes don't influence each other. So *multiply*.

**Example 1. Three genes.** AaBbCc × AaBbcc. How likely is A_ bb Cc? $\frac34\cdot\frac14\cdot\frac12 = \frac{3}{32}$. With a square, you'd have needed 32 boxes.

**2. "At least one": go by the opposite.**

**Example 2. Two carriers** of cystic fibrosis have three children. At least one sick? $1 - (3/4)^3 = 58\%$.

**3. "Exactly k of n": binomial.**

**Example 3.** Exactly one sick out of three: $3\cdot0.25\cdot0.75^2 = 42\%$.

**4. "Given that": cross out what's impossible.**

**Example 4. The healthy brother.** His sister's sick (aa), he's healthy. Is he a carrier? Of the four boxes AA, Aa, aA, aa, the last one's out. So $2/3$, not $1/2$. This is the one that most people get wrong.

![A Punnett square of Aa times Aa with the box aa crossed out. Of the three boxes left, two are carriers.](/figures/crossed-out.svg)

## Is it chance or not?

You expect 3:1 and count 290:110. Is that still all right?

Compare it with the limit at 5%: for 2 classes (1 degree of freedom) 3.84, for 3 classes 5.99, for 4 classes **7.81**. Above that: probably not chance.

**Example 5.** Expected 300:100. $\chi^2 = \frac{100}{300} + \frac{100}{100} = 1.33 < 3.84$. All right.

**Mendel himself:** 5,474 and 1,850, expected 5,493 and 1,831: $\chi^2 = 0.066 + 0.197 = 0.26$. Very good. Only if it's *always* so good do you start wondering.

![The chi-square curve for one degree of freedom, falling steeply. The right-hand tail beyond 3.84 is red and contains 5 percent.](/figures/chi-curve.svg)

## When 3:1 doesn't come out

| Ratio | What's behind it |
| --- | --- |
| 1:2:1 | incomplete dominance, or codominance |
| 2:1 | one combination is **lethal** |
| 1:1 | test cross |
| 9:3:3:1 | two genes, both dominant/recessive |
| 9:7, 9:3:4, 12:3:1, 15:1 | two genes, **one trait** |
| something else entirely | **linkage**, sex-linked, or several alleles |

**Example 6. Yellow mice.** Yellow × yellow always gives 2 yellow : 1 gray. Lucien Cuénot wondered about it in 1905. Yellow mice are always Yy. YY dies as an embryo. So the litters are smaller by a quarter, too.

**Several alleles.** A gene can have hundreds of versions, but each person has only two of them. Blood group: $I^A$, $I^B$, $i$.

**Example 7. A mix-up in the hospital.** Baby 1: group O, baby 2: AB. Parents X: A and B. Parents Y: AB and A. AB can't have an O child. So baby 1 belongs to X, and 2 to Y. But check whether it's possible: $I^Ai \times I^Bi$ gives O with 1/4. ✓

**How to proceed:**
1. Who's recessive? It's hidden when two with the same trait have a child that's different.
2. Write down what you know: recessive = aa. Dominant = A_.
3. The children tell you the blank.
4. One gene at a time. Then multiply.

**Why does the method work at all?** Because each child is a new draw. The alleles in the parents don't get used up, and the cells that divide to make eggs and sperm have no memory of earlier children. A couple with three healthy children still has the same risk with the fourth. People find this hard to believe, just as they find it hard to believe that after five heads in a row, the coin still doesn't owe them any tails.

**What did Mendel do differently?** Plenty of people had crossed plants before him, and they described the offspring in long sentences: some like the father, some in between. Mendel picked traits that come in two clear forms, started with plants that had bred true for two years, and counted every single seed. Then he looked for a simple ratio behind the numbers. That was the new part, and his listeners in Brno in 1865 didn't ask a single question about it, as far as we know.

**Be careful with small families.** With four children, 3:1 comes out exactly only four times out of ten. So never conclude from one small litter that a ratio is wrong. Collect many families with the same kind of parents and add them up, as Mendel did with his thousands of peas.

## Your turn

**How do you work out crosses with several independent genes quickly?** Gene by gene, and then multiply the probabilities.

**A healthy person has a brother with a recessive disease. How likely is it that they're a carrier?** 2/3, since aa is ruled out.

**What does the χ² test tell you?** Whether the difference between what you counted and what you expected can be explained by chance.

**What does a ratio of 2:1 suggest?** That one of the homozygous combinations is lethal.

**How do you work out "at least one"?** 1 minus the probability of "none."

## What to take away

Take one gene at a time, multiply, cross out what can't be, and ask χ² whether luck was involved.
