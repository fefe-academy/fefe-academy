---
title: "Word Problems That Lead to a System"
level: 2
subject: maths
unit: "G"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two unknowns need two sentences. Tickets, legs, ages, speeds and wind: find the two facts, write two equations, and solve."
---
"At the farm, there are 50 animals, chickens and pigs. They've got 140 legs altogether." You could solve that with one unknown, if you're clever. But why be clever, when you can be comfortable? There are two things that you don't know. So give each of them its own letter, translate each sentence into its own equation, and let the algebra do the sweating.

## Two unknowns, two facts

**Example 1.** The farm. Let $c$ be the number of chickens and $p$ the number of pigs.

- *Heads:* $c + p = 50$
- *Legs:* $2c + 4p = 140$

Double the first, $2c + 2p = 100$, and subtract it from the second: $2p = 40$, so $p = 20$ and $c = 30$. Check: $60 + 80 = 140$ legs.

There's a lovely way to see it without algebra. Ask all the animals to stand on two legs. Then there are 100 legs on the ground. The other 40 are in the air, and they all belong to pigs, two each. So there are 20 pigs. That's **exactly** what the elimination did.

![Chickens and pigs standing in a row. The pigs have lifted their front legs. Labels: 100 legs on the ground, 40 legs in the air, two for each pig.](/figures/legsup.svg)

Each equation has to measure only **one kind of thing**. The first one counts heads and the second one counts legs. If you ever add heads to legs, something's wrong.

## How much, and how many

**Example 2.** At a concert, 320 tickets were sold, for \$12 and \$18, and \$4,560 came in. How many of each? One equation for the tickets, one for the money:

$$
\begin{cases} x + y = 320 \\ 12x + 18y = 4560 \end{cases}
$$

$12x + 12y = 3840$, so $6y = 720$: $y = 120$ and $x = 200$.

**Example 3.** Two receipts: 3 coffees and 2 cakes cost \$18.50, and 2 coffees and 5 cakes cost \$27. What does each of them cost?

$$
\begin{cases} 3c + 2k = 18.50 \\ 2c + 5k = 27 \end{cases}
$$

Times 2 and times 3: $6c + 4k = 37$ and $6c + 15k = 81$. Subtract: $11k = 44$, so a cake's \$4 and a coffee's \$3.50.

## With and against the wind

**Example 4.** A boat goes 48 km downstream in 2 hours, and it needs 3 hours to come back. How fast is the boat, and how fast is the river? Downstream, the river helps: $b + r$. Upstream, it works against you: $b - r$.

$$
\begin{cases} b + r = 24 \\ b - r = 16 \end{cases}
$$

Add: $2b = 40$. So the boat does 20 km/h, and the river 4 km/h.

A plane with a tailwind, a person on a moving walkway, a swimmer in a current: they're all the same problem.

## Now and later

**Example 5.** Two years ago, a mother was 7 times as old as her daughter. In 8 years, she'll be 3 times as old. How old are they? A table helps, as always with ages.

| | Today | 2 years ago | In 8 years |
| --- | --- | --- | --- |
| Mother | $m$ | $m - 2$ | $m + 8$ |
| Daughter | $d$ | $d - 2$ | $d + 8$ |

$$
\begin{cases} m - 2 = 7(d - 2) \\ m + 8 = 3(d + 8) \end{cases} \quad\Rightarrow\quad \begin{cases} m = 7d - 12 \\ m = 3d + 16 \end{cases}
$$

Set equal: $4d = 28$, so $d = 7$ and $m = 37$. Check: 35 and 5, then 45 and 15.

## Geometry

**Example 6.** The perimeter of a rectangle is 46 cm. If you make the length 3 cm shorter and the width 2 cm longer, the area stays the same. Find the sides. $l + w = 23$ and $(l - 3)(w + 2) = lw$. Multiply out: $lw + 2l - 3w - 6 = lw$. The $lw$ cancels, and there's a linear equation left: $2l - 3w = 6$. With $w = 23 - l$: $5l = 75$, so $l = 15$ and $w = 8$. Check: $12 \cdot 10 = 120 = 15 \cdot 8$.

## Before you start solving

Ask yourself three things. What are the two unknowns, **with units**? What are the two facts? Does each equation compare like with like, dollars with dollars, hours with hours? If you've got two unknowns and can only find one fact, read the text again, because there's something hiding in it. And if there are three facts, one of them is probably there for the check.

## When you only need one of them

**Example 7.** In a basketball game, a player made 11 baskets, some worth 2 points and some worth 3, and she scored 26 points. How many three-pointers were there? $a + b = 11$ and $2a + 3b = 26$. Double the first and subtract: $b = 4$. That's what they wanted to know, so you may stop here. But working out the other one, $a = 7$, costs you two seconds, and then you can check it: $14 + 12 = 26$.

## Your turn

**How many equations do you need for two unknowns?** Two, and they have to say different things.

**20 coins, dimes and quarters, are worth \$3.20. What are the equations?** d + q = 20 for the number, and 10d + 25q = 320 for the cents.

**A boat does 15 km/h and the river flows at 3 km/h. How fast is it upstream?** 12 km/h. Against the current, you subtract.

**Why mustn't you add heads and legs in one equation?** Each equation has to compare the same kind of thing. Heads plus legs equals nothing useful.

**Where do you check your answer?** In the story, with both facts.

## What to take away

Give each unknown a letter and a unit, turn each fact into one equation, and compare only like with like. Elimination is often the fastest. Check the result in the story.
