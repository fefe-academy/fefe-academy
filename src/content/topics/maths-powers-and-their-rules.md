---
title: "Powers and Their Rules"
level: 1
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A power is a short way to write a repeated product. Five rules, all of them easy to rebuild from scratch, let you calculate with enormous numbers in your head."
---
Fold a sheet of paper in half and it has 2 layers. Fold it again and it has 4, then 8, then 16. After ten folds there would be 1,024 layers, if you could manage them. Writing that as $2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2$ is tiring, so mathematicians write $2^{10}$.

In $2^{10}$, the number 2 is the **base**, which says what is multiplied. The small 10 is the **exponent**, which says how many times it appears as a factor.

## How do you read and calculate a power?

You read $5^3$ as "five cubed" or "five to the third power". Its value is $5 \times 5 \times 5 = 125$. A common slip is to multiply the base by the exponent and get 15.

An exponent of 2 has its own name because of geometry. The area of a square with a side of 7 cm is $7^2 = 49$ square centimeters, so we say "seven squared". A cube with an edge of 7 cm has a volume of $7^3 = 343$ cubic centimeters.

### What about powers of ten?

They are the easiest of all. $10^6$ is a 1 followed by six zeros, one million. The exponent counts the zeros, which is why scientists use powers of ten for very large numbers.

## How do you multiply and divide powers with the same base?

Write out the factors and the rule appears by itself:

$$
3^4 \times 3^2 = (3 \times 3 \times 3 \times 3) \times (3 \times 3) = 3^6
$$

Four factors and two more make six, so you **add the exponents**. When you divide, factors cancel, and you **subtract** them:

$$
\frac{3^5}{3^2} = \frac{3 \times 3 \times 3 \times 3 \times 3}{3 \times 3} = 3^3
$$

The base stays as it was. Changing $3^4 \times 3^2$ into $9^6$ is one of the most common mistakes with powers.

## How do you raise a power to another power?

Take $(5^2)^3$. It means three copies of $5^2$ multiplied together, and each copy has two fives. That makes $2 \times 3 = 6$ fives, so you **multiply the exponents**:

$$
(5^2)^3 = 5^6
$$

## What happens when a product or a fraction is raised to a power?

The exponent reaches every factor inside the parentheses:

$$
(2 \times 5)^3 = 2^3 \times 5^3 = 8 \times 125 = 1{,}000 \qquad \left(\frac{2}{3}\right)^4 = \frac{2^4}{3^4} = \frac{16}{81}
$$

This is a good trick for mental arithmetic. To find $2^5 \times 5^5$, combine them into $(2 \times 5)^5 = 10^5 = 100{,}000$.

It doesn't work for a sum. $(2 + 3)^2$ is $5^2 = 25$, but $2^2 + 3^2$ is only 13.

| Rule | In letters | Example |
| --- | --- | --- |
| Product, same base | $a^m \times a^n = a^{m+n}$ | $2^3 \times 2^4 = 2^7$ |
| Quotient, same base | $a^m \div a^n = a^{m-n}$ | $7^8 \div 7^5 = 7^3$ |
| Power of a power | $(a^m)^n = a^{m \times n}$ | $(10^2)^4 = 10^8$ |
| Power of a product | $(a \times b)^n = a^n \times b^n$ | $(3 \times 4)^2 = 9 \times 16$ |
| Power of a quotient | $(a \div b)^n = a^n \div b^n$ | $(8 \div 2)^3 = 512 \div 8$ |

## Why is any number to the power of zero equal to 1?

Look at a list of powers of 2, going down:

$$
2^4 = 16, \quad 2^3 = 8, \quad 2^2 = 4, \quad 2^1 = 2
$$

Each step divides by 2. The next one has to be $2 \div 2 = 1$, so $2^0 = 1$. The quotient rule agrees. $5^3 \div 5^3$ is 1, because any number divided by itself is 1, and subtracting the exponents gives $5^0$.

The base can't be zero here, because the argument would divide by zero.

### How do the rules work together?

Simplify $\dfrac{(2^3)^2 \times 2^5}{2^8}$. The parentheses give $2^6$. Multiplying by $2^5$ gives $2^{11}$, and dividing by $2^8$ leaves $2^3 = 8$. You never needed to know that $2^{11}$ is 2,048.

Sometimes the bases look different and are secretly the same. In $4^3 \times 8^2$, write $4 = 2^2$ and $8 = 2^3$. You get $2^6 \times 2^6 = 2^{12} = 4{,}096$.

## How fast do powers grow?

According to an old story, the inventor of chess asked a king for one grain of wheat on the first square of the board, two on the second, four on the third, and so on, doubling each time. The king laughed at such a small wish. The last square alone would need $2^{63}$ grains, a number with 19 digits. All the wheat harvested in the world in a year is far less than that.

## Your turn

**Why is $4^2 \times 4^3$ equal to $4^5$ and not to $16^5$?** Written out, it is two fours times three fours, so there are five fours multiplied together. The base is still 4, and only the number of factors changes.

**What is the value of $(-1)^{20}$?** It is 1. There are twenty negative factors, an even number, so they pair up and every pair gives a positive result.

**How do you write $9^4$ as a power of 3?** Since $9 = 3^2$, you get $(3^2)^4$, and multiplying the exponents gives $3^8$.

**Why does a number to the power of zero give 1 instead of 0?** Lowering the exponent by one means dividing by the base. Going from $a^1$ to $a^0$ divides $a$ by itself, which gives 1 for any base except zero.

**Is $(a + b)^2$ the same as $a^2 + b^2$?** They are different unless one of the numbers is zero. With 2 and 3 the first gives 25 and the second gives 13. An exponent spreads over a product, never over a sum.

## What to take away

An exponent counts equal factors. With the same base you add exponents in a product, subtract them in a quotient and multiply them in a power of a power. An exponent outside parentheses reaches every factor inside, but it can't be shared out over a sum. Any number except zero raised to the power of zero is 1.
