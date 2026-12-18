---
title: "Two Variables at Once: The Joint Distribution"
level: 4
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "One variable is a table. Two variables is a grid, and the grid carries information that neither table has on its own."
---
What changes when you record two things about each subject? When you record one thing about each subject, you end up with a list, and the statistics of that list are easy. The moment you record **two** things about each subject, you get a table with two columns, and the relationship between the columns becomes visible, and that relationship is information you did not have before.

The tool for describing two variables at once is the **joint distribution**, and it is built out of the conditional and the marginal probabilities you already know.

## How do you turn counts into probabilities?

You start with a two-way table of **frequencies**, and you turn it into a table of probabilities by dividing every cell by the total.

### How do you calculate the joint distribution?

100 students are asked two things, whether they study chemistry and whether they study physics. 30 study both, 25 study chemistry only, 20 study physics only, and 25 study neither. The joint distribution of "studies chemistry" and "studies physics" is:

| | Physics | No physics | Total |
|---|---|---|---|
| Chemistry | 0.30 | 0.25 | 0.55 |
| No chemistry | 0.20 | 0.25 | 0.45 |
| Total | 0.50 | 0.50 | 1.00 |

The **marginal probabilities** are the row and column totals, and the entry in the top left, $P(\text{chemistry} \cap \text{physics}) = 0.30$, is the **joint probability** of the two events.

The **conditional probability** is read off a row or a column, and the choice of which one tells you which variable you are treating as the given one.

### How do you calculate conditional probabilities from the table?

The probability that a student studies physics given that they study chemistry is the top right entry of the top row divided by the row total, which is $\frac{0.30}{0.55} = 0.545$. The probability that a student studies chemistry given that they study physics is $\frac{0.30}{0.50} = 0.60$.

The two are different numbers, and the difference between them is exactly the information that two variables carry and one variable does not.

## What does independence mean for two variables?

The two variables are **independent** when knowing one tells you nothing about the other, and the test is that the joint probability equals the product of the marginals:

$$
P(A \cap B) = P(A)P(B)
$$

Here $0.30$ is not $0.55 \times 0.50 = 0.275$, so the events are not independent, and students who study chemistry are somewhat more likely to study physics.

### How do you test whether variables are independent?

With the numbers above the expected count in the top left cell, if the two were independent, would be $100 \times 0.55 \times 0.50 = 27.5$, and the observed count is 30, so the association is real.

The general rule for a table with $r$ rows and $c$ columns is that the expected count in a cell is the row total times the column total divided by the grand total, and comparing observed with expected counts across the whole table is the **chi-squared test**.

## How do you read the table the other way?

The same table answers questions in both directions, and the choice of direction is the whole skill.

The **joint probability** of two events is one cell of the table. A **marginal probability** is a row or column total, and it is the probability of one variable with the other ignored. A **conditional probability** divides a cell by the total of the row or the column, and the row gives you "given" the row variable.

### How do you read the same table four ways?

With the table above, the probability that a student studies chemistry is the row total, $0.55$. The probability that a student studies physics given that they study chemistry is $\frac{0.30}{0.55} = 0.545$. The probability that a student studies chemistry given that they do not study physics is $\frac{0.25}{0.50} = 0.50$. The probability that a student studies neither is the single cell, $0.25$.

Four different numbers, all from one table, and the only thing that changed was which total you divided by. That is why the notation matters, because $P(A \mid B)$ and $P(B \mid A)$ look almost the same and mean different things.

## What is the general rule for independence?

There is a second way to test independence, and it is more convenient when you have a table of counts rather than probabilities.

If $A$ and $B$ are independent then the probability of $A$ given $B$ equals the probability of $A$ on its own, and that means that within the row for $B$ the relative frequencies are the same as they are in the whole table. The expected count in each cell is the row total times the column total divided by the grand total, and the cells that agree with their expected counts are exactly the independent case.

## How do you measure association from counts?

When both variables are numerical rather than categorical, the table is not the right tool and the **scatter plot** is. The summary of the association is the **covariance**, which is the average of the products of the deviations:

$$
\text{cov}(X, Y) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})
$$

The covariance has units, and it depends on the units you happened to measure in, and that is why the **correlation coefficient** is more useful.

## What are conditional distributions?

One more idea belongs here, and it is the one that connects this lesson to the next. A **conditional distribution** is the whole shape of one variable, but computed only over the cases where the other variable took a particular value.

If you ask for the distribution of exam scores among the students who studied physics, and the distribution among the students who did not, and the two look different, then studying physics is associated with a different score distribution, and you can quantify that with the conditional mean.

## Where is this joint distribution used?

In genetics the joint distribution of a parent's and a child's trait is how inheritance ratios are measured. In manufacturing the joint distribution of two measurements on a part is how you spot a machine that has drifted out of alignment.

In meteorology the joint distribution of temperature and humidity is what a climate is made of, and the whole difficulty of climate modeling is that the two variables are not independent.

## Your turn

**Two events have $P(A) = 0.6$, $P(B) = 0.5$ and $P(A \cap B) = 0.35$. Are they independent?** No, because independence needs $P(A \cap B) = P(A)P(B)$, and $P(A)P(B) = 0.6 \times 0.5 = 0.30$, which is not 0.35.

**In the table above, what is the probability that a student studies neither subject?** It is the bottom right cell, which is 0.25.

**Why is the conditional probability of physics given chemistry not the same as chemistry given physics?** Because they have different denominators, the row total and the column total, and those differ whenever the two variables are associated.

**How do you test whether two categorical variables are independent?** You compare the observed counts with the expected counts, the row total times the column total over the grand total, and the chi-squared test measures how far they differ.

**Why does the covariance depend on the units of measurement?** Because it is a product of a deviation in one variable and a deviation in another, so changing the unit changes the number.

## What to take away

A joint distribution is a table of probabilities for two variables at once, and its row and column totals are the marginal probabilities. The conditional probability is read from a row or a column, and which one you pick decides the question you are asking. Independence is the condition $P(A \cap B) = P(A)P(B)$, and comparing observed and expected counts is how you test it.
