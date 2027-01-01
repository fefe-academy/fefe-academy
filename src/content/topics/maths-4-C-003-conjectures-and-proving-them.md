---
title: "Conjectures, and Proving Them"
level: 4
subject: maths
unit: "E"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "You see a pattern, you guess that it holds, and then you have to prove it. The step from a good guess to a proof is where mathematics really happens."
---
What is a conjecture, and how does it become a theorem? A **conjecture**
is a statement that seems to be true and has not been proved. You notice
a pattern, you write down what you think is going on, and then you try
to prove it. If you find a proof, the conjecture becomes a **theorem**.
If you find a case where it fails, the conjecture is finished.

Some conjectures stay open for centuries. Pierre de Fermat wrote his
most famous one in the margin of a book in about 1637, and it was not
proved until 1995.

This lesson is about that step from "it seems to be true" to "it is
true".

## How do you go from pattern to conjecture?

You look at some cases, you spot a pattern, and you state it in words.
The statement has to be precise enough that it could turn out to be
wrong.

### How do you turn a pattern into a statement?

You add up the first few odd numbers and you get $1$, $1 + 3 = 4$,
$1 + 3 + 5 = 9$ and $1 + 3 + 5 + 7 = 16$. These are all square numbers.
The conjecture is "the sum of the first $n$ odd numbers is $n^2$ for
every positive whole number $n$".

You check it for $n = 1, 2, 3, 4, 5$, and it holds every time. That is
evidence. It is not a proof, because there might be a case further along
where it breaks.

## What is a counterexample?

The fastest way to disprove a conjecture is to find one case where it
fails. A single **counterexample** is enough, because the statement
claimed to hold for every case.

### How do you find a counterexample?

The conjecture is "every prime number is odd". The counterexample is 2,
which is prime and even. That settles the matter, and no further
argument is needed.

A subtler conjecture says that $n^2 + n + 41$ is prime for every whole
number $n$ from 0 up. It works for $n = 0$ through $39$. At $n = 40$ it
gives $1600 + 40 + 41 = 1681 = 41^2$, which is not prime.

Checking cases can never prove a statement about infinitely many
numbers. The **Collatz conjecture** shows how far that can go. Take any
positive whole number. If it is even, halve it, and if it is odd, triple
it and add 1. The conjecture says that if you keep going you always
reach 1. Computers have checked every starting number up to about
$2.4 \times 10^{21}$, and it is still not proved, because a
counterexample could be larger than anything checked so far.

## What are the methods of proof?

Most proofs take one of a few standard shapes.

A **direct proof** starts from what you know and works forward to what
you want to show. A proof **by contradiction** assumes the opposite of
what you want and shows that this leads to something impossible. A proof
**by induction** handles statements about all positive whole numbers. It
proves the first case, and then it shows that whenever the statement
holds for $n$, it also holds for $n+1$.

### How do you prove something by induction?

You want to prove that $1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}$ for
every positive whole number $n$.

The **base case** is $n = 1$: the left side is 1 and the right side is $\frac{1 \times 2}{2} = 1$, so it holds.

The **inductive step** assumes that it holds for some $n$, so that
$1 + 2 + \cdots + n = \frac{n(n+1)}{2}$. Then you add $n+1$ to both
sides:

$$
1 + 2 + \cdots + n + (n+1) = \frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n + 2)}{2}
$$

That is the same formula with $n+1$ in place of $n$, so the statement
holds for every positive whole number.

Induction works like a row of dominoes. The base case tips over the
first one, and the inductive step makes sure that each one knocks over
the next.

### How do you prove something by contradiction?

You want to prove that $\sqrt{2}$ is irrational. Suppose that it is
rational, so $\sqrt{2} = \frac{p}{q}$ in lowest terms. Squaring gives
$p^2 = 2q^2$, so $p^2$ is even, and therefore $p$ is even too, say
$p = 2k$. Then $4k^2 = 2q^2$ gives $q^2 = 2k^2$, so $q$ is also even. A
fraction in lowest terms cannot have both parts even, so the assumption
was wrong and $\sqrt{2}$ is irrational.

## What makes a proof a proof?

Every step of a proof has to follow from the steps before it or from
something already established, and no step may depend on the statement
you are trying to prove.

This is where mathematics differs from the other sciences. In physics,
strong evidence is the best you can have, because physics describes the
world, and a new measurement can always surprise you. In mathematics, a
statement without a proof stays a conjecture, however much evidence
there is for it.

## How do famous conjectures get settled?

The **four color theorem** says that four colors are enough to color any
map so that no two neighboring regions share a color. Kenneth Appel and
Wolfgang Haken proved it in 1976. They showed that it was enough to deal
with a list of fewer than 2,000 arrangements of regions, and a computer
spent more than a thousand hours checking them one by one. It was the
first major theorem to be proved with a computer.

**Fermat's last theorem** says that no three positive whole numbers
satisfy $x^n + y^n = z^n$ when $n$ is greater than 2. Fermat claimed to
have a proof but never wrote it down, and mathematicians looked for one
for more than 350 years. Andrew Wiles finally published a proof in 1995,
using elliptic curves and modular forms, which did not exist in Fermat's
day.

Settling a conjecture can take time even after a proof is announced. The
**Riemann hypothesis**, which dates from 1859, says where a certain
function, closely tied to the prime numbers, is equal to zero. Computers
have checked more than ten trillion of these zeros, and all of them are
where the hypothesis says they should be.

In November 2026 the mathematician Levent Alpöge announced a proof of
the hypothesis, found with the help of an AI model and written so that a
computer could check it line by line. It passed that check, and at the
end of the year mathematicians were still working to understand why the
argument holds. The Clay Mathematics Institute, which offers a million
dollars for a proof, had not accepted it yet.

## Your turn

**Someone conjectures that every whole number greater than 3 is the sum
of two primes. What is a counterexample?** The number 11. An odd number
can only be the sum of two primes if one of them is 2, and $11 - 2 = 9$
is not prime.

**Why is a single counterexample enough to disprove a conjecture?**
Because the conjecture claims that something holds for every case, and
one case where it fails makes that claim false.

**What are the two things an induction proof needs?** It needs a base
case, which shows that the statement holds for the first value, and an
inductive step, which shows that if it holds for $n$ it also holds for
$n+1$.

**A program checks a conjecture for every whole number up to $10^9$ and
finds no counterexample. Is the conjecture proved?** The check is only
evidence, because a counterexample could be larger than $10^9$. The
Collatz conjecture has been checked to about $2.4 \times 10^{21}$ and is
still unproved.

**What kind of proof shows that $\sqrt{2}$ is irrational?** A proof by
contradiction. If $\sqrt{2}$ were rational, it would equal a fraction in
lowest terms with both parts even, which is impossible.

## What to take away

A conjecture is a statement that seems to be true and has not been
proved. Evidence supports it, and a single counterexample destroys it. A
proof settles it for every case at once, and most proofs are direct, by
contradiction or by induction.
