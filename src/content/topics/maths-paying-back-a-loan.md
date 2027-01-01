---
title: "Paying Back a Loan"
level: 3
subject: maths
unit: "B"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Where does the money go when you pay back a loan? See why the first payments are nearly all interest, and work out the monthly payment yourself."
---
"A new scooter for only 79 a month!" It costs 3,000, and you'd pay for five years. That's 60 payments, 4,740 altogether. So you'd pay for one scooter and get more than half of another one that somebody else is riding. Is that normal, or is it robbery? After this lesson, you'll be able to find out with a calculator and a minute of time.

## What happens in one month

Every payment has two jobs. First, it pays the **interest** for the month on everything you still owe. Only what's left after that makes the **debt** smaller.

**Example 1.** You borrow 1,200 at 1% a month, and you pay back 200 a month.

| Month | Interest | Off the debt | Still owed |
| --- | --- | --- | --- |
| 1 | 12.00 | 188.00 | 1012.00 |
| 2 | 10.12 | 189.88 | 822.12 |
| 3 | 8.22 | 191.78 | 630.34 |
| 4 | 6.30 | 193.70 | 436.64 |
| 5 | 4.37 | 195.63 | 241.01 |
| 6 | 2.41 | 197.59 | 43.42 |

The interest goes down each month, since there's less and less debt. So more of each payment's left for the debt itself. In the seventh month, a small rest of 43.85 remains.

**Example 2.** What if you only pay 12 a month? Then you pay just the interest. In a hundred years, you'd still owe 1,200. And if you pay 10, the debt **grows**. That's how people sink with a credit card that lets them choose a tiny payment.

## The same payment each month

Usually, you want to pay the same amount every month and be finished exactly at the end. What should it be? Look at the bank's side. If it had kept its money $D$, it would've grown to $D \cdot q^n$. Instead, it gets $n$ payments of $a$, and it can put each of them to work again. At the end, both have to be worth the same:

$$
D \cdot q^n = a \cdot \frac{q^n - 1}{q - 1}
$$

Solve for $a$:

$$
a = D \cdot \frac{q^n (q - 1)}{q^n - 1}
$$

This kind of loan's called an **amortizing loan**, and the payment's the **installment**.

**Example 3.** 1,200 at 1% a month, to be paid back in 6 months: $q^6 = 1.06152$, $a = 1200 \cdot \frac{1.06152 \cdot 0.01}{0.06152} = 207.06$. That fits the table. With 200, a little was left over.

**Example 4.** The scooter. A bank offers 3,000 for five years at 8% a year: $q = 1 + \frac{0.08}{12} = 1.006667$, $n = 60$, and $a = 60.83$. Altogether, that's 3,650. The dealer wants 79! His rate would be about 19.5% a year. So now you know.

## A mortgage

A loan for a house is the same thing, only longer. And time's expensive.

**Example 5.** 150,000 at 3.6% a year, so 0.3% a month.

| Years | Payment a month | Paid altogether | Interest |
| --- | --- | --- | --- |
| 15 | 1,080 | 194,350 | 44,350 |
| 25 | 759 | 227,700 | 77,700 |
| 30 | 682 | 245,510 | 95,510 |

From 25 to 30 years, you pay 77 less each month, and 18,000 more in the end.

![Bars for the payments of a 25-year loan, one for each year. Each bar has the same height. The part for interest is large at the beginning and small at the end.](/figures/loansplit.svg)

**Example 6.** In the first month of the 25-year loan, the interest is $0.003 \cdot 150000 = 450$. Only 309 of your 759 go toward the house. That changes very slowly. After ten years, which is 40% of the time, you still owe about 105,400, so you've paid back less than a third.

What you still owe after $k$ payments is what the loan has grown to, minus what your payments have grown to:

$$
D_k = D \cdot q^k - a \cdot \frac{q^k - 1}{q - 1}
$$

## Paying a bit extra

**Example 7.** In the same loan, you pay back an extra 10,000 right at the start. Now it's 140,000. If you keep paying 759, when are you finished? From the formula: $q^n = \frac{a}{a - D(q - 1)} = \frac{759}{759 - 420} = 2.2389$, $n = \frac{\log 2.2389}{\log 1.003} = 269$. That's 31 months earlier! So 10,000 at the beginning saves you about 23,500 at the end. Early money's strong money, in both directions.

## Before you sign

- Ask for the **APR**, the yearly rate with all the fees in it. It's the only number that you can compare.
- Multiply the payment by the number of payments. What does the thing really cost?
- Be careful with "0%". Sometimes the interest is hidden in the price. Ask what it costs if you pay cash.
- Longer means smaller payments and a lot more interest.

## Your turn

**What does a payment pay first?** The interest of that month. Only the rest makes the debt smaller.

**You owe 5,000 at 0.5% a month and pay 100. How much debt's gone after the first month?** Interest 25, so the debt goes down by 75.

**Why are the first payments of a mortgage mostly interest?** Because the debt's still large, and the interest is a percentage of it.

**What happens if the payment is smaller than the interest?** The debt grows, and you'll never be finished.

**Same loan, half the time. Is the payment twice as high?** Less than twice, because you pay a lot less interest.

## What to take away

Each payment covers the interest first, and the rest reduces the debt. The payment follows from D·qⁿ = a(qⁿ − 1)/(q − 1), and a longer loan always costs more in the end.
