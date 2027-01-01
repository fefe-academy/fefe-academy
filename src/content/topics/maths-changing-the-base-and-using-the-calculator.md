---
title: "Changing the Base and Using the Calculator"
level: 3
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Your calculator may only know two logarithms, base 10 and base e. One short formula gives you all the others, and a few estimates keep you safe."
---
There's a key with "log" on your calculator, and one with "ln". But the sourdough wants to know $\log_2 1000$, and there's no such key. Do you have to buy a better machine? No. Every logarithm is only a stretched copy of every other one. You just have to find out by how much.

## The formula

Call the number you want $x$: $\; x = \log_a b$. Then $a^x = b$. Take the logarithm to base 10 on both sides. The laws of logarithms bring the exponent down: $x \cdot \log a = \log b$. So

$$
\log_a b = \frac{\log b}{\log a} = \frac{\ln b}{\ln a}
$$

The number on top, the base at the bottom. In the way you write $\log_a b$, the base is at the bottom as well, so it's easy to remember.

**Example 1.** $\log_2 1000 = \frac{\log 1000}{\log 2} = \frac{3}{0.30103} = 9.966$. With the other key: $\frac{\ln 1000}{\ln 2} = \frac{6.9078}{0.6931} = 9.966$. Any base will do, as long as you use the same one twice.

**Example 2.** Be careful: $\frac{\log 1000}{\log 2}$ isn't $\log 500$. Dividing two logarithms is one thing, and the logarithm of a quotient is another: $\log 500 = \log 1000 - \log 2 = 2.699$. Mixing these up is the number one mistake with this topic.

## Estimate first

Before you press anything, put the number between two powers.

**Example 3.** $\log_3 50$: $3^3 = 27$ and $3^4 = 81$, so it must be 3 point something. The calculator says 3.56. If it says 1.23, you've typed $\log(50 : 3)$.

**Example 4.** $\log_{0.5} 10$: powers of one half get smaller, so you need a negative exponent to reach 10. $2^3 = 8$ and $2^4 = 16$, so it's between $-3$ and $-4$: $-3.32$.

| Want | Estimate | Calculator |
| --- | --- | --- |
| $\log_2 20$ | between 4 and 5 | 4.32 |
| $\log_7 300$ | $7^3 = 343$, a bit under 3 | 2.93 |
| $\log_{12} 1.1$ | close to 0 | 0.038 |
| $\log_5 0.3$ | between −1 and 0 | −0.75 |

## Stretched copies

![Three logarithm curves through the same point at 1 and 0, with the bases 2, e and 10. They have the same shape, and the one with base 2 is the steepest.](/figures/logfamily.svg)

In the formula, $\frac{1}{\log a}$ is just a fixed number. So $\log_2 x$ is always 3.32 times as big as $\log x$, whatever $x$ is. And $\ln x = 2.303 \cdot \log x$. All these curves go through $(1, 0)$, and all of them have the same shape.

**Example 5.** Swap the two numbers, and the fraction turns over: $\log_2 10 = 3.32$ and $\log_{10} 2 = 0.301 = \frac{1}{3.32}$. So $\log_a b \cdot \log_b a = 1$.

**Example 6.** You can often do it without any calculator, if both numbers are powers of something: $\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac 53$. And $\log_{\sqrt 3} 9 = \frac{2}{1/2} = 4$.

**Example 7.** A chain: $\log_2 3 \cdot \log_3 5 \cdot \log_5 8$. Write everything with one base, and the middle cancels: $\frac{\log 3}{\log 2} \cdot \frac{\log 5}{\log 3} \cdot \frac{\log 8}{\log 5} = \frac{\log 8}{\log 2} = 3$.

## Solving real problems

**Example 8.** A cup of coffee has 120 mg of caffeine. Your body breaks it down so that 13% of what's left disappears each hour. After how many hours are there 30 mg left? $120 \cdot 0.87^t = 30$, so $0.87^t = 0.25$, and $t = \frac{\log 0.25}{\log 0.87} = 9.95$ hours. Both logarithms are negative, and so the result's positive. A cup at 5 in the afternoon is still a quarter awake at 3 in the morning.

**Example 9.** A piece of music software stores numbers as zeros and ones. With $n$ places, you can write $2^n$ different values. How many places do you need for 60,000 loudness steps? $\log_2 60000 = 15.87$, so 16. Here, you have to round **up**. With 15, you'd have only 32,768.

**Example 10.** Logarithms with bases below 1 are the same curves, turned upside down. $\log_{1/2} x = \frac{\log x}{\log 0.5} = -\log_2 x$, because $\log 0.5 = -\log 2$. So $\log_{1/2} 8 = -3$. That's good to know for inequalities: with a base below 1, a bigger number has a **smaller** logarithm.

Here's a little table to have in your head. With $\log 2 \approx 0.30$ and $\log 3 \approx 0.48$, you can get nearly all the others: $\log 4 = 0.60$, $\log 5 = 1 - 0.30 = 0.70$, $\log 6 = 0.78$, $\log 8 = 0.90$, $\log 9 = 0.95$. Then $\log_2 9$ is about $0.95 : 0.30$, a bit more than 3. If your calculator says something else, you typed something wrong.

## Your turn

**How do you work out $\log_5 90$ with a normal calculator?** $\frac{\log 90}{\log 5} = 2.80$. The number on top, the base below.

**Is $\frac{\log 8}{\log 2}$ the same as $\log 4$?** No. It's $\log_2 8 = 3$, while $\log 4 = 0.602$.

**Does it matter if you use log or ln?** No, as long as you use the same one on top and at the bottom.

**$\log_3 7 = 1.77$. What's $\log_7 3$?** $\frac{1}{1.77} = 0.565$. Swapping the two turns the fraction over.

**What's $\log_4 8$ without a calculator?** $\frac{\log_2 8}{\log_2 4} = \frac 32$.

## What to take away

log_a b = log b : log a, in any base you like. Estimate between two powers first, and never mix up a quotient of logarithms with the logarithm of a quotient.
