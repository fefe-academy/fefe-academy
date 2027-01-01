---
title: "Radiometric Dating with Isochrons"
level: 5
subject: geology
unit: "J"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 1971, two astronauts picked a white rock off the Moon that's over four billion years old. Nobody knew how much of each isotope it started with. Here's the trick that makes that unnecessary."
---
On August 1, 1971, Dave Scott and Jim Irwin were driving along the edge of a crater in the first car on the Moon. On a small pedestal of dust lay a white stone that glittered in the sun. They'd trained for it: that could be a piece of the Moon's original crust. They were so pleased that Houston heard it in their voices. The rock came home in its own bag, and the newspapers christened it the Genesis Rock. It's over four billion years old. But how do you know that, if nobody was there and nobody knows what was in it at the beginning? With a straight line.

## What was the problem again?

A radioactive parent $P$ decays into a daughter $D$:

Two unknowns, $t$ and $D_0$, and one equation. With potassium and argon, $D_0$ is zero as a rule, because the gas escapes from molten rock. But strontium was already there at the start.

## The trick

Divide everything by an isotope that doesn't change, such as ⁸⁶Sr:

That's $y = b + m\,x$: **a straight line**. Each mineral in the rock is one point, because one took in more rubidium (biotite) and another more strontium (plagioclase). All started with the same $y$, since chemistry can't tell ⁸⁷Sr from ⁸⁶Sr.

![Three minerals in a graph. At the start they lie on a horizontal line; as time passes, each moves up and to the left, and together they form a line that gets ever steeper.](/figures/isochron-build.svg)

- The **slope** gives the age: $t = \frac{\ln(1+m)}{\lambda}$.
- The **intercept** gives the starting value.

Two birds with one stone. And whether the line is straight shows you **whether you can trust it**.

**Example 1.** Plagioclase (0.10; 0.7045), whole rock (1.20; 0.7150), biotite (9.00; 0.7895). Slope: $\frac{0.7895-0.7045}{8.90} = 0.00955$. $t = \frac{\ln 1.00955}{1.39\cdot 10^{-11}} = 684$ million years. Intercept: $0.7045-0.00096 = 0.7035$. Check with the whole rock: $0.7035+1.2\cdot 0.00955 = 0.7150$. It fits.

## What the intercept tells you

In the mantle, there's little rubidium, and its ratio is around **0.703**. The old crust has plenty, and it's 0.710 to 0.740. So if a granite starts at 0.704, it came from the mantle, and if it starts at 0.715, it's melted crust.

**Example 2.** Two granites, both 300 million years old. A starts at 0.7042 and B at 0.7180. A formed above a subduction zone from fresh magma, and B during a collision, out of old mud.

## Pick the right clock

| Pair | Half-life (billion years) | Good for |
| --- | --- | --- |
| ¹⁴⁷Sm → ¹⁴³Nd | 106 | very old rocks, the Moon, hardly disturbed |
| ⁸⁷Rb → ⁸⁷Sr | 49.6 | granites, meteorites |
| ²³⁸U → ²⁰⁶Pb | 4.47 | zircons: the best clock |
| ²³⁵U → ²⁰⁷Pb | 0.704 | together with the one above |
| ⁴⁰K → ⁴⁰Ar | 1.25 | volcanic rocks, from 100,000 years on |
| ¹⁴C | 0.00000573 | organic matter up to 50,000 years |

**Example 3. Samarium and neodymium** change so slowly that you have to measure to the fifth decimal place. A Moon rock: slope of 0.0289, with $\lambda = 6.54\cdot 10^{-12}$: $t = \frac{\ln 1.0289}{6.54\cdot 10^{-12}} = 4.36$ billion years.

## Two clocks in one grain

Zircons contain uranium, but when they grow, they won't let any lead in. And there are two uraniums. Each gives its own age. If both say the same, the point lies on a curve, the **concordia**.

![Concordia: the curve of agreeing ages with marks for 1, 2, 3 and 4 billion years. Points that lost lead lie on a line beneath it that cuts the curve twice.](/figures/concordia.svg)

If a grain has lost lead during a later heating, both clocks are wrong, but in different ways. The points lie on a line, and that cuts the curve in two places: at the top, when it was born, and at the bottom, when it lost lead. A broken clock that even tells you when it was dropped!

**Example 4.** ²⁰⁶Pb/²³⁸U = 0.500 and ²⁰⁷Pb/²³⁵U = 11.0. $t_1 = \frac{\ln 1.5}{1.551\cdot 10^{-10}} = 2.61$ and $t_2 = \frac{\ln 12}{9.849\cdot 10^{-10}} = 2.52$ billion years. They don't quite agree: 4% apart. So something happened, and you measure more grains.

## What can go wrong?

- **Heating**: minerals exchange strontium. Then the points for the minerals give the time of the heating, while whole pieces of rock still give the age of birth. So you get two dates from one rock.
- **Mixing** two magmas also makes a straight line, with no age at all. To check it, plot $\frac{^{87}\text{Sr}}{^{86}\text{Sr}}$ against $\frac{1}{\text{Sr}}$: if that's straight as well, be careful.
- **Error**: an age without ± isn't an age.

**Example 5.** Slope: 0.00955 ± 0.00010. That's 1%, so 684 ± 7 million years.

## Your turn

**Why do you divide by ⁸⁶Sr?** Its amount never changes, so it's a fixed reference.

**What does the slope of an isochron give you?** The age.

**And the intercept?** The ratio at the beginning, and with it where the magma came from.

**How do you see that a rock has been disturbed?** The points don't lie on a line.

**What's special about zircons?** They contain uranium but no lead at the start, and two clocks check each other.

## What to take away

If you don't know how much daughter was there at the start, measure several minerals of the same rock and draw y = b + mx. The slope gives the age, t = ln(1 + m)/λ, and the intercept the starting value, which shows whether the magma came from the mantle or the crust. If the points are on a line, you can trust it. Zircons have two uranium clocks, and when they disagree, they even reveal a later event.
