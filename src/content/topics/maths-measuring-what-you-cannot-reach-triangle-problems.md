---
title: "Measuring What You Cannot Reach: Triangle Problems"
level: 3
subject: maths
unit: "F"
order: 12
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The height of a cliff, the width of a river, the distance to a ship. With one length and two angles you can find them all without leaving the ground."
---
You are on one side of a river and a tower stands on the other. You can't cross, and you have only a tape measure and an instrument for angles. Is that enough to know how tall the tower is and how wide the river? It is, and this lesson shows the four or five situations that cover almost everything.

## How do you start any problem of this kind?

1. Draw the situation and mark what you know.
2. Look for right triangles. If there are none, make them by drawing a height.
3. Choose the ratio that links what you know with what you want.
4. Keep the exact value in your calculator, and round only at the end.

The **angle of elevation** goes up from the horizontal, and the **angle of depression** goes down from it. From the top of a cliff, the angle of depression to a boat equals the angle of elevation from the boat to the cliff, because the two horizontals are parallel.

## How do you find a height with two measurements?

This is the tower across the river. From the bank, its top is seen at an angle of elevation of 48°. You walk back 20 m, and the angle is 34°. Call the height $h$ and the width of the river $x$. There are two right triangles with the same height:

$$
h = x\tan 48° \qquad h = (x + 20)\tan 34°
$$

Set them equal and solve for $x$:

$$
x\tan 48° - x\tan 34° = 20\tan 34° \quad \Rightarrow \quad x = \frac{20\tan 34°}{\tan 48° - \tan 34°} = \frac{13.490}{0.43610} = 30.9 \text{ m}
$$

The height is $30.93 \times 1.1106 = 34.4$ m. One walk of 20 meters has given you both numbers.

![Two right triangles with the same height h. One has a base x and an angle of 48 degrees, the other a base x plus 20 and an angle of 34 degrees.](/figures/two-angles.svg)

## What if the triangle has no right angle?

Split it with a height, or use one of the two general rules. In any triangle with sides $a$, $b$, $c$ and opposite angles $A$, $B$, $C$:

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} \qquad\qquad a^2 = b^2 + c^2 - 2bc\cos A
$$

| You know | Use |
| --- | --- |
| two angles and a side | law of sines |
| two sides and the angle between them | law of cosines |
| three sides | law of cosines |
| two sides and an angle opposite one of them | law of sines, and there may be two triangles |

### How far away is the ship?

Two lighthouses, $A$ and $B$, are 12 km apart. The ship is seen from $A$ at an angle of 62° with the line $AB$, and from $B$ at 75°. The third angle is $180° - 62° - 75° = 43°$. The distance from $A$ to the ship is the side opposite $B$:

$$
d = \frac{12\sin 75°}{\sin 43°} = \frac{11.591}{0.68200} = 17.0 \text{ km}
$$

This method is called **triangulation**. Whole countries were mapped with it, from a single measured line and thousands of angles.

### How far apart are two points on the other side?

You stand 340 m from one end of a lake and 280 m from the other, and the angle between the two lines of sight is 71°. The length of the lake is

$$
\sqrt{340^2 + 280^2 - 2 \times 340 \times 280 \times \cos 71°} = \sqrt{194{,}000 - 61{,}988} = 363 \text{ m}
$$

## How do you find an area with trigonometry?

The height of a triangle on the side $b$ is $a\sin C$. So the area is

$$
A = \frac{1}{2}ab\sin C
$$

For a triangular field with sides of 80 m and 65 m that form an angle of 110°, the area is $\frac{1}{2} \times 80 \times 65 \times \sin 110° = 2{,}443$ m². An angle of 70° would give the same area, because supplementary angles have the same sine.

## When can there be two answers?

Suppose $a = 7$, $b = 9$ and $A = 40°$. The law of sines gives $\sin B = \frac{9\sin 40°}{7} = 0.8264$. Then $B = 55.7°$ or $B = 124.3°$. In both cases the three angles can still add up to 180°, so there are two different triangles. If the angle of 40° were opposite the longer side, the second option would be impossible. Always test it.

## Your turn

**Why does one angle of elevation not give you the height of a tower you can't reach?** You would have one equation with two unknowns, the height and the distance. A second measurement from another place gives the second equation.

**From a cliff, the angle of depression to a boat is 25°. What angle of elevation does the boat measure?** The same, 25°. The horizontals at the cliff and at the boat are parallel, so the two angles are equal.

**Which law do you use when you know three sides and want an angle?** The law of cosines. Solve it for the cosine: $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.

**What is the area of a triangle with sides of 6 and 10 cm that form an angle of 30°?** $\frac{1}{2} \times 6 \times 10 \times \sin 30° = 15$ cm².

**Why should you keep all the decimals until the end?** Small rounding errors grow when you divide by a difference of two similar numbers, as in the tower problem. Rounding only the final answer avoids it.

## What to take away

Draw the situation, look for right triangles and choose the ratio that links the data with the question. Two angles measured from two places give the height and the distance of something you can't reach. For triangles without a right angle use the law of sines or the law of cosines, and remember that two sides and an opposite angle may fit two different triangles.
