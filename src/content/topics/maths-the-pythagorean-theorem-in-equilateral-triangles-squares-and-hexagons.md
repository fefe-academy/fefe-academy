---
title: "The Pythagorean Theorem in Equilateral Triangles, Squares and Hexagons"
level: 2
subject: maths
unit: "I"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The diagonal of a square is √2 times its side, the height of an equilateral triangle √3/2. Derive the special lengths once, and use them everywhere."
---
Somebody shows you a square tile with a side of exactly 1. How long's the diagonal? It looks like one and a half. But it isn't 1.5, and it isn't 1.4 either, and it isn't any fraction at all. This one line has given people headaches for 2,500 years. You'll get it in ten seconds, because all you have to do is see the right triangle that's hiding in the square.

## Where's the right triangle?

The Pythagorean theorem only works in right triangles: $a^2 + b^2 = c^2$, and $c$ is opposite the right angle. But nearly every figure has one inside, if you draw the right line. A diagonal. A height. A radius to the middle of a side.

## The square

The diagonal cuts a square into two right triangles with the legs $s$ and $s$:

$$
d^2 = s^2 + s^2 = 2s^2 \quad\Rightarrow\quad d = s\sqrt{2} \approx 1.414\,s
$$

**Example 1.** A square room's 5 m wide. The diagonal's $5\sqrt{2} \approx 7.07$ m. And backward: a TV box needs a square with a diagonal of 120 cm. $s = \frac{120}{\sqrt{2}} = 60\sqrt{2} \approx 84.9$ cm.

## The equilateral triangle

Draw the height. It lands exactly in the middle of the side:

$$
h^2 + \left(\frac{s}{2}\right)^2 = s^2 \quad\Rightarrow\quad h^2 = \frac{3}{4}s^2 \quad\Rightarrow\quad h = \frac{\sqrt{3}}{2}s \approx 0.866\,s
$$

And so the area's

$$
A = \frac{s \cdot h}{2} = \frac{\sqrt{3}}{4}s^2 \approx 0.433\,s^2
$$

![A square with its diagonal, labeled s times root 2, beside an equilateral triangle with its height, labeled root 3 over 2 times s. In both, the right triangle inside is shaded.](/figures/specialtriangles.svg)

**Example 2.** $s = 10$ cm: $h = 5\sqrt{3} \approx 8.66$ cm and $A = 25\sqrt{3} \approx 43.3$ cm².

## The hexagon

A regular hexagon is made of **six** equilateral triangles. So its radius is exactly as long as its side. That's why you can draw it so easily, by walking around a circle six times with the same compass opening.

The distance from the center to the middle of a side is called the **apothem**: $\frac{\sqrt{3}}{2}s$, the height of one of the triangles.

$$
A = 6 \cdot \frac{\sqrt{3}}{4}s^2 = \frac{3\sqrt{3}}{2}s^2
$$

![A regular hexagon divided into six equilateral triangles. The radius, the side, the apothem, the long diagonal 2s and the short diagonal s root 3 are marked.](/figures/hexparts.svg)

**Example 3.** A bolt has a hexagonal head with a side of 8 mm. Which wrench fits? The wrench grips two opposite **sides**, so it needs twice the apothem: $2 \cdot \frac{\sqrt{3}}{2} \cdot 8 = 8\sqrt{3} \approx 13.9$ mm. Across the corners, it's 16 mm.

**Example 4.** A cell in a honeycomb has a side of 3 mm. Its area's $\frac{3\sqrt{3}}{2} \cdot 9 \approx 23.4$ mm².

## Isosceles triangles and other polygons

**Example 5.** An isosceles triangle with the sides 13, 13 and 10. The height lands in the middle of the 10: $h = \sqrt{169 - 25} = 12$, and $A = 60$.

**Example 6.** In a regular polygon, the radius $R$, the apothem $a$ and half a side always make a right triangle. A regular pentagon has $R = 10$ cm and the side 11.76 cm. $a = \sqrt{100 - 5.88^2} \approx 8.09$ cm. Area: $\frac{\text{perimeter} \cdot a}{2} = \frac{58.8 \cdot 8.09}{2} \approx 238$ cm².

**Example 7.** A chord in a circle. The radius is 13 cm, and the chord's 24 cm long. How far is it from the center? Half of the chord's 12, so the distance is $\sqrt{169 - 144} = 5$ cm.

## Into space

**Example 8.** Does a 2.60 m ski fit in a box of 2 m by 1.5 m by 0.6 m? First the diagonal of the floor: $\sqrt{4 + 2.25} = 2.5$ m. Then together with the height: $\sqrt{6.25 + 0.36} \approx 2.57$ m. No, it's 3 cm too long. In one step:

$$
D = \sqrt{a^2 + b^2 + c^2}
$$

For a cube, that's $s\sqrt{3}$.

## Is it a right triangle?

The theorem works backward, too. Sides of 9, 40 and 41: $81 + 1600 = 1681 = 41^2$. So there's a right angle. And if $a^2 + b^2$ is **bigger** than $c^2$, all the angles are sharp. If it's smaller, there's an obtuse one.

**Example 9.** 5, 6, 7: $25 + 36 = 61 > 49$. Acute. 4, 5, 8: $16 + 25 = 41 < 64$. Obtuse.

## Learn it or work it out?

You could learn all of these formulas by heart. But you'd mix them up after two weeks, and then you'd have $\sqrt{2}$ in your triangle and $\sqrt{3}$ in your square. It's better to remember the **picture**. In the square, the diagonal is the long side of the right triangle, and both legs are equal. In the equilateral triangle, the side is the long one, and the height's a leg. So the diagonal has to be longer than the side, and the height has to be shorter. If your result says something else, you'll notice it at once.

## Your turn

**How long is the diagonal of a square with the side 7?** 7 times root 2, about 9.9.

**What's the height of an equilateral triangle with the side 4?** 2 times root 3, about 3.46.

**Which special thing is true for the radius of a regular hexagon?** It's as long as the side, because the hexagon's made of six equilateral triangles.

**How long is the diagonal inside a cube with the side 2?** 2 times root 3, about 3.46.

**The sides are 8, 15 and 17. Is there a right angle?** Yes: 64 + 225 = 289 = 17².

## What to take away

Look for the hidden right triangle. Square: d = s√2. Equilateral triangle: h = (√3/2)s. Hexagon: six of those, with R = s. Box: D = √(a² + b² + c²). And a² + b² compared with c² tells you the kind of triangle.
