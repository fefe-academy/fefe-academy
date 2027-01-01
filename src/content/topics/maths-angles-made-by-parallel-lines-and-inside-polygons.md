---
title: "Angles Made by Parallel Lines and Inside Polygons"
level: 2
subject: maths
unit: "I"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One angle at a railroad crossing gives you seven more. From there, you can prove why a triangle has 180 degrees, and find the angles of every polygon."
---
A road crosses two straight railroad tracks at an angle of 62 degrees. An engineer measures this one angle at the first track, and then packs her things and goes home. "And the other seven?" asks the trainee. "I've got those, too," she says. She isn't lazy. She knows that parallel lines copy every angle for free.

## Eight angles, two sizes

When a line cuts two parallel lines, it makes eight angles. But there are only two different sizes, and together those two make 180°.

![Two horizontal parallel lines cut by a slanted line. The eight angles are colored in two colors. Four of them are 62 degrees and four are 118 degrees.](/figures/railangles.svg)

- **Corresponding** angles are in the same position at both crossings. They're equal.
- **Alternate interior** angles lie between the tracks, on opposite sides of the road. They're equal.
- **Vertical** angles are opposite each other at one crossing. They're always equal.
- Two angles **next to each other** on a straight line make 180°.

**Example 1.** One angle is 62°. Then all the others are either 62° or $180° - 62° = 118°$. If an angle looks sharp, it's 62°, and if it looks wide, it's 118°.

**Example 2.** Two alternate interior angles are $3x + 10$ and $5x - 24$ degrees. They must be equal: $2x = 34$, $x = 17$, and both are 61°.

It works backward as well. If the corresponding angles are equal, then the lines **are** parallel. That's how a carpenter checks two shelves without measuring how far apart they are.

## Why 180 degrees?

You've known for a long time that the angles of a triangle add up to 180°. You may have torn off the corners and put them side by side. That's a nice experiment, but is it true for **every** triangle, even for one as big as the solar system that nobody can tear? Now you can prove it.

Draw a line through the top corner $C$, parallel to the bottom side. At $C$, there are three angles side by side on this line. The left one's an alternate angle to $\alpha$, so it's as big as $\alpha$. The right one's an alternate angle to $\beta$. And $\gamma$ is in the middle. Together they make a straight line:

$$
\alpha + \beta + \gamma = 180°
$$

![A triangle with a dashed line through its top corner, parallel to the base. At the top corner, copies of the two bottom angles sit on both sides of the top angle, and the three together make a straight line.](/figures/trianglesum.svg)

Not a single number was needed. So it's true for all triangles at once.

**Example 3.** In a triangle, one angle's twice the smallest one, and the third is 20° bigger than the smallest. $x + 2x + x + 20 = 180$, so $x = 40$. The angles are 40°, 80° and 60°.

**Example 4.** An **exterior** angle is what you get if you make one side longer. It's as big as the two far angles together: $180° - \gamma = \alpha + \beta$. If the far ones are 48° and 75°, the exterior angle's 123°.

## Polygons

Cut a polygon into triangles from one corner. A polygon with $n$ sides gives $n - 2$ triangles:

$$
S = (n - 2) \cdot 180°
$$

| Sides | 3 | 4 | 5 | 6 | 8 | 12 |
| --- | --- | --- | --- | --- | --- | --- |
| Sum | 180° | 360° | 540° | 720° | 1080° | 1800° |

In a **regular** polygon, all the angles are equal, so each one is $\frac{(n - 2) \cdot 180°}{n}$.

**Example 5.** A stop sign has 8 corners: $\frac{1080°}{8} = 135°$ each.

**Example 6.** A pentagon has the angles 100°, 115°, 90° and 125°, and one that's missing: $540° - 430° = 110°$.

**Example 7.** And now from the outside. Walk once around any polygon, and at each corner you turn by the exterior angle. When you're back at the start, you've turned once all the way round. So the exterior angles add up to **360°**, no matter how many corners there are. A regular polygon has interior angles of 156°. How many sides does it have? Each exterior angle's 24°, and $360 \div 24 = 15$. So it's got 15 sides. That was a lot faster than with the first formula.

## When you don't see it at once

In harder figures, the angle that you want usually isn't next to the one that you've got. Then you walk from one to the other in small steps, and you give a reason for each step: "vertical angle", "alternate angle", "the triangle has 180°". If there's no parallel line where you need one, **draw one yourself**. That's allowed, and it's often the whole trick. In the proof above, that's what we did at the top of the triangle. And don't measure with a protractor. A drawing can be a little wrong, but a reason can't.

**Example 8.** In an isosceles triangle, the exterior angle at the top is 100°. How big are the two angles at the bottom? The exterior angle's as big as both of them together, and they're equal. So each is 50°. You didn't even have to work out the angle at the top.

## Your turn

**What's the size of an angle that corresponds to a 47° angle at two parallel lines?** 47°. Parallel lines copy it.

**What do the angles of a hexagon add up to?** 720°, because you can cut it into 4 triangles.

**How big's an exterior angle of a triangle?** As big as the two angles that aren't next to it, added up.

**What do the exterior angles of a polygon with 20 sides add up to?** 360°, just as in every other polygon.

**How can you check that two lines are parallel?** Cut them with a third line and compare corresponding angles. If they're equal, the lines are parallel.

## What to take away

Parallel lines copy angles: corresponding and alternate ones are equal. That's why a triangle has 180°, a polygon (n − 2) · 180°, and the exterior angles always 360°.
