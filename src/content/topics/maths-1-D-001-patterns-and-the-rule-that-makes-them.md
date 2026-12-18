---
title: "Patterns and the Rule That Makes Them"
level: 1
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every pattern you have ever noticed in numbers was made by a rule. This lesson is about finding that rule, and about the ones that never stop."
---

What is a pattern, and what does finding its rule let you do? Look at a row of dots, and then a row of dots with one more, and then a row with one more again. You can see the rule without being told it, and that is what this lesson is about. A pattern is not decoration. In mathematics a pattern is the visible surface of a rule, and if you find the rule you can predict what comes next, and if you can predict what comes next you can use the pattern to work backwards too.

This lesson also looks at two patterns that run forever, because they are the ones that turn up in nature and in technology.

## How do you find the rule behind a sequence?

A **sequence** is a list of numbers in a definite order, and the rule that produces it is called its pattern. To find the rule you look at what changes from one term to the next.

The commonest case is an **arithmetic sequence**, where the same amount is added every time, and the amount added is called the **common difference**. A sequence of 3, 7, 11, 15 has a common difference of 4, and the rule is "start at 3 and add 4 each time".

The second common kind is a **geometric sequence**, where each term is multiplied by the same number each time, and that number is the **common ratio**. 2, 6, 18, 54 has a common ratio of 3.

### How do you calculate the nth term?

You want a formula that gives the $n$th term directly, without listing all the terms before it. A trick for arithmetic sequences is to work with the position number and subtract one. For the sequence above, the first term is at position 1, the second at position 2, and the term at position $n$ is 4 times $n$ minus 1.

$$
a_n = 4n - 1
$$

Check it: for $n = 1$ this gives 3, for $n = 2$ it gives 7, and for $n = 4$ it gives 15. Every one matches.

For the geometric sequence, the rule for the $n$th term is 2 times 3 to the power of $n$ minus 1.

$$
a_n = 2 \times 3^{n-1}
$$

## What sequences never stop and are everywhere?

Two sequences deserve special mention because they are everywhere.

The **Fibonacci sequence** is the one in which each term is the sum of the two before it, starting 0, 1. It runs 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, and on. It turns up in the number of spirals on a sunflower head, in the branching of trees, and in the growth of a nautilus shell. The reason is not that the plants are doing arithmetic but that branching and spiraling naturally produce the same recurrence.

$$
a_n = a_{n-1} + a_{n-2}
$$

The other is the **counting numbers** themselves, 1, 2, 3, 4, and on, whose rule is simply "add 1". It is worth noticing how much of mathematics rests on this one sequence.

### How does the Fibonacci rule work?

How many petals does a daisy with 34 spirals have? The 34 is in the Fibonacci sequence, and the two numbers before it are 21 and 13, and 21 plus 13 is 34. A daisy with 34 spirals has 34 petals. The rule lets you get from the count to the answer without drawing a single petal.

## Where do patterns come from?

It helps to know why patterns are so common. The deepest reason is that the world is built out of a small number of repeating processes. A spiral shell grows by adding a new chamber at the same rate each time, and a tree branches by splitting at a similar angle each time, and both of those produce sequences. When a process repeats, the pattern falls out of it automatically, and that is why mathematics can be found in places that have no interest in mathematics at all.

There is a second reason, which is more human. Patterns let people remember, predict and communicate. A weaver who can say "six rows of twenty" has compressed a great deal into a short phrase, and a person who spots that a sequence is arithmetic has already done most of the work of solving it.

## Why can rules be used backwards?

The most valuable thing about a rule is that it works in both directions. A pattern that tells you what comes next also tells you what came before, and that is often the more useful direction.

### How do you work backwards from a sequence?

A sequence runs 5, 9, 13, 17, and you need to know what came before the 5. The common difference is 4, so the term before 5 is 5 minus 4, which is 1. The one before that is 1 minus 4, which is minus 3. The sequence runs, backwards, minus 3, 1, 5, 9, 13, 17.

This is exactly how a machine that predicts the next frame of a video works, and how a doctor reads an ECG, and how a physicist knows what the temperature was a moment ago from what it is now.

## Why does the rule matter more than the list?

A final idea, and it is the deepest one in this lesson. A finite list of numbers has infinitely many rules that fit it, and so a list alone does not determine a rule. 2, 4, 6 could be "add 2" or "add 2 then subtract 3 every fourth term" or a dozen other things. This is why mathematicians insist on the rule rather than the list, and why the rule is what you check.

When two different rules fit the same short list, they will eventually disagree, and the place where they disagree is where you get information. That is the real reason for finding rules: not the prediction but the test.

A third mistake is to stop one term too early. The difference between 2, 4, 8, 16 and 2, 4, 8, 16 is not obvious from four terms, and a sequence can look arithmetic for a while and then turn out to be geometric. That is another argument for finding the rule rather than trusting the list.

## Your turn

**What is the common difference of the sequence 12, 19, 26, 33?** Seven, because each term is seven more than the one before.

**A sequence starts at 3 and each term is 4 times the one before. What is the fifth term?** The terms are 3, 12, 48, 192, 768, so the fifth term is 768.

**Why is the Fibonacci sequence common in nature?** Because branching and spiraling patterns naturally obey the rule that each new element is the sum of the two before it.

**What comes before 100 in the sequence of squares, 1, 4, 9, 16, ...?** Eighty-one, since 81 is the square of 9.

**Why is a short list of numbers not enough to pin down its rule?** Because many different rules can be made to fit the same few terms, and they only reveal their differences further along.

## What to take away

A pattern is the visible part of a rule, and arithmetic sequences add a constant while geometric sequences multiply by a constant. Some rules, like the Fibonacci recurrence, generate numbers that show up in flowers and shells. The rule works backwards as well as forwards, which is how machines and doctors both read a sequence. When two rules fit the same short list, the place where they part company is where the information is.
