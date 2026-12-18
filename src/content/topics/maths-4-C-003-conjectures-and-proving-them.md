---
title: "Conjectures, and Proving Them"
level: 4
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "You see a pattern, you guess it holds, and then you have to prove it. And the difference between guessing and proving is where mathematics actually lives."
---
And mathematics runs on a simple cycle. And you notice something, and you write down what you think is going on, and you call it a **conjecture**, and then you try to prove it, and either you succeed or you find the case where it fails.

And a conjecture is a statement put forward on a tentative basis, without proof. And some of them stayed conjectures for centuries, and the most famous was Fermat's last theorem, which Fermat wrote down in 1637 and which Andrew Wiles proved in 1995.

And the cycle is worth understanding, because the step from "it seems to be true" to "it is true" is the whole subject.

## From pattern to conjecture

And you form a conjecture by looking at cases and spotting the pattern, and the discipline is to state it in words precisely enough that it could be wrong.

### Worked calculation: from a pattern to a statement

And you add up the first few positive odd numbers and you get 1, 4, 9, 16, and the pattern is that the sum of the first $n$ odd numbers is $n^2$. And the conjecture is: "the sum of the first $n$ odd numbers is $n^2$ for every positive integer $n$".

And you check it for $n = 1, 2, 3, 4, 5$ and it holds every time. And that is evidence, and it is not proof, because there might be a case further along where it breaks.

## Counterexamples

And the fastest way to kill a conjecture is to find one case where it fails. And a single **counterexample** is enough to disprove a universal statement, because one false case destroys the "for all" claim.

### Worked calculation: finding a counterexample

And the conjecture is "every prime number is odd". And the counterexample is 2, which is prime and even. And that is a complete refutation, and no further argument is needed.

And a subtler example is the assertion that the polynomial $n^2 + n + 41$ is prime for every integer $n$. And it works for $n = 0$ through $39$, and at $n = 40$ it gives $1600 + 40 + 41 = 1681 = 41^2$, which is not prime.

And the number of cases you can check is never enough on its own. And the Collatz conjecture has been verified for every integer up to $1.2 \times 10^{12}$ and still is not proved, because the counterexample, if there is one, could be far beyond anything checked.

## The methods of proof

And there are a few standard shapes that a proof takes.

And a **direct proof** starts from what you know and works forward to what you want to show. And a proof **by contradiction** assumes the opposite of what you want and shows that it leads to something impossible. And a proof by **induction** handles statements about all positive integers by proving the first case and then showing that if it holds for $n$ then it holds for $n+1$.

### Worked calculation: a proof by induction

And you want to prove that $1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}$ for every positive integer $n$.

And the **base case** is $n = 1$: the left side is 1 and the right side is $\frac{1 \times 2}{2} = 1$, so it holds.

And the **inductive step** assumes it holds for $n$, so $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$, and then you add $n+1$ to both sides:

$$
1 + 2 + \cdots + n + (n+1) = \frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n + 2)}{2}
$$

And that is exactly the formula with $n$ replaced by $n+1$. And so the statement holds for every positive integer, by induction.

And the pattern of the argument is general. And you prove the first case, and you prove that the truth of the $n$th case forces the truth of the $(n+1)$th, and the whole thing follows.

### Worked calculation: a proof by contradiction

And you want to prove that $\sqrt{2}$ is irrational. And you suppose it is rational, so $\sqrt{2} = \frac{p}{q}$ in lowest terms, and squaring gives $2q^2 = p^2$, so $p$ is even, say $p = 2k$, and then $2q^2 = 4k^2$ gives $q^2 = 2k^2$, so $q$ is also even. And that contradicts the fraction being in lowest terms, and so $\sqrt{2}$ is irrational.

## What makes a proof a proof

And a proof is not just a convincing argument. And every step must follow from the previous steps or from something already established, and no step may depend on the thing being proved.

And this is where the difference between mathematics and argument shows. And in physics you can have overwhelming evidence without a proof, and that is fine, because physics is about the world. And in mathematics the proof is the whole thing, because a statement that has not been proved is a conjecture and nothing more.

## The cycle in practice

And the cycle is not decorative, it is how the subject grows. And the four color theorem was proved in 1976 by checking every case with a computer, and the proof of the four color theorem was published with the checking program, and that was the first time a major theorem was settled that way.

And the most famous example is Fermat's last theorem. And Fermat claimed in 1637 that no three positive integers satisfy $x^n + y^n = z^n$ for $n > 2$, and he left no proof, and for 358 years mathematicians failed to find one, and Andrew Wiles eventually proved it in 1995 using elliptic curves and modular forms, machinery that did not exist when Fermat wrote his note.

And the cycle continues today. And the Riemann hypothesis, which concerns the zeros of a function built from the sequence of prime numbers, has been checked to enormous heights and no counterexample has been found, and a million dollars is offered for a proof, and nobody has it.

## Your turn

**The conjecture is that every positive integer greater than 1 is the sum of two primes. What is a counterexample?** The number 27, because 27 = 4 + 23 is not the only split, but 27 = 2 + 25 and 25 is not prime, and no other split works, so 27 is a counterexample.

**Why is a single counterexample enough to disprove a conjecture?** Because a conjecture claims something holds for every case, and one case where it fails makes the universal claim false.

**What are the two things an induction proof needs?** A base case showing the statement is true for the first value, and an inductive step showing that if it is true for $n$ then it is true for $n+1$.

**A program checks the conjecture for every integer up to $10^9$ and finds no counterexample. Is the conjecture proved?** No, because there might be a counterexample beyond $10^9$, and the Collatz conjecture was checked to $1.2 \times 10^{12}$ without being proved.

**What does the proof that $\sqrt{2}$ is irrational use?** A contradiction, because assuming $\sqrt{2}$ is rational leads to a fraction in lowest terms with both parts even, which is impossible.

## What to take away

A conjecture is a statement you believe and have not proved, and it is supported by evidence and destroyed by a single counterexample. And the three proof methods, direct, by contradiction and by induction, cover most of what gets proved. And the difference between evidence and proof is the whole difference between a guess and a theorem.
