---
title: "Two Variables at Once: The Joint Distribution"
level: 4
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "One variable fills a single column. Two variables fill a table, and the table carries information that neither variable has on its own."
---
What changes when you record two things about each subject? You can see
how the two are related. A list of heights tells you about heights, and
a list of weights tells you about weights. If you write down both for
each person, you can also see whether taller people tend to be heavier,
and neither list could tell you that on its own.

The tool for describing two variables at once is the **joint
distribution**, and the marginal and conditional probabilities both come
out of it.

## How do you turn counts into probabilities?

You start with a two-way table of **frequencies**, and you turn it into a table of probabilities by dividing every cell by the total.

### How do you calculate the joint distribution?

100 people are asked two things, whether they cycle and whether they
swim. 30 do both, 25 only cycle, 20 only swim, and 25 do neither.
Dividing every count by 100 gives the joint distribution:

| | Swims | Does not swim | Total |
|---|---|---|---|
| Cycles | 0.30 | 0.25 | 0.55 |
| Does not cycle | 0.20 | 0.25 | 0.45 |
| Total | 0.50 | 0.50 | 1.00 |

The four cells in the middle are the **joint probabilities**. The one in
the top left, $P(\text{cycles} \cap \text{swims}) = 0.30$, is the
probability that a person does both. The row totals and the column
totals are the **marginal probabilities**.

You read a **conditional probability** from a single row or a single
column, and which one you choose depends on which of the two things you
already know.

### How do you calculate conditional probabilities from the table?

The probability that a person swims, given that they cycle, is the top
left cell divided by the total of its row, which is
$\frac{0.30}{0.55} = 0.545$. The probability that a person cycles, given
that they swim, is the same cell divided by the total of its column,
which is $\frac{0.30}{0.50} = 0.60$.

The two numbers answer different questions, so you always have to say
which of the two things is given.

## What does independence mean for two variables?

The two variables are **independent** when knowing one tells you nothing
about the other. For two events, the test is whether the joint
probability equals the product of the marginal ones:

$$
P(A \cap B) = P(A)P(B)
$$

Here the joint probability is 0.30 and the product is
$0.55 \times 0.50 = 0.275$, so in this group the two are not
independent. About 55% of the people who cycle also swim, against about
44% of those who do not cycle.

### How do you test whether two variables are independent?

If the two were independent, the expected count in the top left cell
would be $100 \times 0.55 \times 0.50 = 27.5$, and the observed count is 30.
In a group of 100 people, a gap that small can easily come from chance,
so it does not prove that cycling and swimming go together in general.

In any two-way table, the expected count in a cell is the total of its
row times the total of its column, divided by the grand total. The
**chi-squared test** compares the observed and the expected counts
across the whole table, and it tells you how often chance alone would
produce a gap at least that large. For this table the answer is about
31% of the time.

## How do you read the table in both directions?

Three kinds of probability come from the same table, and they differ in
what you divide by.

A **joint probability** is a single cell. A **marginal probability** is
the total of a row or a column, and it is the probability of one event
with the other ignored. A **conditional probability** divides a cell by
the total of its row or its column. If you divide by the row total, the
row is what you are given, and if you divide by the column total, the
column is.

### How do you read the same table four ways?

In the table above, the probability that a person cycles is the total of
the top row, 0.55. The probability that a person swims, given that they
cycle, is $\frac{0.30}{0.55} = 0.545$. The probability that a person
cycles, given that they do not swim, is $\frac{0.25}{0.50} = 0.50$. The
probability that a person does neither is a single cell, 0.25.

Those are four different numbers from one table, and they are easy to
confuse in words. The notation keeps them apart. $P(A \mid B)$ and
$P(B \mid A)$ look almost the same and mean different things.

## What is the general rule for independence?

There is another way to look at independence, and it is convenient when
you have counts instead of probabilities.

If $A$ and $B$ are independent, the probability of $A$ given $B$ is the
same as the probability of $A$ on its own. Every row of the table then
has the same proportions as the row of totals, and every cell matches
its expected count. In real data the counts scatter around the expected
ones even when the variables are independent, which is why you need a
test to judge the difference.

## How do you measure association between two measurements?

When both variables are numbers instead of categories, a **scatter
plot** is the right picture. A first measure of how the two vary
together is the **covariance**, which is the average of the products of
the deviations:

$$
\text{cov}(X, Y) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})
$$

The covariance depends on the units you happened to use, so it is hard
to interpret on its own. The **correlation coefficient** fixes that by
dividing the units out.

## What are conditional distributions?

A **conditional distribution** is the distribution of one variable when
you look only at the cases where the other variable has a particular
value.

Suppose you compare the resting heart rates of the people who swim with
those of the people who do not. Each group has its own distribution, and
those are two conditional distributions. If they look different,
swimming is associated with the resting heart rate, and the difference
between the two averages, called the **conditional means**, tells you by
how much.

## Where is this joint distribution used?

In genetics, the joint distribution of a trait in parents and in their
children shows how strongly the trait is inherited. In manufacturing,
the joint distribution of two measurements on the same part can show
that a machine has drifted out of alignment.

In meteorology, how hot it feels depends on both temperature and
humidity, so you need their joint distribution to say how often a place
becomes dangerously hot. The two are not independent, because warm air
can hold much more water vapor than cold air.

## Your turn

**Two events have $P(A) = 0.6$, $P(B) = 0.5$ and $P(A \cap B) = 0.35$.
Are they independent?** They are not. Independent events would have
$P(A \cap B) = 0.6 \times 0.5 = 0.30$, and here it is 0.35.

**In a group of 100 people, 30 cycle and swim, 25 only cycle and 20 only
swim. What is the probability that a person picked at random does
neither?** The other groups add up to 75 people, which leaves 25 out of
100, so it is 0.25.

**Why is $P(A \mid B)$ usually different from $P(B \mid A)$?** Because
they divide the same joint probability by different totals, $P(B)$ and
$P(A)$, and those two are usually not equal.

**How do you test whether two categorical variables are independent?**
You work out the expected count for every cell, the row total times the
column total divided by the grand total, and the chi-squared test
measures how far the observed counts are from those.

**Why does the covariance depend on the units of measurement?** Because
it multiplies a deviation in one variable by a deviation in the other,
so changing a unit changes the number.

## What to take away

A joint distribution is a table of probabilities for two variables at
once, and the totals of its rows and columns are the marginal
probabilities. A conditional probability divides a cell by the total of
its row or its column, and which one you choose decides the question you
are answering. Two events are independent when $P(A \cap B) = P(A)P(B)$.
With real data, you compare the observed counts with the expected ones
and use a test to decide whether the gap could be chance.
