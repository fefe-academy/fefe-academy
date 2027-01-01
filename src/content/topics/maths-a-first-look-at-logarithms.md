---
title: "A First Look at Logarithms"
level: 2
subject: maths
unit: "H"
order: 14
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A logarithm answers one question: which exponent do I need? That is enough to handle doubling times, earthquakes, sound and acidity."
---
How many times do you have to double 1 to reach 1,024? You are looking for an exponent. $2^{10} = 1{,}024$, so the answer is 10. A **logarithm** is the name for exactly that number, and the question is written like this:

$$
\log_2 1{,}024 = 10
$$

You read it as "the logarithm of 1,024 to base 2 is 10". In general, $\log_b a = c$ means the same as $b^c = a$. The base of the power is the base of the logarithm, and the logarithm **is** the exponent.

## How do you calculate a logarithm by hand?

Turn it back into a power and ask which exponent works.

- $\log_3 81 = 4$, because $3^4 = 81$.
- $\log_5 \frac{1}{25} = -2$, because $5^{-2} = \frac{1}{25}$.
- $\log_4 2 = \frac{1}{2}$, because the square root of 4 is 2.
- $\log_7 1 = 0$, because $7^0 = 1$. The same happens with any base.
- $\log_9 9 = 1$, because $9^1 = 9$.

A power of a positive number is always positive. No exponent turns 2 into $-8$ or into 0, so negative numbers and zero have no logarithm. The logarithm itself can be negative, as in the second example.

## Which bases are used most?

The **common logarithm** has base 10, and it is written $\log a$ without a base. It counts powers of ten, so $\log 1{,}000 = 3$ and $\log 0.01 = -2$.

What about $\log 500$? The number 500 lies between $10^2$ and $10^3$, so its logarithm lies between 2 and 3. A calculator gives 2.699. If you know the common logarithm of a number, you know how large it is. The whole part, 2, tells you that the number has three digits.

The **natural logarithm**, written $\ln a$, has a base of $e = 2.718\ldots$, a number that appears whenever something grows or decays continuously. Your calculator has a key for each.

## What are logarithms good for?

They get exponents out of hiding. Money at 5% compound interest grows by a factor of $1.05^t$. When will it have tripled? You need $1.05^t = 3$, so $t = \log_{1.05} 3$.

Your calculator may not have that base. You can change it to any other base by dividing:

$$
\log_b a = \frac{\log a}{\log b}
$$

Here $t = \frac{\log 3}{\log 1.05} = \frac{0.4771}{0.02119} = 22.5$ years.

### Why do logarithms turn products into sums?

Take $100 \times 1{,}000 = 100{,}000$. Their logarithms are 2, 3 and 5, and $2 + 3 = 5$. When you multiply powers you add the exponents, and logarithms are exponents. So

$$
\log(a \times b) = \log a + \log b
$$

Around 1614 the Scottish mathematician John Napier published tables of logarithms based on this idea. An astronomer who had to multiply two long numbers could look up their logarithms, add them, and look up the answer. For more than three centuries, until calculators arrived, engineers worked like that.

## Why do scientists use logarithmic scales?

Some quantities cover a range so wide that ordinary numbers become useless. A logarithmic scale squeezes them. Each step on the scale means multiplying by a fixed amount.

**Earthquakes.** One more unit of magnitude means that the ground moves 10 times as much. An earthquake of magnitude 7 shakes it $10^2 = 100$ times more than one of magnitude 5.

**Sound.** Every 10 decibels multiply the intensity by 10. A concert of 110 dB is $10^5$ times more intense than a conversation of 60 dB, although it doesn't feel anything like 100,000 times as loud.

**Acidity.** One unit of pH is a factor of 10 in the concentration of acid. Lemon juice with a pH of 2 is 1,000 times more acidic than coffee with a pH of 5.

### How do you compare two values on such a scale?

Subtract them, and raise 10 to the difference. For earthquakes of 8.2 and 6.5, the difference is 1.7 and $10^{1.7} = 50$. The larger one moves the ground about 50 times more. Dividing 8.2 by 6.5 would mean nothing at all.

## Your turn

**What question does $\log_2 32$ ask?** It asks which exponent turns 2 into 32. Since $2^5 = 32$, the answer is 5.

**Why does $\log(-100)$ not exist?** There would have to be an exponent that makes a power of 10 negative. Powers of 10 are always positive, whatever the exponent, so no such number exists.

**Between which whole numbers does $\log 7{,}400$ lie?** Between 3 and 4, because 7,400 lies between $10^3$ and $10^4$. It is closer to 4, and a calculator gives 3.87.

**What is $\log 1$, and why is it the same in every base?** It is 0. Any base raised to the power of zero gives 1, so the exponent needed is always zero.

**How much more does the ground move in an earthquake of magnitude 6 than in one of magnitude 4?** The difference is 2 units, and each unit multiplies by 10, so it moves $10^2 = 100$ times more.

## What to take away

A logarithm is an exponent: $\log_b a = c$ says the same as $b^c = a$. Only positive numbers have one. Use it to find an unknown exponent, and change the base by dividing two common logarithms. On logarithmic scales such as decibels, magnitudes and pH, equal steps mean equal factors, so you compare values by subtracting them and raising 10 to the difference.
