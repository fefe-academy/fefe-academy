---
title: "Triangles in the Real World: Heights, Distances and Courses"
level: 4
subject: maths
unit: "C"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A mountain you can't climb, a river you can't cross, a course in the fog: measure what you can't reach, with two angles and one length."
---
In 1852, in an office in India, somebody calculates for months with columns of numbers from six observation stations, all of them more than 160 km away from a mountain that only carries a number: Peak XV. None of the surveyors had ever set foot on it. They had only looked at it, through instruments that weighed half a ton. The result was 8,840 m. Today, we say 8,849. Nine meters off, from a distance at which you can hardly see the mountain.

## Before you calculate

1. Make a large sketch. Is it flat, seen from above, or upright, seen from the side? Or both?
2. Write in everything you know, also what's **not** in the text: right angles, angles that add up to 180°, equal ones at parallels.
3. Look for a triangle with three known pieces. Often, you'll need it only to get into the next one.

**Elevation** is an angle upward from the horizontal, **depression** is one downward. A **bearing** is measured from north, clockwise: 090° is east, 225° is southwest.

## A height you can't get close to

**Example 1.** From $A$, you see a peak at an elevation of 28°. You walk 400 m toward it on flat ground, to $B$. Now it's 41°. In the triangle $ABP$, the angle at $P$ is $41° - 28° = 13°$. $BP = \frac{400\sin 28°}{\sin 13°} = 834.8$ m. And the height is $834.8\sin 41° = 547.7$ m.

![A mountain seen from the side. From A and from B, which is closer, lines lead to the top at 28 and 41 degrees. At the top, they form an angle of 13 degrees.](/figures/peaktwo.svg)

Without the sine rule, it works as well: $h\cot 28° - h\cot 41° = 400$. So $h = \frac{400}{1.8807 - 1.1504} = 547.7$. Two ways, one mountain.

**Example 2.** If you can't walk straight toward it, use a baseline at the side. $AB = 250$ m, and the foot $F$ of the tower is seen at 65° from $A$ and at 72° from $B$. $\angle F = 43°$, $AF = \frac{250\sin 72°}{\sin 43°} = 348.6$ m. From $A$, the top's at an elevation of 11°: $h = 348.6\tan 11° = 67.8$ m. First the ground, then the air.

## Distances across something

**Example 3.** How long will the tunnel be? From $C$, you can see both ends: 620 m to $A$, 480 m to $B$, with 74° in between. $AB = \sqrt{620^2 + 480^2 - 2 \cdot 620 \cdot 480\cos 74°} = 671.7$ m.

**Example 4.** Two trees on the far side of a river, $P$ and $Q$. You have a baseline $AB = 100$ m. From $A$: $P$ at 95° and $Q$ at 50° (to $AB$). From $B$: $P$ at 40° and $Q$ at 80°. Triangle $ABP$: $\angle P = 45°$, $AP = \frac{100\sin 40°}{\sin 45°} = 90.9$. Triangle $ABQ$: $\angle Q = 50°$, $AQ = \frac{100\sin 80°}{\sin 50°} = 128.6$. And in $APQ$, the angle's $95° - 50° = 45°$: $PQ = \sqrt{90.9^2 + 128.6^2 - 2 \cdot 90.9 \cdot 128.6\cos 45°} = 91.1$ m. Three triangles, one after another.

![A river with two points A and B on the near bank and two trees P and Q on the far bank, with sight lines from A and from B to each tree.](/figures/farbank.svg)

## Courses

**Example 5.** A ship sails 30 km on the bearing 050°, and then 45 km on 130°. The turn is 80°, so inside the triangle, there's an angle of 100°. Distance from the start: $\sqrt{900 + 2025 - 2700\cos 100°} = 58.3$ km. The angle at the start: $\sin\alpha = \frac{45\sin 100°}{58.3}$, $\alpha = 49.5°$. So it's on the bearing $050° + 49.5° = 099.5°$.

**Example 6.** To get home, you have to go the opposite way: $099.5° + 180° = 279.5°$. Another way would be with components: $x = 30\sin 50° + 45\sin 130°$, $y = 30\cos 50° + 45\cos 130°$. Here, the sine is for east, since the angle's measured from north.

**Example 7.** A plane wants to fly due north at 500 km/h through the air, while a wind of 80 km/h blows from the west. It has to steer to the left: $\sin\delta = \frac{80}{500}$, $\delta = 9.2°$, so the bearing's 350.8°. Over the ground: $\sqrt{500^2 - 80^2} = 493.6$ km/h.

## How good is the result?

**Example 8.** In Example 1, you read 28° instead of 28.5°. Then $h = \frac{400}{\cot 28.5° - \cot 41°} = 579$ m instead of 548. Half a degree, and the mountain grows by 31 m! Small angles at the top are dangerous. So surveyors choose long baselines, and measure every angle many times.

**Example 9.** For the large distances in India, two more things came in. The Earth curves away, by $\frac{d^2}{2R}$: at 160 km, that's 2,009 m! And the air bends the light a bit back down. Without these two corrections, Everest would've been a fairly normal mountain.

## Your turn

**What's an angle of depression?** An angle measured downward from the horizontal.

**How's a bearing measured?** From north, clockwise, from 000° to 360°.

**How do you find a height if you can't get to its foot?** Measure the elevation from two places that are a known distance apart.

**A ship turns from 040° to 110°. What's the angle inside the triangle?** $180° - 70° = 110°$.

**Why do small angles at the target give bad results?** Because a tiny error in the measurement changes the calculated distance a lot.

## What to take away

Draw it, write in every angle you can find, and look for a triangle with three known pieces. Then go on from there to the next one. One measured length and a few angles are enough for a mountain.
