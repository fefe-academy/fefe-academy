---
title: "Integer Exponents and Scientific Notation"
level: 2
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Negative exponents mean dividing instead of multiplying. With them, scientific notation handles the mass of an electron as easily as the distance to a star."
---
The mass of a proton is 0.00000000000000000000000000167 kg. Copy that by hand and you will probably lose a zero. Physicists write $1.67 \times 10^{-27}$ kg. The number says the same thing, and you can see its size at a glance. To use it you need to know what a negative exponent means.

## What does a negative exponent mean?

Follow the powers of 10 downward. Each step divides by 10:

$$
10^3 = 1{,}000, \quad 10^2 = 100, \quad 10^1 = 10, \quad 10^0 = 1, \quad 10^{-1} = \frac{1}{10}, \quad 10^{-2} = \frac{1}{100}
$$

A negative exponent tells you to divide, and it does not make the result negative. For any base except zero:

$$
a^{-n} = \frac{1}{a^n}
$$

So $2^{-3} = \frac{1}{8}$. With a fraction, the negative exponent turns it upside down: $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$.

The rules you know for exponents still hold. In $5^2 \div 5^6$ you subtract and get $5^{-4}$, which agrees with canceling factors: two fives on top and six at the bottom leave four at the bottom.

### How do you simplify an expression with negative exponents?

Write everything as a power of the same primes and add up the exponents:

$$
\frac{4^{-2} \times 6^3}{3^5 \times 2^{-3}} = \frac{2^{-4} \times 2^3 \times 3^3}{3^5 \times 2^{-3}} = 2^{-4 + 3 + 3} \times 3^{3 - 5} = 2^2 \times 3^{-2} = \frac{4}{9}
$$

## How does scientific notation work?

A number in **scientific notation** has two parts: a coefficient from 1 up to, but not including, 10, and a power of ten.

$$
a \times 10^n, \quad 1 \le |a| < 10
$$

The exponent says how many places the decimal point has moved. If the number is large, the exponent is positive: $384{,}000{,}000 \text{ m} = 3.84 \times 10^8$ m, the distance to the Moon. If it is smaller than 1, the exponent is negative: $0.000025 = 2.5 \times 10^{-5}$.

A result such as $34.5 \times 10^6$ is correct but not finished. Make the coefficient ten times smaller and the power ten times larger: $3.45 \times 10^7$.

## How do you multiply and divide?

Deal with the coefficients and the powers separately. Light travels at $3.0 \times 10^8$ m/s. How far does it go in a year, which has about $3.15 \times 10^7$ s?

$$
(3.0 \times 10^8) \times (3.15 \times 10^7) = 9.45 \times 10^{15} \text{ m}
$$

That distance is a **light-year**, almost ten million million kilometers.

For a division, divide the coefficients and subtract the exponents. How many protons are there in one gram, if you ignore everything else?

$$
\frac{1 \times 10^{-3}}{1.67 \times 10^{-27}} = 0.599 \times 10^{-3 - (-27)} = 0.599 \times 10^{24} = 5.99 \times 10^{23}
$$

Watch the double minus sign in the exponent. It is where most of the mistakes happen.

### How do you raise a number in scientific notation to a power?

Both parts take the exponent: $(2 \times 10^{-4})^3 = 8 \times 10^{-12}$. If the coefficient grows beyond 10, adjust it at the end.

## How do you add and subtract?

Here the powers of ten must be equal first, because you can only add things of the same size. For $4.2 \times 10^5 + 3 \times 10^4$, write the second one with $10^5$:

$$
4.2 \times 10^5 + 0.3 \times 10^5 = 4.5 \times 10^5
$$

If the exponents are very different, the smaller number hardly matters. Adding $10^3$ to $10^{12}$ changes nothing that you could notice.

## What is an order of magnitude?

The power of ten closest to a number is its **order of magnitude**. It is what scientists look at first. A person is about $10^0$ m tall, a cell measures about $10^{-5}$ m and an atom about $10^{-10}$ m. The difference between the exponents tells you that about $10^5$ atoms fit across a cell.

A rough calculation with powers of ten is also the best defense against typing errors. If $(6.1 \times 10^{-7}) \times (3.9 \times 10^{11})$ gives you $2.4 \times 10^{18}$ on the calculator, something went wrong. The exponents add up to 4, and $6 \times 4 = 24$, so the answer has to be near $2.4 \times 10^5$.

On a calculator, use the key marked EXP, EE or ×10ˣ, and type the exponent right after it. Typing "× 10" as well would make the number ten times too large.

## Your turn

**Is $5^{-2}$ a negative number?** It is positive: $\frac{1}{25} = 0.04$. The negative exponent means one divided by the power, and it has nothing to do with the sign of the result.

**How do you write 0.00072 in scientific notation?** Move the decimal point four places to the right to get 7.2. The number was smaller than 1, so the exponent is negative: $7.2 \times 10^{-4}$.

**Why must the exponents be equal before you add two numbers in scientific notation?** The power of ten works like a unit. Five hundreds and three thousands can't be added directly, but five hundreds and thirty hundreds can.

**What is $(4 \times 10^6) \div (8 \times 10^{-3})$?** The coefficients give 0.5 and the exponents give $6 - (-3) = 9$. So the result is $0.5 \times 10^9 = 5 \times 10^8$.

**How can the order of magnitude reveal a mistake on a calculator?** Add the exponents and multiply the rounded coefficients in your head. If the calculator shows a power of ten that is far from your estimate, you have typed something wrong.

## What to take away

A negative exponent means the reciprocal of the power, and all the usual rules still work. In scientific notation, multiply or divide the coefficients and add or subtract the exponents. Before adding or subtracting numbers, give them the same power of ten. Adjust the coefficient at the end so that it lies between 1 and 10, and check the order of magnitude in your head.
