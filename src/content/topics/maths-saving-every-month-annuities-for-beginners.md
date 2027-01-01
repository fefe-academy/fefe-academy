---
title: "Saving Every Month: Annuities for Beginners"
level: 3
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "If you save the same amount every month, each payment grows for a different time. One neat trick adds them all up in a single line."
---
Two twins turn 20. One saves 100 a month until she's 30, then never again, and leaves it all in the bank. The other waits until he's 30, and then he saves 100 a month for thirty-five years. At 65, they compare, both with 6% a year. He's paid in three and a half times as much as she has. Who's got more? It's closer than you'd ever think, and she wins.

## Every payment has its own age

You pay 100 at the beginning of each year, for four years, at 5%. What's there at the end of the fourth year?

![A timeline with four payments of 100. An arrow goes from each payment to the end, labeled with the number of years it grows: 4, 3, 2 and 1.](/figures/annuityline.svg)

| Payment | grows for | becomes |
| --- | --- | --- |
| 1st | 4 years | $100 \cdot 1.05^4 = 121.55$ |
| 2nd | 3 years | $100 \cdot 1.05^3 = 115.76$ |
| 3rd | 2 years | $100 \cdot 1.05^2 = 110.25$ |
| 4th | 1 year | $100 \cdot 1.05 = 105.00$ |
| together | | 452.56 |

For four years, that's fine. But for thirty-five years of months, you'd need 420 lines. So look for a trick.

## The trick

Each line's the next one times 1.05. So these numbers form a **geometric sequence**. Let $q$ be the factor and $S$ the total:

$$
S = a \cdot q + a \cdot q^2 + \dots + a \cdot q^n
$$

Multiply everything by $q$, and write it below, one place to the right. Nearly all the terms are in both lines. Subtract, and they're gone:

$$
q \cdot S - S = a \cdot q^{n + 1} - a \cdot q
$$

Factor out on both sides, then divide:

$$
S = a \cdot q \cdot \frac{q^n - 1}{q - 1}
$$

Here, $a$ is the payment at the **beginning** of each period, $q$ the factor for one period, and $n$ the number of payments.

**Example 1.** Check the table: $100 \cdot 1.05 \cdot \frac{1.05^4 - 1}{0.05} = 105 \cdot 4.3101 = 452.56$. Good.

If you pay at the **end** of each period, every payment grows one period less, so the $q$ in front disappears: $S = a \cdot \frac{q^n - 1}{q - 1}$.

## With months

**Example 2.** 50 at the beginning of every month, for 10 years, at 3% a year. One month has $\frac{3\%}{12} = 0.25\%$, so $q = 1.0025$, and $n = 120$: $50 \cdot 1.0025 \cdot \frac{1.0025^{120} - 1}{0.0025} = 7004.5$. You've paid in 6,000, so the bank gave you 1,004.

Always make the period of $q$ and the period of the payment the same. If you save every month, $q$ has to be a month's factor.

**Example 3.** The twins, with $q = 1.005$. She pays 120 times, and then it lies there for 420 months: $100 \cdot 1.005 \cdot \frac{1.005^{120} - 1}{0.005} = 16470$, and $16470 \cdot 1.005^{420} = 133{,}800$. He pays 420 times: $100 \cdot 1.005 \cdot \frac{1.005^{420} - 1}{0.005} = 143{,}200$. Oh. So he wins after all? By a little, yes. At 6%, his three and a half times as much money just barely catches up with her ten early years.

Did you believe the first paragraph? It told you that she wins. That's the kind of sentence you find in every brochure, and it depends completely on the rate.

**Example 4.** At 7%, $q = 1.005833$: she has about 200,000, and he has 181,000. Now she's ahead. So check the numbers yourself, especially if somebody wants your money.

## Backward

**Example 5.** You want 10,000 in 5 years, and the bank pays 2.4% a year. What do you have to save at the beginning of each month? $q = 1.002$, $n = 60$: the factor's $1.002 \cdot \frac{1.002^{60} - 1}{0.002} = 63.81$. So $a = \frac{10000}{63.81} = 156.7$.

**Example 6.** And how long does it take to get 20,000 with 200 a month at 3%, paid at the beginning? $200.5 \cdot \frac{1.0025^n - 1}{0.0025} = 20000$ gives $1.0025^n = 1.24938$, and $n = \frac{\log 1.24938}{\log 1.0025} = 89.2$. So 90 months, seven and a half years. Without interest, it'd be 100.

![Stacked bars for 10, 20, 30 and 40 years of saving 100 a month. The part that was paid in grows evenly, and the part that is interest grows faster and faster.](/figures/savingstwo.svg)

The picture shows what a long time does. After 10 years at 5%, the interest is a fifth of what you've got. After 40 years, it's more than two thirds.

One more thing that the formula doesn't tell you. In forty years, prices rise, too. With 2% inflation, 153,000 will buy what 69,000 buys today. It's still a lot more than the 48,000 that you paid in, but it isn't a fortune. So whenever somebody shows you a big number that's far in the future, ask what it's worth in today's money.

## Your turn

**Why can't you just take (number of payments) × (payment) × $q^n$?** Because only the first payment is there the whole time. The last one grows for just one period.

**What kind of sequence do the grown payments form?** A geometric one: each is the next one times $q$.

**4.8% a year, monthly payments. What's $q$?** $1 + \frac{0.048}{12} = 1.004$.

**What changes if you pay at the end of each month?** The $q$ in front disappears, because each payment grows for one month less.

**What's $1 + 2 + 4 + \dots + 2^9$ with the same trick?** $\frac{2^{10} - 1}{2 - 1} = 1023$.

## What to take away

Each payment grows for its own time, and together they're a geometric sequence. Multiply by q, subtract, and the whole row becomes one line.
