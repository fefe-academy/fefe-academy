---
title: "The General Triangle: The Sine Rule and the Cosine Rule"
level: 3
subject: maths
unit: "F"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Most triangles in the world are not right triangles. Two rules, one built on the sine and one built on the cosine, find their missing sides and angles."
---
How do you find missing sides and angles in a triangle with no right
angle? You use one of two rules. The **sine rule** connects each side
with the angle across from it, and the **cosine rule** connects the
three sides with one of the angles. They are also called the law of
sines and the law of cosines. Both come from splitting the triangle into
two right triangles, and once you know the rules you no longer have to
do the splitting yourself.

A surveyor who measures across a river, or along a coastline, hardly
ever finds a right angle in the triangle. With these two rules, three
measurements are enough to work out the rest, as long as at least one of
them is a side.

## What does the sine rule say?

The sine rule says that in any triangle, the ratio of a side to the sine of the angle opposite it is the same for all three sides. If the sides opposite the angles $A$, $B$ and $C$ are $a$, $b$ and $c$, then:

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R
$$

Here $R$ is the **circumradius**, the radius of the circle that passes
through the three vertices of the triangle. The proof is short, and it
shows why the rule works. Draw the altitude from the vertex $A$ to the
side $a$. Its length can be written as $b\sin C$ or as $c\sin B$, so
$b\sin C = c\sin B$, which rearranges into
$\frac{b}{\sin B} = \frac{c}{\sin C}$. Another altitude brings in the
third ratio in the same way. The common value turns out to be the
diameter of the circle, $2R$.

The rule is most useful when you know **two angles and one side**,
because then one of the ratios is completely known and the others give
you the missing sides.

### How do you calculate with the sine rule?

Two lookout points on a straight shore are 2.4 km apart. From the first
one, the line to a boat makes an angle of 62 degrees with the shore, and
from the second it makes an angle of 48 degrees. How far is the boat
from the first point?

The angles of a triangle add up to 180 degrees, so the angle at the boat
is 180 minus 62 minus 48, which is 70 degrees. It lies opposite the side
you know, the 2.4 km of shore. The side you want, $d$, lies opposite the
angle of 48 degrees.

$$
\frac{d}{\sin 48^\circ} = \frac{2.4}{\sin 70^\circ} \quad \Rightarrow \quad d = \frac{2.4 \times 0.743}{0.940} = 1.9 \text{ km}
$$

The boat is 1.9 km from the first point. That is shorter than the 2.4 km
along the shore, as it should be, because the side opposite a smaller
angle is always the shorter one.

When you use the sine rule to find an angle instead of a side, there is
a trap called the **ambiguous case**.

## What is the ambiguous case?

Suppose you know the sides $a$ and $c$, and the angle $A$ opposite $a$.
The sine rule gives you a single value for $\sin C$, but two angles have
that sine, $C$ and $180^\circ - C$, and both may give a valid triangle.
The two triangles share the sides $a$ and $c$ and the angle $A$, and
their third sides have different lengths.

This happens when the angle $A$ is acute and the side $a$ is shorter
than $c$ but longer than the altitude $h = c\sin A$. Neither of the two
triangles is more likely than the other. You need one more piece of
information to choose between them, such as a second bearing or another
measured distance.

## What does the cosine rule say?

The cosine rule handles the cases where the sine rule cannot get
started. It works with **two sides and the angle between them**, or with
**three sides and no angle at all**. For a triangle with sides $a$, $b$,
$c$ opposite the angles $A$, $B$, $C$:

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

When $C$ is a right angle, $\cos C$ is zero and the rule turns into the
Pythagorean theorem, as it should, because a right triangle is a special
case of a general one.

The last term is the correction for every other angle. If $C$ is acute,
the term makes $c^2$ smaller than $a^2 + b^2$. If $C$ is obtuse, its
cosine is negative, so the term makes $c^2$ larger, and the far side
gets longer as the angle opens. You can prove the rule by drawing an
altitude and applying the Pythagorean theorem to the two right triangles
that it makes.

### How do you calculate with the cosine rule?

Two roads leave a village at an angle of 70 degrees to each other. One
is 4.0 km long and the other is 6.0 km long. What is the straight-line
distance between their ends?

The angle of 70 degrees is between the two known sides, so it is the included angle and the cosine rule is the right tool:

$$
c^2 = 4.0^2 + 6.0^2 - 2 \times 4.0 \times 6.0 \times \cos 70^\circ = 16 + 36 - 48 \times 0.342 = 52 - 16.4 = 35.6
$$

$$
c = \sqrt{35.6} = 6.0 \text{ km}
$$

The answer passes a quick check. The third side of a triangle must be
longer than the difference of the other two, which is 2 km here, and
shorter than their sum, which is 10 km.

## How do you find the area of a triangle from one angle?

The same altitude gives you one more formula. The area of a triangle
with two sides $a$ and $b$ and the angle $C$ between them is:

$$
\text{area} = \frac{1}{2}ab\sin C
$$

It is the familiar
$\frac{1}{2} \times \text{base} \times \text{height}$. The base is $a$,
and the height above it is $b\sin C$.

### How do you calculate the area of a field?

A triangular field has sides of 40 m and 55 m with an angle of 65 degrees between them. The area is:

$$
\text{area} = \frac{1}{2} \times 40 \times 55 \times \sin 65^\circ = 1{,}100 \times 0.906 = 997 \text{ m}^2
$$

The field is just under 1,000 square meters, which is about a tenth of a
hectare, or a quarter of an acre.

## How do you choose between the two rules?

The choice depends on what you have been given. If you know two angles
and one side, use the sine rule. If you know three sides, or two sides
and the angle between them, use the cosine rule. If you know two sides
and an angle that is not between them, use the sine rule to find a
second angle, and then check whether the ambiguous case gives you a
second triangle.

## Your turn

**In a triangle, $a = 7$ cm and $A = 30$ degrees. What is the diameter
of the circle through its three vertices?** The sine rule says that it
is $\frac{a}{\sin A}$, which is 7 divided by 0.5, or 14 cm.

**Two sides of a triangle are 5 cm and 9 cm with an included angle of 120 degrees. What is the third side?** By the cosine rule, $c^2 = 25 + 81 - 90\cos 120^\circ = 106 + 45 = 151$, so $c = 12.3$ cm.

**What does the common value $2R$ in the sine rule measure?** It is the
diameter of the circle that passes through the three vertices of the
triangle.

**What makes the ambiguous case ambiguous?** An angle and its supplement
have the same sine, so two sides and an angle that is not between them
can fit two different triangles, with different third sides.

**A triangle has sides of 5 cm, 6 cm and 7 cm. How do you find its
area?** You use the cosine rule to find one of the angles, and then
$\frac{1}{2}ab\sin C$ gives about 14.7 square centimeters.

## What to take away

The sine rule connects each side with the sine of the opposite angle. It
works best when you know two angles and a side, and when you use it to
find an angle you have to check for a second solution. The cosine rule
handles two sides with the angle between them, or three sides, and it
turns into the Pythagorean theorem for a right angle. Half the product
of two sides and the sine of the angle between them gives the area.
