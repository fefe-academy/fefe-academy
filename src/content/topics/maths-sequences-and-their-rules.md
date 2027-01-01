---
title: "Sequences and Their Rules"
level: 2
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Given a few numbers in a row, find the rule, write it with an n, and jump straight to the hundredth term."
---
2, 4, 8, 16… What comes next? Thirty-two, of course. Or is it 31? Or 23? All three can be right. It depends on the rule, and nobody's told you the rule. That's the weak point of every puzzle of this kind. So in mathematics, we don't stop at guessing what comes next. We write down the rule, and then everybody can work out every number, even the millionth, without arguing.

## What is a sequence?

A **sequence** is a list of numbers in a fixed order. The numbers are its **terms**, and a small number at the bottom tells you which place they have:

$$
a_1, \; a_2, \; a_3, \; \dots, \; a_n, \; \dots
$$

You read $a_3$ as "a sub three". It's the third term. And $a_n$ is the one at place $n$, whichever that may be.

Don't confuse the **place** with the **value**. In 5, 8, 11, 14, the third term is 11: $a_3 = 11$.

## The general term

The best kind of rule is a formula for $a_n$. Put in the place, and out comes the value.

**Example 1.** $a_n = 3n + 2$. Then $a_1 = 5$, $a_2 = 8$, $a_3 = 11$, and $a_{100} = 302$. You didn't have to walk past the 97 in between.

**Example 2.** $b_n = n^2 - n$: 0, 2, 6, 12, 20… And $c_n = \frac{n}{n+1}$: $\frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \frac{4}{5}, \dots$

**Example 3.** $d_n = (-1)^n \cdot n$: $-1, 2, -3, 4, \dots$ The factor $(-1)^n$ works like a switch that turns the sign on and off.

## From the numbers to the formula

Now backward, and that takes a detective. Here are the questions to ask, one after the other.

**1. What's the difference between neighbors?** If it's always the same number $d$, the rule has $d \cdot n$ in it.

**Example 4.** 7, 11, 15, 19… The difference is always 4, so try $4n$: 4, 8, 12, 16. That's always 3 too little. So $a_n = 4n + 3$.

**2. What's the quotient of neighbors?** If it's always the same number, there's a power in it.

**Example 5.** 3, 6, 12, 24… Always times 2. So $a_n = 3 \cdot 2^{n-1}$. For $n = 1$ you get $3 \cdot 2^0 = 3$.

**3. Is it close to the squares or the cubes?** Learn those by heart: 1, 4, 9, 16, 25, 36… and 1, 8, 27, 64, 125…

**Example 6.** 2, 5, 10, 17, 26… Those are the squares plus 1: $a_n = n^2 + 1$.

**4. Is it a fraction?** Then look at the tops and the bottoms separately.

**Example 7.** $\frac{1}{4}, \frac{3}{7}, \frac{5}{10}, \frac{7}{13}, \dots$ On top are the odd numbers, $2n - 1$. Below it goes up in threes, $3n + 1$. So $a_n = \frac{2n - 1}{3n + 1}$. If that $\frac{5}{10}$ had been simplified to $\frac{1}{2}$, you'd have had a much harder time. Sequences like to hide that way.

![Rows of squares made of matches. One square takes 4 matches, two squares in a row take 7, three squares take 10. The 3 new matches of each new square are drawn in another color.](/figures/matchsquares.svg)

## From a picture to the formula

**Example 8.** One square of matches takes 4. Each new one in the row only takes 3 more, because one side's already there. So 4, 7, 10, 13… and $a_n = 3n + 1$. How many squares can you lay with 100 matches? $3n + 1 = 100$, so $n = 33$.

Nobody had to guess there. The picture **explains** the 3 and the 1: one match to begin with, and then three for each square. If you can, always look for that kind of reason, because then you know that the pattern won't suddenly stop.

## Is this number in it?

**Example 9.** Is 150 a term of $a_n = 4n + 3$? Solve $4n + 3 = 150$. That gives $n = 36.75$. There's no place number 36.75, so 150 isn't in the sequence. But 151 is, at place 37.

And what about 2, 4, 8, 16, **31**? That one really exists. Put points on a circle, connect all of them, and count the pieces: with six points there are 31. So a few numbers never prove a rule. They only suggest one.

## Going up or going down?

A sequence is **increasing** if every term is greater than the one before, and **decreasing** if every term is smaller. To find out, look at the difference $a_{n+1} - a_n$. If it's always positive, the sequence goes up.

**Example 10.** $a_n = 20 - 4n$: $a_{n+1} - a_n = 20 - 4(n+1) - (20 - 4n) = -4$. That's negative, so it's decreasing: 16, 12, 8, 4, 0, $-4$…

Some do neither. The sequence $d_n = (-1)^n \cdot n$ jumps up and down forever. And some increase without ever passing a certain height, like $\frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \dots$, which always stays below 1. You'll meet more of those.

## Your turn

**What does a₇ mean?** The seventh term of the sequence, so the number at the seventh place.

**A sequence has a_n = 5n − 2. What's a₁₀?** 48. Put in 10 for n: 50 − 2.

**Find the rule: 9, 14, 19, 24…** a_n = 5n + 4. The difference is 5, and 5n is always 4 too small.

**Is 60 a term of a_n = n² − 4?** Yes, the eighth: 64 − 4 = 60.

**What does (−1)ⁿ do in a formula?** It changes the sign from each term to the next: minus for odd places, plus for even ones.

## What to take away

A sequence is an ordered list, and a_n is the term at place n. To find the rule, look at the differences, then the quotients, then compare with squares and cubes. Test your formula on every term you've got.
