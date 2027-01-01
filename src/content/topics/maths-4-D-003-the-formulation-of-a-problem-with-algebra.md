---
title: "Formulating a Problem with Algebra"
level: 4
subject: maths
unit: "B"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Most of the hard work in a word problem happens before any algebra starts. It happens in deciding what the letters mean."
---
How do you set up a word problem in algebra? You treat it as a
translation job. You decide what the unknowns are, you give each of them
a letter, and you turn the sentences into equations. Once you have done
that carefully, the algebra that follows is usually the easy part.

The same procedure works for almost every problem, and it gives you
something to do when you feel stuck.

## What are the five steps?

The first step is to **read the whole thing twice** before you write
anything. The second step is to **name the unknowns** with letters that
mean something, such as $t$ for a time, $m$ for a mass and $v$ for a
speed. A letter that reminds you of what it stands for saves you from
going back to the text again and again.

The third step is to **translate each sentence into an equation**. The
fourth is to **solve** the equations. The fifth is to **check the answer
against the original words**.

Many people skip that last step, and it is the one that catches most of
the mistakes, because the algebra can be perfect while the setup is
wrong.

## What four jobs can a sentence do?

Almost every sentence in a word problem does one of four jobs, and once
you recognize them the translation becomes much easier.

A sentence can define a **quantity**, state a **relationship**, state a
**constraint**, or ask a **question**. The question tells you which of
your unknowns is the answer, and the relationships give you the
equations.

### How do you solve a mixture problem?

A chemist has a 5% salt solution and a 20% salt solution, and wants to
make 30 kilograms of a 10% solution. Let $w$ be the number of kilograms
of the weak solution and $s$ the number of kilograms of the strong one.

The first relationship is the total mass. The two amounts add up to 30
kilograms:

$$
w + s = 30
$$

The second relationship is the salt. The mixture has to contain 10% of
30 kilograms, which is 3 kilograms of salt. Each kilogram of the weak
solution brings 0.05 kilograms of it, and each kilogram of the strong
one brings 0.2:

$$
0.05w + 0.2s = 3
$$

Multiplying the first equation by 0.05 gives $0.05w + 0.05s = 1.5$.
Subtracting that from the second gives $0.15s = 1.5$, so $s = 10$, and
then $w = 20$.

Now check it against the story. 20 kilograms of the weak solution
contain 1 kilogram of salt and 10 kilograms of the strong one contain 2,
which makes 3 kilograms of salt in 30 kilograms of solution, or 10%.
Both answers are positive and less than 30, as they have to be.

## How do you choose what to call the unknown?

A good choice of unknown can save you half of the work.

### How do you choose the unknown when two people work together?

Two workers together dig a ditch in 4 hours, and the faster one alone
would need 6 hours. How long would the slower one need alone? You could
name the length of the ditch and the speed of each worker, but nobody
told you any of those. It is simpler to let $t$ be the number of hours
the slower worker would need alone, because then that worker digs
$\frac{1}{t}$ of the ditch every hour.

The faster worker digs $\frac{1}{6}$ of it every hour, and together they
dig $\frac{1}{4}$, so the whole problem fits in one equation:

$$
\frac{1}{6} + \frac{1}{t} = \frac{1}{4}
$$

Solving it gives
$\frac{1}{t} = \frac{1}{4} - \frac{1}{6} = \frac{3}{12} - \frac{2}{12} = \frac{1}{12}$,
so $t = 12$ hours.

Check it against the story again. Working together has to be quicker
than the faster worker alone, and 4 hours is less than 6. The numbers
agree as well, because $\frac{1}{6} + \frac{1}{12} = \frac{1}{4}$.

## Why must every quantity carry its unit?

Write the unit next to every number that you put into an equation. The
units on the two sides have to match, and if they do not, you have found
a mistake before you calculate anything.

Suppose the equation is $v = \frac{d}{t}$. If $v$ is supposed to be in
meters per second and you divide a distance in kilometers by a time in
hours, the two sides carry different units, and you know that a
conversion is missing.

### How does checking catch a unit error?

A car travels 120 km in 2 hours, so its speed is $\frac{120}{2} = 60$
km/h. In meters per second that is
$60 \times \frac{1{,}000}{3{,}600} = 16.7$ m/s. If you were expecting
meters per second and your equation gave you 60, the unit would tell you
that the conversion had been left out.

## What habits make this method work?

Four habits make the method reliable.

**Draw a picture**, even a rough one, because it catches a surprising
number of misunderstandings. **Label every quantity with its unit**.
**Check the answer against the story** as well as against the algebra.
**Ask whether the answer makes sense**, because a negative length or a
walk to the corner that takes 200 hours is a sign that something went
wrong in the setup.

If you have time, there is one more. **Solve the problem in a second
way**, and if the two answers agree you have a good reason to trust them
both.

## Where is this method used?

People in the sciences do this every day. A projectile, a circuit, a
titration, a radioactive sample and a collision all start as a
description in words, and someone has to turn that description into
algebra before anything can be calculated.

Engineers follow the same procedure with more constraints, such as a
maximum weight or a budget. The constraints decide whether there is one
answer or a whole range of them.

In biology, "the population doubles every 3 hours" becomes an
exponential equation, and "the enzyme stays active only below 40
degrees" becomes the inequality $T < 40$.

## Your turn

**A rectangle has a perimeter of 36 cm, and its length is 4 cm more than
its width. What is its area?** With a width of $w$, the perimeter gives
$2w + 2(w+4) = 36$, so $w = 7$. The length is 11 cm, and the area is 77
square centimeters.

**Why is checking the answer against the story as important as checking the algebra?** Because the setup can be wrong while the algebra is perfectly correct, and only the story knows the difference.

**What does it mean when the answer to a problem comes out negative?**
It depends on the quantity. A temperature or a position can be negative,
but a length cannot. If the equation has a positive solution as well,
you keep that one, and if it does not, you check the setup.

**A store sells pens at 3 dollars each and notebooks at 5 dollars each,
and 20 items cost 76 dollars. How many of each are there?** The
equations are $p + n = 20$ and $3p + 5n = 76$. Subtracting three times
the first from the second gives $2n = 16$, so $n = 8$ and $p = 12$.

**What should you do first when a word problem seems impossible?** Read
it again and draw a picture, because the difficulty is often in the
wording and not in the mathematics.

## What to take away

A word problem is a translation job. You read it twice, name the
unknowns with letters that mean something, turn each relationship into
an equation, solve the equations, and check the answer against the
original words. That last check catches the errors that the algebra
cannot. Units, pictures and a second method make the procedure even more
reliable.
