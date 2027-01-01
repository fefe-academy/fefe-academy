---
title: "The Laws of Powers"
level: 2
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Five short rules make monsters like 8⁵ · 4⁷ harmless. See where each rule comes from, and you will never mix them up."
---
What's $2^{10}$ times $2^{20}$? You could work out both of them, 1,024 and 1,048,576, and then multiply those by hand. Or you could look at it for three seconds and say $2^{30}$. That's what the laws of powers are for. They turn multiplying into adding, and adding has always been the easier job.

## What a power really says

$a^n$ is short for $n$ factors of $a$, all multiplied together. The $a$ is the **base**, and the $n$ is the **exponent**. Every one of the laws follows from that, just by counting factors.

$$
5^3 \cdot 5^4 = (5 \cdot 5 \cdot 5) \cdot (5 \cdot 5 \cdot 5 \cdot 5) = 5^7
$$

Three fives and four more fives are seven fives. So you add the exponents. You don't multiply them, and you don't touch the base.

## The five laws

| Law | In letters | Example |
| --- | --- | --- |
| Same base, multiply | $a^m \cdot a^n = a^{m+n}$ | $3^4 \cdot 3^2 = 3^6$ |
| Same base, divide | $a^m \div a^n = a^{m-n}$ | $7^9 \div 7^6 = 7^3$ |
| Power of a power | $(a^m)^n = a^{m \cdot n}$ | $(2^3)^4 = 2^{12}$ |
| Same exponent, multiply | $a^n \cdot b^n = (a \cdot b)^n$ | $4^3 \cdot 25^3 = 100^3$ |
| Same exponent, divide | $a^n \div b^n = \left(\frac{a}{b}\right)^n$ | $60^4 \div 6^4 = 10^4$ |

![Three rows of little tiles. In the first, three tiles and four tiles join to make seven. In the second, two of six tiles are canceled by two below and four are left. In the third, four packs of three tiles each make twelve.](/figures/powerlaws.svg)

And there are two special cases. $a^1 = a$, because it's a single factor. And $a^0 = 1$, as long as $a$ isn't zero. Why? Divide $a^3$ by $a^3$. That's surely 1. But the second law says $a^{3-3} = a^0$. So they have to be the same.

## What there's no law for

Look at the table once more. There's nothing in it about **plus** or **minus**. $2^3 + 2^4$ is $8 + 16 = 24$, and that isn't a power of 2 at all. The same is true of $(a + b)^2$, which is **not** $a^2 + b^2$: try $(3 + 4)^2 = 49$, while $9 + 16 = 25$.

And if the bases are different **and** the exponents are different, as in $2^3 \cdot 5^2$, there's nothing to put together. Just work it out.

## Make the bases the same

The laws get really useful when you see that two different bases are secretly the same.

**Example 1.** $8^5 \cdot 4^7$. Both 8 and 4 are powers of 2:

$$
(2^3)^5 \cdot (2^2)^7 = 2^{15} \cdot 2^{14} = 2^{29}
$$

**Example 2.**

$$
\frac{9^4 \cdot 27^2}{3^{11}} = \frac{3^8 \cdot 3^6}{3^{11}} = 3^{14 - 11} = 3^3 = 27
$$

**Example 3.** With mixed bases, break everything into primes:

$$
\frac{6^5 \cdot 10^2}{2^4 \cdot 15^2} = \frac{2^5 \cdot 3^5 \cdot 2^2 \cdot 5^2}{2^4 \cdot 3^2 \cdot 5^2} = 2^3 \cdot 3^3 = 6^3 = 216
$$

Count the 2s, count the 3s, count the 5s, each in its own corner. It's like sorting laundry.

## With a minus sign

**Example 4.** $(-2)^4$ is $(-2)(-2)(-2)(-2) = 16$, and $(-2)^5 = -32$. An **even** exponent makes it positive, an **odd** one leaves it negative. Without the parentheses, $-2^4$ means "the opposite of $2^4$", so it's $-16$.

**Example 5.** The laws work with negative bases as well: $(-3)^7 \div (-3)^4 = (-3)^3 = -27$.

## With letters

**Example 6.** $(2x^3)^4$. Everything inside gets the exponent, the 2 as well:

$$
2^4 \cdot x^{12} = 16x^{12}
$$

And $\dfrac{x^5 y^3}{x^2 y}$ becomes $x^3 y^2$. A letter without an exponent has an invisible 1.

**Example 7.** Which is greater, $2^{300}$ or $3^{200}$? No calculator can show you those. But make the exponents the same: $2^{300} = (2^3)^{100} = 8^{100}$, and $3^{200} = (3^2)^{100} = 9^{100}$. So $3^{200}$ wins.

## Which law do I need?

When you get stuck, go through these questions in this order.

1. Is there a plus or a minus between the powers? Then no law applies. Work out each part, or take out a common factor: $2^{10} + 2^{10} = 2 \cdot 2^{10} = 2^{11}$.
2. Are the bases equal, or can you make them equal? Then deal with the exponents.
3. Are the exponents equal? Then put the bases together.
4. None of that? Break the bases into primes, and ask again.

**Example 8.** $25^3 \cdot 4^3$. The bases are different, but the exponents are the same, so it's $100^3$, a million. In your head! If you'd started with $25^3 = 15{,}625$, you'd still be busy.

## Your turn

**What's 10⁶ · 10³?** 10⁹. Same base, so add the exponents.

**What's (5²)³?** 5⁶. In a power of a power, the exponents are multiplied.

**Why is 7⁰ equal to 1?** Because 7⁴ ÷ 7⁴ is 1, and the division law gives 7⁴⁻⁴ = 7⁰ for the same thing.

**Is 3² + 3³ the same as 3⁵?** No. 9 + 27 = 36, and 3⁵ = 243. There's no law for adding powers.

**What's 2⁶ · 5⁶?** 10⁶, a million. The exponents are the same, so you can multiply the bases.

## What to take away

Same base: add the exponents when you multiply, subtract them when you divide. A power of a power: multiply them. Same exponent: put the bases together. For plus and minus there's no law at all.
