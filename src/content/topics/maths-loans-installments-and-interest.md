---
title: "Loans, Installments and Interest"
level: 4
subject: maths
unit: "F"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How much does a loan really cost? Build the formulas for compound interest, savings plans and monthly payments from a geometric sequence."
---
You borrow 200,000 dollars for a home and pay it back in 30 years. The bank asks for 955 dollars a month, which adds up to 343,739 dollars. Where do the extra 143,739 come from, and is the bank's number correct? You can check it yourself. All you need is one idea, that money has a date, and one tool, the sum of a geometric sequence.

## How does compound interest work?

In each period, the interest is added to the capital and earns interest itself. A capital $C_0$ at a rate $i$ per period becomes, after $n$ periods,

$$
C = C_0(1 + i)^n
$$

If a bank quotes a yearly rate $r$ and pays $k$ times a year, the rate per period is $i = \frac{r}{k}$. For 6% a year paid monthly, $i = 0.005$. After a year, 1,000 dollars become $1{,}000 \times 1.005^{12} = 1{,}061.68$.

### Why is the true rate higher than 6%?

Because the interest of January already works in February. The real growth in a year is 6.17%, and it is called the **effective annual rate**:

$$
i_{\text{eff}} = \left(1 + \frac{r}{k}\right)^k - 1
$$

It is the only fair way to compare two offers. 5.9% paid monthly gives 6.06% effective, a better deal for a saver than 6% paid once a year.

## Why does money have a date?

If you can earn 5% a year, 100 dollars today and 105 dollars in a year are worth the same. To add amounts from different dates, first move them all to the same one. Going forward, multiply by $(1 + i)^n$. Going backward, divide by it. The value today of a future payment is its **present value**.

A prize of 10,000 dollars paid in 8 years is worth $\dfrac{10{,}000}{1.05^8} = 6{,}768$ dollars today.

## How much will a savings plan give?

You save 150 dollars at the end of each month for 10 years, at 0.3% a month. The last payment earns nothing, the one before it earns one month of interest, and the first earns 119. The total is

$$
150\left(1 + 1.003 + 1.003^2 + \cdots + 1.003^{119}\right)
$$

It is a geometric sequence with ratio $1 + i$. Its sum gives

$$
S = P\,\frac{(1 + i)^n - 1}{i} = 150 \times \frac{1.003^{120} - 1}{0.003} = 21{,}628 \text{ dollars}
$$

You put in 18,000, and the interest added 3,628.

## How do you calculate the payment on a loan?

The bank gives you $C$ today, and you return $n$ equal payments $P$. Both sides must be worth the same **on the same date**. Take the last day. The loan has grown to $C(1 + i)^n$, and the payments have grown to the sum above:

$$
C(1 + i)^n = P\,\frac{(1 + i)^n - 1}{i} \quad \Rightarrow \quad P = C\,\frac{i(1 + i)^n}{(1 + i)^n - 1}
$$

For the home: $C = 200{,}000$, 4% a year, so $i = \frac{0.04}{12}$, and $n = 360$. The payment is 954.83 dollars. The bank is right.

### Where does each payment go?

Part of it is interest on what you still owe, and the rest reduces the debt. In the first month, the interest is $200{,}000 \times \frac{0.04}{12} = 666.67$ dollars. Only $954.83 - 666.67 = 288.16$ reduce the debt. In the second month you owe 199,711.84, and a little less goes to interest.

| Month | Interest | Paid back | Still owed |
| --- | --- | --- | --- |
| 1 | 666.67 | 288.16 | 199,711.84 |
| 2 | 665.71 | 289.12 | 199,422.71 |
| 360 | 3.17 | 951.66 | 0.00 |

At the beginning you are paying almost only interest. That is why an extra payment in the first years saves so much. Shortening the loan to 15 years raises the payment to 1,479 dollars, but the interest falls from 143,739 to 66,288.

## Your turn

**Why must $i$ and $n$ refer to the same period?** The rate tells you how much the capital grows in one period, and $n$ counts those periods. A yearly rate with a number of months would exaggerate the growth enormously.

**What does the effective annual rate tell you?** The real percentage by which money grows in a year when the interest is added several times, so offers with different periods can be compared.

**Why can't you add 100 dollars of today to 100 dollars of next year?** They have different values, because today's money could earn interest until then. Move both to the same date first.

**Why does most of the first payment go to interest?** The interest is calculated on what you still owe, and at the beginning you owe everything. As the debt falls, the share of interest falls too.

**Which sequence is behind the formulas for payments?** A geometric sequence with ratio $1 + i$, because each payment earns one more period of interest than the next.

## What to take away

Money has a date. Multiply by $(1 + i)^n$ to move it forward and divide to move it back, with the rate and the periods in the same unit. Equal payments form a geometric sequence, and its sum gives the final value of a savings plan. Setting the value of a loan equal to that of its payments gives the installment. In each one, the interest is paid first and the rest reduces the debt.
