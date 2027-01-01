---
title: "Building a Triangle with Ruler and Compass"
level: 1
subject: maths
unit: "N"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Give someone three pieces of information over the phone, and they can build exactly your triangle. But only if you choose the right three. Learn the three recipes, and the one that fails."
---
You're on the phone with a friend. In front of you there's a triangle, and you want your friend to draw exactly the same one. It has three sides and three angles, so there are six numbers that you could read out. Do you need all six? No. Three are enough, if you choose well. If you choose badly, your friend will draw a triangle that has all the numbers right, and still isn't yours.

## How do you build it from three sides?

It's called **SSS**: side, side, side.

**Example 1.** Build a triangle with $a = 6$ cm, $b = 5$ cm and $c = 7$ cm.

1. Draw the longest side, $c = 7$ cm, with the ends $A$ and $B$.
2. Side $b$ begins at $A$. Open the compass to 5 cm, put it at $A$, and draw an arc.
3. Side $a$ begins at $B$. Open it to 6 cm, put it at $B$, and draw another arc.
4. Where the arcs cross, that's $C$. Connect it with $A$ and $B$.

![A base of 7 centimeters from A to B. An arc with a radius of 5 around A and an arc with a radius of 6 around B cross at C, and dashed lines show the finished sides.](/figures/trianglesss.svg)

Why does it work? Every point on the first arc is 5 cm from $A$, and every point on the second is 6 cm from $B$. Where they cross, both are true. The arcs would also cross *below* the base. But that triangle is only the mirror image, so it has the same shape.

**Example 2.** With 3, 4 and 10 cm, the arcs don't meet, because $3 + 4 < 10$. The compass shows you the triangle inequality.

## And from two sides and an angle?

It's called **SAS**: side, angle, side. The angle has to be the one **between** the two sides.

**Example 3.** $b = 5$ cm, $c = 8$ cm and the angle at $A$ is 40°. Draw $c$. Measure 40° at $A$ with a protractor, and draw a ray. Measure 5 cm along the ray, and there's $C$. Connect it with $B$. There was never any choice, so the triangle is fixed.

## And from one side and two angles?

It's called **ASA**: angle, side, angle.

**Example 4.** $c = 6$ cm, the angle at $A$ is 50°, the one at $B$ is 70°. Draw $c$, and then draw a ray at each end, at 50° and at 70°. Where they cross, that's $C$. You don't need to measure the third angle. It's $180 - 50 - 70 = 60$ degrees, all by itself.

**Example 5.** What if the side isn't between the two angles? You know $c = 6$ cm, the angle at $A$ is 50° and the angle at $C$ is 60°. Work out the third angle first: at $B$ it's 70°. Now you're back at Example 4.

**Example 6.** If the two angles are 110° and 75°, they already make more than 180°, and the rays run away from each other. No such triangle exists.

## Which three aren't enough?

**Three angles.** With 60°, 60° and 60°, your friend can draw an equilateral triangle that's as small as a fingernail, or as large as a soccer field. The shape is right, and the size is open. Such triangles are called **similar**.

**Two sides and an angle that isn't between them.** Here it gets strange.

**Example 7.** $c = 8$ cm, the angle at $A$ is 30°, and $a = 5$ cm. Draw $c$, and draw a ray at $A$ with 30°. Now open the compass to 5 cm and put it at $B$. The arc crosses the ray **twice**! So there are two different triangles with the same three numbers. One is slim and obtuse, the other one isn't. If the side across from the angle is 4 cm, the arc only just touches the ray, and there's exactly one, a right triangle. With 3 cm, it doesn't reach the ray at all.

| You know | Is the triangle fixed? |
| --- | --- |
| SSS, three sides | yes |
| SAS, two sides and the angle between them | yes |
| ASA, one side and two angles | yes |
| AAA, three angles | no, only the shape |
| SSA, two sides and another angle | not always: it can be two, one or none |

## What does congruent mean?

Two figures that you can lay on top of each other, so that they match exactly, are **congruent**. You write $\triangle ABC \cong \triangle DEF$. You may turn them over for that. The three recipes are therefore three **tests**. If two triangles agree in SSS, SAS or ASA, then they agree in everything.

**Example 8.** *How wide is the river?* You're standing at $A$ on the bank, across from a tree $T$ on the other side. Walk along the bank for 10 m and push a stick into the ground at $M$. Walk another 10 m, to $B$. Now turn your back to the river, and walk straight away from it, until the stick at $M$ hides the tree exactly. You're at $C$. The triangles $AMT$ and $BMC$ are congruent: both have 10 m, both have a right angle, and the angles at $M$ are vertical angles. So that's ASA. Therefore $BC$ is as long as the river is wide, and you can measure it without getting your feet wet.

**Example 9.** *A tool for measuring bottles.* Two equal sticks are joined in the middle, like a pair of scissors. You put one end into a bottle and open it until it touches the glass on both sides. On the outside, the other two ends are exactly as far apart as the glass is wide inside. That's SAS, with a pair of vertical angles. It's been used in glass workshops for centuries.

## Your turn

**Which three pieces of information fix a triangle?** Three sides, two sides with the angle between them, or one side with two angles.

**Why aren't three angles enough?** They only fix the shape. The triangle can still have any size.

**How do you find the third corner when you know all three sides?** Draw an arc around each end of one side, with the other two lengths. The corner is where the arcs cross.

**What does congruent mean?** Two figures have the same shape and the same size, so you can lay one exactly on top of the other.

**You know two sides and an angle that isn't between them. How many triangles can there be?** There can be two, one or none at all, so that information isn't always enough.

## What to take away

Three sides, two sides with the angle between them, or a side with two angles fix a triangle completely. Three angles only fix its shape. If two triangles agree in one of the three recipes, they're congruent, and that lets you measure things you can't reach.
