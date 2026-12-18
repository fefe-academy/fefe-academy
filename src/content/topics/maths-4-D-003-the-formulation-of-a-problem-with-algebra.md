---
title: "The Formulation of a Problem with Algebra"
level: 4
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Most of the hard work in a word problem happens before any algebra starts. And it happens in deciding what the letters mean."
---
And a word problem looks like a puzzle and it is really a translation job. And the hard part is not the algebra, the algebra is the easy part. And the hard part is deciding what the unknowns are, what they mean, and what the sentence is actually telling you.

And the good news is that there is a repeatable procedure, and if you follow it you will not get stuck.

## The five steps

And the first step is to **read the whole thing twice** before writing anything, and the second is to **name the unknowns**, and to do it with letters that mean something. And not $x$ and $y$, but $t$ for the time and $m$ for the mass and $v$ for the speed, because a letter that reminds you of what it stands for saves you from reading the equation back four times.

And the third step is to **translate each sentence into an equation**, and the fourth is to **solve**, and the fifth is to **check the answer against the original words**.

And the check in step five is the step everybody skips and it is the step that catches most of the mistakes, because the algebra can be perfect and the setup can still be wrong.

## The four jobs a sentence can do

And almost every sentence in a word problem does one of four jobs, and once you recognize them the translation becomes mechanical.

And a sentence can define a **quantity**, and it can state a **relationship**, and it can state a **constraint**, and it can ask a **question**. And the question sentence tells you which of your unknowns is the answer, and the relationship sentences give you the equations.

### Worked calculation: a mixture problem

And a chemist has a 20% salt solution and a 50% salt solution, and wants to make 30 liters of a 35% solution. And let $x$ be the liters of the weak solution and $y$ the liters of the strong one.

And the first relationship is the volume, and it says the two amounts add to 30:

$$
x + y = 30
$$

And the second relationship is the salt, and it says the salt in the mixture is 35% of 30 liters, which is 10.5 liters, and the salt coming in is 0.2 liters per liter of weak solution and 0.5 liters per liter of strong:

$$
0.2x + 0.5y = 10.5
$$

And multiplying the first equation by 0.2 gives $0.2x + 0.2y = 6$, and subtracting that from the second gives $0.3y = 4.5$, so $y = 15$, and then $x = 15$.

And the check is the important part. And 15 liters of weak solution has 3 liters of salt, and 15 of strong has 7.5, and the total is 10.5 liters of salt in 30 liters, which is 35%. And both answers are positive and both are less than 30, which is what the story requires.

## Choosing what to call the unknown

And a good choice of unknown saves work, and sometimes it halves it.

### Worked calculation: choosing the unknown

And two workers together dig a ditch in 4 hours, and the faster one alone would do it in 6 hours. And the rates add, so the rate of the slower one is $\frac{1}{4} - \frac{1}{6}$ ditch per hour, and $\frac{1}{4} - \frac{1}{6} = \frac{3}{12} - \frac{2}{12} = \frac{1}{12}$, so the slower one alone would take 12 hours.

And the better choice of unknown was the one that made the equation a single line. And by letting $t$ be the time the slower worker would take alone, the equation is:

$$
\frac{1}{6} + \frac{1}{t} = \frac{1}{4}
$$

And solving it gives $\frac{1}{t} = \frac{1}{4} - \frac{1}{6} = \frac{1}{12}$, so $t = 12$ hours.

And the check is the story again. And two workers who would take 6 hours and 12 hours alone should together take less than 6 hours, and 4 hours is less than 6, and the arithmetic $\frac{1}{6} + \frac{1}{12} = \frac{1}{4}$ confirms it.

## The units

And every quantity in the equation must carry its unit, and that is how dimensional analysis catches an error before you have computed anything.

And if the equation is $\frac{d}{t} = v$ and $d$ is in kilometers while $v$ comes out in meters per second, the units will not cancel and you know something is wrong.

### Worked calculation: a unit error caught by checking

And a car travels 120 km in 2 hours, and the speed is $\frac{120}{2} = 60$ km/h, and converting to meters per second gives $60 \times \frac{1000}{3600} = 16.7$ m/s. And if your equation had produced 60 and you were expecting meters per second, the number 60 with the wrong units tells you the conversion was missed.

## The habits that make it work

And there are four habits that separate the people who are good at this from the people who are not.

And you **draw a picture**, even a rough one, and it catches a surprising number of misunderstandings. And you **label every quantity with its unit**. And you **check the answer against the story**, not just against the algebra. And you **ask whether the answer makes sense**, and a negative length or a time of 200 hours is a signal that the setup was wrong even if the algebra was right.

And there is one more, and it is the most valuable. And you **solve the problem twice, in two different ways**, if you can, and if the two answers agree you have good reason to trust both.

## Where this is used

And this is the daily work of the physical sciences. And the projectile problem, the circuit problem, the titration problem, the radioactive decay problem and the collision problem are all translations of English into algebra followed by a calculation.

And in engineering it is the same procedure with constraints added, and the constraints are what make the difference between a unique answer and a range of possible answers.

And in biology the same translation turns "the population doubles every 3 hours" into an exponential equation, and "the enzyme works best below 40 degrees" into an inequality.

## Your turn

**A rectangle has a perimeter of 36 cm and its length is 4 cm more than its width. Find its area.** Let the width be $w$, so the length is $w + 4$, and the perimeter gives $2w + 2(w+4) = 36$, so $4w = 28$ and $w = 7$, and the length is 11, and the area is 77 square centimeters.

**Why is checking the answer against the story as important as checking the algebra?** Because the setup can be wrong while the algebra is perfectly correct, and only the story knows the difference.

**What does it mean when the answer to a problem comes out negative?** That the setup is wrong, because a negative length or a negative time has no physical meaning, so you should go back to the translation.

**A shop sells pens at 3 dollars each and notebooks at 5 dollars each, and 20 items cost 76 dollars. How many of each?** Let $p$ and $n$ be the numbers, and $p + n = 20$ and $3p + 5n = 76$, and subtracting three times the first from the second gives $2n = 16$, so $n = 8$ and $p = 12.

**What should you do first when a word problem seems impossible?** Read it twice and draw a picture, because the difficulty is almost always in the reading rather than in the mathematics.

## What to take away

A word problem is a translation job, and the procedure is to read twice, name the unknowns with meaningful letters, turn each relationship into an equation, solve, and then check against the original words. And the check is the step that catches the errors the algebra cannot. And units, pictures and a second method are the habits that make the procedure reliable.
