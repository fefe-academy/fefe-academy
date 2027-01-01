---
title: "Calculating with Scientific Notation"
level: 2
subject: maths
unit: "B"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Multiply the mass of a planet by the size of an atom and never count a zero. Worked problems with very large and very small numbers."
---
There are about 30,000,000,000,000 cells in your body, and each of them is about 0.00001 m across. If you laid them all in a row, how long would it be? You could write down all of those zeros and hope that none of them falls off the table. Or you could write $3 \cdot 10^{13}$ and $10^{-5}$, and have the answer before somebody else has finished counting.

## A short reminder

In **scientific notation**, a number is written as $a \cdot 10^n$, where $1 \le a < 10$ and $n$ is an integer. The $a$ carries the digits, and the $n$ carries the size.

$$
384{,}000{,}000 = 3.84 \cdot 10^8 \qquad 0.0000072 = 7.2 \cdot 10^{-6}
$$

The exponent is called the **order of magnitude**. Two numbers with the same exponent play in the same league.

## Multiplying and dividing: two separate jobs

The digits go with the digits, and the powers with the powers.

**Example 1.** All the cells in a row:

$$
3 \cdot 10^{13} \cdot 1 \cdot 10^{-5} = 3 \cdot 10^{8} \text{ m}
$$

That's 300,000 km. Your cells would reach most of the way to the Moon.

**Example 2.** $(4 \cdot 10^5) \cdot (6 \cdot 10^{-2}) = 24 \cdot 10^3$. But 24 isn't between 1 and 10, so push the point one place: $2.4 \cdot 10^4$. When the front gets ten times **smaller**, the power has to get ten times **bigger**.

**Example 3.**

$$
\frac{1.5 \cdot 10^{11}}{3 \cdot 10^{8}} = 0.5 \cdot 10^{3} = 5 \cdot 10^{2}
$$

Those are the distance to the Sun in meters and the speed of light in meters per second. So light needs about 500 seconds to get here, a bit more than eight minutes.

![A ladder of sizes in powers of ten, from the atom at ten to the negative ten meters, through a virus, a hair, a person and a mountain, up to the Earth, and the distance to the Sun at about ten to the eleventh.](/figures/powerten.svg)

## Adding and subtracting: first the same power

$3 \cdot 10^5 + 2 \cdot 10^4$ isn't $5 \cdot 10^9$, and it isn't $5 \cdot 10^5$. You can't add three hundred-thousands and two ten-thousands as if they were the same thing. Give both of them the same power of ten first.

**Example 4.**

$$
3 \cdot 10^5 + 2 \cdot 10^4 = 3 \cdot 10^5 + 0.2 \cdot 10^5 = 3.2 \cdot 10^5
$$

**Example 5.** $5.1 \cdot 10^{-3} - 8 \cdot 10^{-4} = 5.1 \cdot 10^{-3} - 0.8 \cdot 10^{-3} = 4.3 \cdot 10^{-3}$.

It's best to change the smaller one into the bigger power. And if the exponents are far apart, the small number doesn't matter at all. $2 \cdot 10^{24} + 5 \cdot 10^3$ is $2 \cdot 10^{24}$. If a fly lands on a planet, the planet doesn't notice.

## Powers

**Example 6.** $(2 \cdot 10^{-3})^4 = 2^4 \cdot 10^{-12} = 1.6 \cdot 10^{-11}$.

## Problems from top to bottom

**Example 7.** The Earth has a mass of $5.97 \cdot 10^{24}$ kg, and the Moon $7.35 \cdot 10^{22}$ kg. How many Moons would you need to balance it?

$$
\frac{5.97 \cdot 10^{24}}{7.35 \cdot 10^{22}} \approx 0.812 \cdot 10^{2} \approx 81
$$

**Example 8.** One drop of blood, about $0.05$ mL, holds roughly 5 million red blood cells in each cubic millimeter. How many are in the drop? One milliliter is $10^3$ mm³, so the drop is $5 \cdot 10^{-2} \cdot 10^{3} = 50$ mm³. Then

$$
5 \cdot 10^{1} \cdot 5 \cdot 10^{6} = 25 \cdot 10^{7} = 2.5 \cdot 10^{8}
$$

A quarter of a billion, in a single drop.

## Estimate first

Before you touch the calculator, look only at the powers. In Example 7, $10^{24} \div 10^{22}$ is a hundred, and 6 divided by 7 is a bit less than one. So it must be a bit less than 100. If your calculator says 8,122, you've pressed something wrong.

On the calculator, use the key marked **EXP**, **EE** or **×10ˣ**. For $3 \cdot 10^8$, type `3 EXP 8`. Lots of people type `3 × 10 EXP 8` by mistake, and that's ten times too much.

| Operation | What the digits do | What the powers do |
| --- | --- | --- |
| multiply | multiply | add the exponents |
| divide | divide | subtract the exponents |
| add, subtract | add, subtract | must be equal first |
| power | get the power | multiply the exponents |

Did you notice something in Example 8? The units were changed **before** anything was multiplied. Do that every time. Write all the lengths in meters, all the masses in kilograms, and all the times in seconds, and let the powers of ten carry the conversions.

## Your turn

**What's (2 · 10³) · (4 · 10⁵)?** 8 · 10⁸. Multiply the digits, and add the exponents.

**Is 35 · 10⁴ in scientific notation?** No. The front must be at least 1 and less than 10, so it's 3.5 · 10⁵.

**What's 6 · 10⁷ + 3 · 10⁶?** 6.3 · 10⁷. First write the second one as 0.3 · 10⁷.

**How many times bigger is 10⁹ than 10⁶?** A thousand times. 9 − 6 = 3, and 10³ is a thousand.

**What's (8 · 10⁻²) ÷ (2 · 10⁻⁵)?** 4 · 10³. The exponent is −2 − (−5) = 3.

## What to take away

Multiply and divide the digits and the powers separately, and then fix the front if it's outside 1 to 10. Before you add or subtract, make the powers equal. Estimate with the powers first.
