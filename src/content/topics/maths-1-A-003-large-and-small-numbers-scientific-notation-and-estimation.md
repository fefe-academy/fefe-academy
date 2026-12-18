---
title: "Large and Small Numbers: Scientific Notation and Estimation"
level: 1
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Some numbers are too big to write out and some are too small to see, so we learn two shortcuts: a way to write them compactly and a way to judge them roughly."
---

The distance from the Earth to the Sun is about 149,600,000 kilometers. And the width of a DNA molecule is about 2 nanometers. And a single sheet of paper is about 0.0001 meters thick. And every one of those numbers is perfectly ordinary, and every one of them is awkward to write, compare, or work with.

And this lesson gives you two tools for that problem. And the first is scientific notation, a compact way of writing a number using powers of ten. And the second is estimation, which is the habit of getting a rough answer quickly and honestly, and then deciding whether the rough answer is good enough to act on.

## Why ordinary notation runs out

And the difficulty is not the writing. It is the comparing. And to see which of 9,000,000 and 8,000,000 is larger, you have to count digits, and as numbers get longer the counting gets slower and more error-prone, because you are comparing strings of symbols rather than magnitudes.

And the fix is to change what you compare. And instead of comparing 9,000,000 with 8,000,000, compare the powers of ten that scale them, and the comparison becomes immediate.

## Scientific notation

And any number can be written as a number between 1 and 10 multiplied by ten raised to some whole power. And that number between 1 and 10 is called the **coefficient**, and the whole power is called the **exponent**. And so:

$$
9{,}000{,}000 = 9 \times 10^6
$$

And the rule for converting is simple. And you write the number in ordinary form, then move the decimal point until only one digit is to its left, and then count how many places you moved. And if you moved it to the left, the exponent is positive; if you moved it to the right, the exponent is negative.

### Worked calculation: converting both ways

And take 46,000. And move the decimal point left until one digit remains on the left, which means moving it four places: 46,000 becomes 4.6. And four places to the left means a positive exponent, so the number is 4.6 times ten to the sixth, and 4.6 times a million is 4,600,000, which is ten times too big, so it is ten to the fifth.

$$
46{,}000 = 4.6 \times 10^4
$$

And now go the other way, and take 0.00032. And move the decimal point right until one digit is to its left, which is four places to the right, so the exponent is negative and the number is 3.2 times ten to the minus four.

$$
0.00032 = 3.2 \times 10^{-4}
$$

And the same convention handles very large numbers. And the mass of the Earth is about $5.97 \times 10^{24}$ kilograms, and the number of atoms in a grain of sand is of the order of $10^{19}$, and both are easy to write and easy to compare.

## Multiplying and dividing in scientific notation

And the reason to learn this is that arithmetic becomes much easier. And when you multiply, you multiply the coefficients and add the exponents, because ten to the fourth times ten to the fifth is ten to the ninth.

### Worked calculation: multiplying two large numbers

And take $3.2 \times 10^4$ times $2.5 \times 10^3$. And multiply the coefficients: 3.2 times 2.5 is 8. And add the exponents: 4 plus 3 is 7. And so the answer is $8 \times 10^7$, which is 80,000,000.

$$
(3.2 \times 10^4)(2.5 \times 10^3) = (3.2 \times 2.5) \times 10^{4+3} = 8 \times 10^7
$$

And for division you do the opposite. And you divide the coefficients and subtract the exponents, and if the coefficient comes out bigger than 10 you rewrite it, moving a factor of ten into the exponent to put the coefficient back between 1 and 10.

## Order of magnitude: the rough size of a number

And sometimes you do not need the number at all, only its rough size. And the **order of magnitude** of a number is the power of ten you get when you write it in scientific notation. And the mass of the Earth has order of magnitude $10^{24}$ kilograms, and a human has order of magnitude $10^2$ kilograms, and the Earth is therefore roughly a hundred million billion times heavier than a person.

And the useful rule is that two numbers within an order of magnitude of each other have a ratio between 1 and 10, so 1 and 9 are within one order of magnitude, while 1 and 15 are not, because 15 is more than ten times 1.

## Estimation: an answer you can defend

And an **estimate** is an approximate answer, obtained quickly, that is good enough for the purpose you have in mind. And the word *approximate* is not a weakness here, it is a description of what the number is for. And a scientist who says the mass of the sample is 2 grams when it is 2.04 grams has not made a mistake, and a scientist who says the mass is 2 grams when it is 20 grams has made a serious one.

And the skill is not guessing wildly. And it is breaking the problem into pieces you can bound. And for a rough estimate you replace every quantity with a friendly number, and you keep the arithmetic simple.

### Worked calculation: estimating a walking speed

And estimate the speed of a brisk walk. And you know a comfortable stride is about 1 meter long, and you know a brisk walker covers about 2 strides a second, so the speed is roughly 2 meters per second, which is 7.2 kilometers per hour. And a normal adult walk is closer to 1.4 meters per second, so the estimate is good to within a factor of about 1.5, which is exactly the accuracy you wanted for a rough comparison.

And the discipline that makes this honest is to state the estimate as a range rather than a point. And "somewhere between 1 and 2 meters per second" is a stronger statement than "1.7 meters per second", because it is true.

## Your turn

**Write 0.000007 in scientific notation.** Move the point six places right to get 7, so it is $7 \times 10^{-6}$.

**Write $6.02 \times 10^{23}$ in ordinary decimal form.** Six hundred and two followed by twenty-one zeros, that is 602,000,000,000,000,000,000,000.

**What is the order of magnitude of 45,000?** Its scientific notation is $4.5 \times 10^4$, so the order of magnitude is $10^4$.

**Estimate how many seconds there are in a week without doing the multiplication.** Seven days times about 100,000 seconds a day is of the order $10^6$ seconds.

**Why is it better to give an estimate as a range?** Because a range states honestly how much you know, while a single number hides the uncertainty and invites false confidence.

## What to take away

Scientific notation writes any number as a coefficient between 1 and 10 times a power of ten, which makes long numbers short to write and easy to compare. Multiplication adds exponents and division subtracts them. And the order of magnitude gives you the rough size of a number without any arithmetic at all, which is what you reach for when the exact answer is not what matters.
