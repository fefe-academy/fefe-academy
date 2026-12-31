---
title: "Checking an Equation by Its Units: Dimensional Analysis"
level: 3
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Units aren't decoration. They tell you if an equation can be right, help you remember it and sometimes let you guess it."
---
In 1999 a spacecraft reached Mars after nine months of travel and was lost. One team had calculated a quantity in pounds of force and another had read it as newtons. Nobody checked the units. In your notebook the mistake is cheaper, and the tool that finds it is the same. An equation whose two sides have different units is wrong, no matter how good it looks.

## What are the dimensions of a quantity?

All the quantities of mechanics are built from three: **length** $L$, **mass** $M$ and **time** $T$. The **dimensions** of a quantity say how it is built from them. You write them in square brackets.

| Quantity | How it is built | Dimensions | SI unit |
| --- | --- | --- | --- |
| area | length × length | $L^2$ | m² |
| speed | length ÷ time | $LT^{-1}$ | m/s |
| acceleration | speed ÷ time | $LT^{-2}$ | m/s² |
| force | mass × acceleration | $MLT^{-2}$ | N = kg·m/s² |
| energy, work | force × length | $ML^2T^{-2}$ | J = kg·m²/s² |
| pressure | force ÷ area | $ML^{-1}T^{-2}$ | Pa = kg/(m·s²) |
| density | mass ÷ volume | $ML^{-3}$ | kg/m³ |

A negative exponent means that the quantity divides. $T^{-2}$ is the same as $\frac{1}{T^2}$.

Dimensions don't depend on the units you choose. A speed is a length divided by a time, in m/s, in km/h or in miles per hour. Some quantities have **no dimensions**: angles in radians, percentages, and pure numbers such as $\pi$ or $\frac{1}{2}$.

## How do you check an equation?

You can only add, subtract or equate quantities with the same dimensions. Three meters plus two seconds means nothing. So every term of an equation must have the same dimensions.

**Example 1.** Is $x = v_0 t + \frac{1}{2}at^2$ possible?

- $[x] = L$
- $[v_0 t] = LT^{-1} \cdot T = L$
- $\left[\frac{1}{2}at^2\right] = LT^{-2} \cdot T^2 = L$

All three are lengths. The equation passes the test.

**Example 2.** Someone writes $v = \sqrt{2gh}$ and someone else $v = 2gh$. Who is right?

$[gh] = LT^{-2} \cdot L = L^2T^{-2}$. Its square root is $LT^{-1}$, a speed. The second formula gives the square of a speed, so it is surely wrong.

### Can a wrong equation pass?

It can. If you write $x = v_0 t + at^2$, without the $\frac{1}{2}$, the dimensions are still right. The test doesn't see pure numbers or signs. It can prove that an equation is **wrong**, but not that it is right.

## How do you find the units of a constant?

Isolate the constant and look at what is left. The force of gravity between two masses is

$$
F = G\frac{m_1 m_2}{r^2} \quad \Rightarrow \quad G = \frac{F r^2}{m_1 m_2}
$$

Its units are N·m²/kg². In base units, $\text{kg}\cdot\text{m}\cdot\text{s}^{-2}\cdot\text{m}^2\cdot\text{kg}^{-2} = \text{m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$.

For a spring, $F = kx$ gives $k = \frac{F}{x}$, in N/m. You never need to memorize the units of a constant if you know its formula.

## Can you guess a formula?

Sometimes. Suppose that you want to know the time $T$ that a pendulum takes to swing back and forth. What can it depend on? The length $\ell$ of the string, the mass $m$ and gravity $g$. Write it as a product of powers:

$$
T = k\, \ell^a m^b g^c
$$

where $k$ is a number without dimensions. Now compare both sides:

$$
T^1 = L^a \cdot M^b \cdot (LT^{-2})^c = L^{a + c} M^b T^{-2c}
$$

- For $M$: $b = 0$. The mass doesn't matter!
- For $T$: $-2c = 1$, so $c = -\frac{1}{2}$.
- For $L$: $a + c = 0$, so $a = \frac{1}{2}$.

$$
T = k\sqrt{\frac{\ell}{g}}
$$

Without a single experiment you know that a heavy pendulum and a light one take the same time, and that a string four times as long takes twice the time. Only the number $k$ is missing. An experiment, or a more advanced calculation, gives $2\pi$.

It works when you choose the right quantities. If you forget one, the method gives a false formula, or none.

## How do you use units while you calculate?

Carry them along and cancel them as if they were numbers. It is the safest way to convert:

$$
90 \ \frac{\text{km}}{\text{h}} \times \frac{1{,}000 \text{ m}}{1 \text{ km}} \times \frac{1 \text{ h}}{3{,}600 \text{ s}} = 25 \text{ m/s}
$$

Each fraction is worth 1, because the top and the bottom are the same quantity. Place it so that the unit you don't want cancels. With powers, raise the whole factor: $1 \text{ m}^3 = (100 \text{ cm})^3 = 10^6 \text{ cm}^3$.

If you look for a time and your units come out as s²/m, stop. You have divided the wrong way round. The units have told you before anybody else did.

## Your turn

**What are the dimensions of power, which is work divided by time?** $ML^2T^{-2}$ divided by $T$, which is $ML^2T^{-3}$. Its unit is the watt.

**Why can't you add a speed and an acceleration?** They have different dimensions, $LT^{-1}$ and $LT^{-2}$. A sum only makes sense between quantities of the same kind.

**If an equation has the right dimensions, is it correct?** It may be, but the test can't guarantee it, because it doesn't detect wrong signs or missing numbers such as $\frac{1}{2}$.

**What are the units of $k$ in $F = kv$, where $v$ is a speed?** $k = \frac{F}{v}$, so N·s/m, which is the same as kg/s.

**How many cubic centimeters are there in a cubic meter?** $100^3 = 1{,}000{,}000$. The factor of 100 has to be cubed too.

## What to take away

Every quantity in mechanics is built from length, mass and time. All the terms of an equation must have the same dimensions. If they don't, the equation is wrong. If they do, it can still have a wrong number or sign. Isolate a constant to find its units, carry the units through every calculation, and let them warn you when you have divided the wrong way.
