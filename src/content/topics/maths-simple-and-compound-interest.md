---
title: "Simple and Compound Interest"
level: 2
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Simple interest grows in a straight line, while compound interest feeds on itself. Work out savings, loans and doubling times, and see why time matters more than the rate."
---
Put 1,000 dollars in an account that pays 5% a year. After the first year you receive 50 dollars. What happens to them decides everything. If you take them out each year, you will get 50 again and again. If you leave them in, next year they will earn interest too. The first case is **simple interest** and the second is **compound interest**.

## How do you calculate simple interest?

The interest is always calculated on the money you started with, the **principal** $P$. At a yearly rate $r$, written as a decimal, and for $t$ years:

$$
I = P\,r\,t
$$

For 1,000 dollars at 5% for 8 years, $I = 1{,}000 \times 0.05 \times 8 = 400$ dollars, and the total is 1,400.

If the time comes in months or days, turn it into years. For 90 days, use $t = \frac{90}{365}$.

## How does compound interest work?

Each year the amount is multiplied by $1 + r$. After $t$ years it has been multiplied $t$ times:

$$
A = P(1 + r)^t
$$

With the same money, $A = 1{,}000 \times 1.05^8 = 1{,}477.46$ dollars. The difference from simple interest is 77 dollars after 8 years. Give it more time and look again.

| Years | Simple at 5% | Compound at 5% |
| --- | --- | --- |
| 1 | 1,050 | 1,050.00 |
| 10 | 1,500 | 1,628.89 |
| 20 | 2,000 | 2,653.30 |
| 40 | 3,000 | 7,039.99 |

Simple interest draws a straight line. Compound interest draws a curve that starts slowly and then climbs away.

### What if interest is added every month?

A bank may offer 6% a year, added monthly. Each month it pays a twelfth of the rate, 0.5%, and there are 12 additions a year:

$$
A = P\left(1 + \frac{0.06}{12}\right)^{12t}
$$

In one year the factor is $1.005^{12} = 1.0617$. So a rate of 6% added monthly is really worth 6.17% a year. This is the **effective annual rate**, and it is the number to compare when you choose between two offers.

## How do you find the principal or the rate?

The formula has four quantities. If you know three, you can find the fourth.

**The principal.** How much should you save today, at 4% compound, to have 10,000 dollars in 12 years? Divide instead of multiplying: $P = \frac{10{,}000}{1.04^{12}} = 6{,}246$ dollars.

**The rate.** An investment went from 2,000 to 2,662 dollars in 3 years. The total factor is $1.331$, and the yearly factor is its cube root, $\sqrt[3]{1.331} = 1.10$. The rate was 10%.

**The time.** How long does it take for money at 7% to double? You need $1.07^t = 2$. Try values: $1.07^{10} = 1.967$ and $1.07^{11} = 2.105$. It takes a bit more than 10 years.

### Is there a quick way to estimate the doubling time?

Divide 72 by the rate in percent. At 7% it gives $72 \div 7 = 10.3$ years, and the exact value is 10.24. At 3% it gives 24 years, and the exact value is 23.4. This **rule of 72** has been used for centuries, and it works for anything that grows by a fixed percentage, such as prices or a population.

## Why is time more powerful than the rate?

Two sisters save for their old age. Maya puts 2,000 dollars aside once, at 25. Nora puts 4,000 aside, twice as much, at 45. Both get 6% until they are 65.

- Maya: $2{,}000 \times 1.06^{40} = 20{,}571$ dollars
- Nora: $4{,}000 \times 1.06^{20} = 12{,}829$ dollars

Maya saved half as much money and ends with far more, because hers had 20 more years to grow.

### What does compound interest do to a debt?

The same thing, against you. A credit card may charge 20% a year. A debt of 500 dollars that nobody pays becomes $500 \times 1.20^5 = 1{,}244$ dollars in five years. By the rule of 72, it doubles in less than four.

## Your turn

**What is the difference between simple and compound interest?** Simple interest is always calculated on the original amount, so it adds the same quantity every year. Compound interest is calculated on the amount that has already grown, so each year adds more than the one before.

**How much interest do 600 dollars earn at 3% simple interest in 5 years?** $600 \times 0.03 \times 5 = 90$ dollars.

**Why is 12% a year added monthly better for a saver than 12% added once?** The interest of each month starts earning interest right away. The factor is $1.01^{12} = 1.127$, so it is really worth 12.7% a year.

**About how long does it take to double your money at 6%?** The rule of 72 gives $72 \div 6 = 12$ years, which is very close to the exact value of 11.9.

**How do you find out how much to invest today to reach a given amount?** Divide the amount you want by the growth factor, $(1 + r)^t$. The longer you wait or the higher the rate, the less you need to put in at the start.

## What to take away

Simple interest is $Prt$ and grows in a straight line. Compound interest multiplies the amount by $1 + r$ every year, so it grows faster and faster. If interest is added several times a year, divide the rate and multiply the number of periods. The same formula finds the principal, the rate and the time, and starting early matters more than a slightly better rate.
