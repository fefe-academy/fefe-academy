---
title: "Problems with Sequences"
level: 2
subject: maths
unit: "D"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Savings, bacteria, swinging pendulums and chess tournaments. Decide whether something grows by adding or by multiplying, and the rest follows."
---
Two job offers. The first pays \$100 on the first day, and every day \$100 more. The second pays one cent on the first day, and every day twice as much as the day before. You'll work for 30 days. Which one do you take? Most people smile at the cent. After ten days, they're still smiling, because it's brought in \$10.23 altogether. After thirty days, they aren't smiling any more.

## Adding or multiplying?

It's the first question in every problem of this kind.

| | Arithmetic | Geometric |
| --- | --- | --- |
| Each step | plus $d$ | times $r$ |
| Words | "50 more each time", "every row 2 fewer" | "10% more", "doubles", "half of it" |
| Term $n$ | $a_1 + (n-1)d$ | $a_1 \cdot r^{\,n-1}$ |
| Sum | $\frac{n(a_1 + a_n)}{2}$ | $\frac{a_1(r^n - 1)}{r - 1}$ |
| Graph | points on a straight line | points on a curve that gets steeper |

![A graph of the total pay of two jobs over 30 days. The arithmetic job curves up gently to 46,500 dollars. The doubling job stays flat near zero for about 20 days and then shoots up, passing the other one around day 22.](/figures/jobrace.svg)

**Example 1.** The two jobs.

*First:* $a_{30} = 100 + 29 \cdot 100 = 3{,}000$, and $S_{30} = \frac{30 \cdot 3100}{2} = 46{,}500$ dollars.

*Second:* $S_{30} = \frac{0.01(2^{30} - 1)}{2 - 1} = 10{,}737{,}418.23$ dollars.

Take the cent.

## Read, sort, write it down

For each problem, first make a little list: what's $a_1$, what's $d$ or $r$, what's $n$, and do they want a **term** or a **sum**?

**Example 2.** A plant is 12 cm high and grows 3.5 cm a week. How high is it after 10 weeks? "12 cm now" is $a_1$. After 10 weeks it's $a_{11}$, since the eleventh measurement comes after ten steps. $a_{11} = 12 + 10 \cdot 3.5 = 47$ cm.

That little shift by one catches everybody at some time. If you're not sure, write down the first three terms, and count.

**Example 3.** A machine bought for \$20,000 loses 15% of its value every year. What's it worth after 6 years? It's geometric, with $r = 0.85$: $20{,}000 \cdot 0.85^6 \approx 7{,}543$ dollars.

**Example 4.** A swing goes 2 m on its first swing, and each time 5% less. How far has it gone after 20 swings? And altogether, until it stops? $r = 0.95$, and they want a sum:

$$
S_{20} = \frac{2(1 - 0.95^{20})}{0.05} \approx 25.7 \text{ m} \qquad S_\infty = \frac{2}{0.05} = 40 \text{ m}
$$

## Two conditions, two unknowns

**Example 5.** In an arithmetic sequence, $a_4 = 19$ and $a_{10} = 43$. Find the formula. Between the two are 6 steps, and together they make 24. So $d = 4$. Back from $a_4$: $a_1 = 19 - 3 \cdot 4 = 7$. So $a_n = 4n + 3$.

**Example 6.** In a geometric sequence, $a_2 = 6$ and $a_5 = 162$. Three steps multiply by $\frac{162}{6} = 27$, so $r^3 = 27$ and $r = 3$. And $a_1 = 2$.

**Example 7.** Put three numbers between 5 and 80 so that all five make a geometric sequence. It's four steps from 5 to 80: $r^4 = 16$, so $r = 2$: 5, 10, 20, 40, 80. And $r = -2$ works as well: 5, $-10$, 20, $-40$, 80. Don't lose the second one!

## When does it happen?

**Example 8.** Bacteria double every 20 minutes. At noon there are 500 of them. When are there more than a million? $500 \cdot 2^k > 1{,}000{,}000$ means $2^k > 2000$. Since $2^{10} = 1024$ and $2^{11} = 2048$, it takes 11 doublings. That's 220 minutes, so at 3:40 in the afternoon.

For now, you find exponents like that by trying. There's a button on your calculator that finds them directly, and it's called a logarithm. You'll meet it soon.

## A pattern that needs both

**Example 9.** Somebody reads 20 pages on the first day, and always 4 pages more on each following day, until the book of 440 pages is finished. How many days does it take? They ask about a total, so it's a sum. Day $n$ has $20 + 4(n - 1) = 4n + 16$ pages, and

$$
S_n = \frac{n(20 + 4n + 16)}{2} = 2n^2 + 18n = 440 \quad\Rightarrow\quad n^2 + 9n - 220 = 0 \quad\Rightarrow\quad n = 11
$$

The other solution of the equation is $-20$, and nobody reads for negative twenty days. So always look back at the story before you write down an answer.

**Example 10.** Which one's right for a city whose population goes 80,000, then 84,000, then 88,200? The differences are 4,000 and 4,200, so it isn't arithmetic. The quotients are both 1.05. So it's geometric, with 5% a year.

## Your turn

**"Every month 20 dollars more." Arithmetic or geometric?** Arithmetic. The same amount is added each time.

**"Every month 20 percent more." Arithmetic or geometric?** Geometric, with the ratio 1.2. The amount that's added keeps growing.

**A sequence has a₁ = 6, d = 5. What's the sum of the first 20 terms?** a₂₀ = 101, so the sum is 20 · 107 / 2 = 1,070.

**In a geometric sequence a₁ = 4 and a₄ = 108. What's r?** 3, because three steps multiply by 27.

**80 grams, and half of it disappears every hour. How much is left after 4 hours?** 5 grams: 80 · (1/2)⁴.

## What to take away

Ask first whether each step adds the same amount or multiplies by the same factor. Then ask whether you need one term or a sum. Count the steps, not the terms, and check your formula on the first two or three values.
