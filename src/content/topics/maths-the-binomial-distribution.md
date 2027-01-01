---
title: "The Binomial Distribution"
level: 4
subject: maths
unit: "L"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Repeat the same yes-or-no trial many times and count the successes. One formula gives the probability of each count, along with its mean and its spread."
---
A basketball player makes 70% of her free throws. She will shoot ten. What is the probability that she makes exactly seven? Your first thought may be that it is very likely, since seven is just what you expect. In fact it happens only about once in four attempts. To see why, count the ways in which it can happen.

## What makes an experiment binomial?

Four conditions:

1. There is a fixed number of trials, $n$.
2. Each trial has only two results, success or failure.
3. The probability of success, $p$, is the same every time.
4. The trials are independent.

The number of successes is then a random variable $X$ with a **binomial distribution**, written $X \sim B(n, p)$. "Success" is just the name of the result that you count, even if it is a faulty light bulb. The probability of failure is $q = 1 - p$.

Drawing 5 cards without putting them back isn't binomial, because each card changes the probabilities of the next one. If you draw from a very large group, the change is so small that you can ignore it.

## Where does the formula come from?

Take three shots with $p = 0.7$. What is the probability of exactly two successes? One way is success, success, failure: $0.7 \times 0.7 \times 0.3 = 0.147$. But the failure can also come first or second, with the same probability. There are three orders, so the answer is $3 \times 0.147 = 0.441$.

In general, each order with $k$ successes has the probability $p^kq^{n-k}$, and there are $\binom{n}{k}$ orders:

$$
P(X = k) = \binom{n}{k}p^k q^{n-k}
$$

For the ten free throws:

$$
P(X = 7) = \binom{10}{7} \times 0.7^7 \times 0.3^3 = 120 \times 0.08235 \times 0.027 = 0.267
$$

It is the most likely result, but there are ten others that share the remaining 73%.

![A bar chart of the binomial distribution with n equal to 10 and p equal to 0.7. The tallest bar is at 7, with a probability of 0.267.](/figures/binomial.svg)

## How do you handle "at least" and "at most"?

Write down which values are included, and add.

- **At least 8:** 8, 9 and 10. $P = 0.2335 + 0.1211 + 0.0282 = 0.383$.
- **At most 1:** 0 and 1.
- **More than 8:** 9 and 10, but not 8.
- **At least 1:** almost everything, so count the opposite: $1 - P(X = 0)$.

The last one is the most useful. If a website fails on 2% of visits, what is the probability of at least one failure in 50 visits? $1 - 0.98^{50} = 0.636$. A small risk that is repeated often becomes a big one.

### How many trials do you need to be sure enough?

How many times must you roll a die so that the probability of at least one six is over 95%? You want $1 - \left(\frac{5}{6}\right)^n > 0.95$, so $\left(\frac{5}{6}\right)^n < 0.05$. With logarithms,

$$
n > \frac{\ln 0.05}{\ln\frac{5}{6}} = 16.4
$$

You need 17 rolls. The inequality turned around because $\ln\frac{5}{6}$ is negative.

## What are the mean and the standard deviation?

$$
\mu = np \qquad\qquad \sigma = \sqrt{np(1 - p)}
$$

The player makes an average of $10 \times 0.7 = 7$ shots out of 10, with a standard deviation of $\sqrt{2.1} = 1.45$. In 1,000 shots, the mean is 700 and the standard deviation is 14.5. The number of trials is 100 times larger, but the spread is only 10 times larger. In proportion, the results get closer to 70%. That is why a casino can live from chance.

### How do the shape and $p$ go together?

If $p = 0.5$ the bars are symmetric. If $p$ is small they pile up on the left with a tail to the right, and if $p$ is large, the other way around. With many trials the shape approaches a symmetric bell, whatever the value of $p$. That bell is the subject of the next lesson.

## Your turn

**Is drawing 4 cards from a deck without replacement a binomial experiment?** It isn't. The probability changes with every card that leaves the deck, so the trials aren't independent.

**What does the factor $\binom{n}{k}$ count?** The number of orders in which the $k$ successes can be placed among the $n$ trials. Each order has the same probability.

**How would you calculate the probability of at least one success?** Subtract from 1 the probability of none: $1 - (1 - p)^n$. Adding all the other cases would take much longer.

**A coin is tossed 400 times. What are the mean and the standard deviation of the number of heads?** The mean is $400 \times 0.5 = 200$, and the standard deviation is $\sqrt{400 \times 0.5 \times 0.5} = 10$.

**Why is the most likely result often not very likely?** The probability is shared among all the possible counts. The more trials there are, the smaller the share of each one, including the most likely.

## What to take away

A binomial distribution counts the successes in $n$ independent trials with the same probability $p$. The probability of exactly $k$ is the number of orders times the probability of each order. For "at least one", subtract the probability of none. The mean is $np$ and the standard deviation is $\sqrt{np(1-p)}$, so in proportion the results become steadier as the trials increase.
