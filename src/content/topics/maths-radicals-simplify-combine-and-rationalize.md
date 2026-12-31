---
title: "Radicals: Simplify, Combine and Rationalize"
level: 3
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A radical is a power with a fraction for an exponent. Use that to simplify roots, combine them and clear them out of a denominator."
---
You know that $\sqrt{9} = 3$, but what could $9^{1/2}$ mean? Ask the rules of exponents. If you square $9^{1/2}$, the exponents multiply and you get $9^1 = 9$. A number whose square is 9 is $\sqrt{9}$. So the exponent $\frac{1}{2}$ **is** the square root, and every fact about roots becomes a fact about exponents that you already know.

## How do roots and fractional exponents match?

$$
\sqrt[n]{a^m} = a^{m/n}
$$

The denominator of the exponent is the index of the root, and the numerator is the power inside. For example, $8^{2/3} = \sqrt[3]{8^2} = \sqrt[3]{64} = 4$. You can also take the root first, which keeps the numbers small: $\left(\sqrt[3]{8}\right)^2 = 2^2 = 4$.

A negative exponent still means a reciprocal: $16^{-3/4} = \dfrac{1}{\left(\sqrt[4]{16}\right)^3} = \dfrac{1}{8}$.

## How do you simplify a radical?

Factor the number inside and take out every complete group. A square root releases pairs, a cube root releases groups of three.

$$
\sqrt{360} = \sqrt{2^3 \times 3^2 \times 5} = 2 \times 3\sqrt{2 \times 5} = 6\sqrt{10}
$$

$$
\sqrt[3]{54x^7} = \sqrt[3]{2 \times 3^3 \times x^6 \times x} = 3x^2\sqrt[3]{2x}
$$

To bring a factor back inside, raise it to the index: $5\sqrt{3} = \sqrt{25 \times 3} = \sqrt{75}$. This is a good way to compare. Is $5\sqrt{3}$ larger than $6\sqrt{2}$? They are $\sqrt{75}$ and $\sqrt{72}$, so yes.

## How do you add radicals?

Only **like radicals** can be added, those with the same index and the same number inside. Simplify first, because they are often in disguise:

$$
2\sqrt{12} - \sqrt{75} + 4\sqrt{27} = 4\sqrt{3} - 5\sqrt{3} + 12\sqrt{3} = 11\sqrt{3}
$$

If they don't become alike, as in $\sqrt{2} + \sqrt{3}$, leave the sum as it is. It is not $\sqrt{5}$.

## How do you multiply and divide them?

With the same index, put everything under one root: $\sqrt{6} \times \sqrt{15} = \sqrt{90} = 3\sqrt{10}$.

With different indices, go through exponents and find a common denominator:

$$
\sqrt{2} \times \sqrt[3]{4} = 2^{1/2} \times 2^{2/3} = 2^{7/6} = 2\sqrt[6]{2}
$$

A root of a root multiplies the indices: $\sqrt[3]{\sqrt{a}} = \sqrt[6]{a}$.

## How do you rationalize a denominator?

To **rationalize** is to rewrite a fraction so that no root is left at the bottom. It makes fractions easy to add and to compare.

**One square root.** Multiply top and bottom by it:

$$
\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{\sqrt{3} \times \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}
$$

**A higher root.** Complete the power. For $\sqrt[3]{2}$ you need two more factors of 2:

$$
\frac{1}{\sqrt[3]{2}} = \frac{\sqrt[3]{4}}{\sqrt[3]{2} \times \sqrt[3]{4}} = \frac{\sqrt[3]{4}}{2}
$$

**A sum or a difference.** Multiply by the **conjugate**, the same expression with the opposite sign in the middle. The product is a difference of squares, and squares kill the roots:

$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4(\sqrt{7} + \sqrt{3})}{(\sqrt{7})^2 - (\sqrt{3})^2} = \frac{4(\sqrt{7} + \sqrt{3})}{4} = \sqrt{7} + \sqrt{3}
$$

Multiplying by the same expression instead of the conjugate would leave a middle term with a root in it, and you would be no better off.

### How does it look in a full exercise?

Simplify $\dfrac{3 + \sqrt{5}}{3 - \sqrt{5}} + \dfrac{3 - \sqrt{5}}{3 + \sqrt{5}}$.

The common denominator is $(3 - \sqrt{5})(3 + \sqrt{5}) = 9 - 5 = 4$. The top is $(3 + \sqrt{5})^2 + (3 - \sqrt{5})^2 = 14 + 6\sqrt{5} + 14 - 6\sqrt{5} = 28$. The answer is 7. All the roots have disappeared, although nobody would guess it from the first line.

## Your turn

**What does $25^{3/2}$ mean, and what is its value?** It is the cube of the square root of 25, because the denominator is the index of the root. That gives $5^3 = 125$.

**How do you simplify $\sqrt{200}$?** The largest perfect square inside is 100, so it is $10\sqrt{2}$.

**Why can you add $3\sqrt{2}$ and $5\sqrt{2}$ but not $\sqrt{2}$ and $\sqrt{5}$?** Like radicals behave like like terms: three and five of the same thing make eight of it. The roots of 2 and 5 are different numbers, with nothing in common to count.

**What do you multiply by to rationalize $\frac{1}{4 + \sqrt{6}}$?** By the conjugate, $4 - \sqrt{6}$, on top and bottom. The denominator becomes $16 - 6 = 10$.

**How do you multiply roots with different indices?** Write them as powers with fractional exponents, add the exponents with a common denominator, and turn the result back into a single root.

## What to take away

A root is a power with a fractional exponent, so all the rules of exponents apply to it. Simplify by taking complete groups of factors out of the root. Add only like radicals. To clear a denominator, multiply by the root that completes the power, or by the conjugate when there is a sum or a difference.
