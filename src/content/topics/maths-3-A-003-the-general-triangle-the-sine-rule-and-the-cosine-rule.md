---
title: "The General Triangle: The Sine Rule and the Cosine Rule"
level: 3
subject: maths
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Most triangles in the world are not right triangles. And two rules, one built on the sine and one built on the cosine, will solve almost any of them."
---
And the trigonometry so far has been about right triangles, and right triangles are a small and privileged minority. And the triangle you get when you measure a coastline, or the triangle a surveyor draws across a river, has no right angle in it at all, and there is no way to split it into two right triangles.

And so the subject grew two more rules. And the **sine rule** uses the sine of the angles, and the **cosine rule** uses the cosine of one angle, and between them they find any missing side or any missing angle of any triangle.

## The sine rule

And the sine rule says that in any triangle, the ratio of a side to the sine of the angle opposite it is the same for all three sides. And if the sides opposite the angles $A$, $B$ and $C$ are $a$, $b$ and $c$, then:

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R
$$

And where $R$ is the **circumradius**, the radius of the circle that passes through the three vertices of the triangle. And the proof is short and worth seeing, because it explains why the rule works. And draw the altitude from one vertex to the opposite side, and the height of that triangle can be written as $b\sin C$ or as $c\sin B$, so $b\sin C = c\sin B$, which rearranges into the rule. And repeating the argument for the other altitudes gives all three ratios equal, and the common value is the diameter of the circumcircle, which is $2R$.

And the rule is most useful when you know **two angles and one side**, because then one ratio has everything known and the others give you the sides.

### Worked calculation: the sine rule

And a lighthouse is 2.4 km from a point on a straight shore, and a boat sits 3.1 km out from that point along the shore, and the distance from the boat to the top of the lighthouse is 3.6 km. And we want the distance from the boat to the base of the lighthouse.

And the first job is to find the angle at the shore point. And the side opposite that angle is the 3.6 km line, and the side opposite the angle at the boat is the 2.4 km line. And we need one more piece of information, and it comes from the cosine rule applied to the 2.4, 3.1 and 3.6 km triangle, which gives the angle at the shore point directly:

$$
\cos A = \frac{2.4^2 + 3.1^2 - 3.6^2}{2 \times 2.4 \times 3.1} = \frac{5.76 + 9.61 - 12.96}{14.88} = \frac{2.41}{14.88} = 0.162
$$

And so $A = 80.7$ degrees. And then the third side, the distance from the boat to the base of the lighthouse, follows from the sine rule with the 3.6 km side and the 80.7 degree angle:

$$
\frac{c}{\sin B} = \frac{3.6}{\sin 80.7^\circ} = \frac{3.6}{0.987} = 3.65 \quad \Rightarrow \quad c = 3.65 \sin B
$$

And this is the moment to notice the **ambiguous case**.

## The ambiguous case

And here is the trap that catches everybody. And if you know a side $a$, a side $c$ and the angle $A$ opposite $a$, then $\sin C$ has a single value but there are two possible angles $C$ and $180 - C$ with that sine. And both may produce a valid triangle, and the two triangles have the same three side lengths in a different arrangement, and one is the mirror image of the other in the line $a$.

And the conditions for the ambiguity are all four of the following: the angle $A$ is acute, the side $a$ is shorter than the side $c$, the side $a$ is longer than the altitude $h = c\sin A$, and you know nothing else. And when they all hold you get two triangles, and you must decide between them with the extra physical information you have, and in most real situations the flatter of the two is the right one.

## The cosine rule

And the cosine rule handles the other half of the problems, and it works with **two sides and the angle between them**, or with **three sides and no angle at all**. And for a triangle with sides $a$, $b$, $c$ opposite angles $A$, $B$, $C$:

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

And the minus sign is the whole story. And when $C$ is a right angle, $\cos C$ is zero and the rule collapses back to the Pythagorean theorem, which is exactly right, because a right triangle is a special case of a general triangle.

And the reason for the minus sign is geometric. And drop the altitude from the far vertex onto the base, and the Pythagorean theorem applied to the two smaller right triangles and then subtracted gives the formula. And when the angle is obtuse the cosine is negative and the term becomes an addition, and the far side gets longer, which is exactly what should happen when you open an angle.

### Worked calculation: the cosine rule

And two roads leave a village at an angle of 70 degrees between them, and one is 4.0 km long and the other is 6.0 km long. And we want the distance straight between the two ends of the roads.

And the angle of 70 degrees is between the two known sides, so it is the included angle and the cosine rule is the right tool:

$$
c^2 = 4.0^2 + 6.0^2 - 2 \times 4.0 \times 6.0 \times \cos 70^\circ = 16 + 36 - 48 \times 0.342 = 52 - 16.4 = 35.6
$$

And so:

$$
c = \sqrt{35.6} = 6.0 \text{ km}
$$

And the answer is pleasingly close to 6.0 km, and that makes sense, because the two roads are 4 and 6 km and the third side cannot be longer than their sum of 10 km.

## The area of a triangle from one angle

And the sine rule hands you a bonus. And the area of a triangle with two sides $a$ and $b$ and the angle $C$ between them is:

$$
A = \frac{1}{2}ab\sin C
$$

And the reason is that the formula $\frac{1}{2} \times \text{base} \times \text{height}$ works as soon as you replace the height with $b\sin C$, the height of one of the right triangles hidden inside.

### Worked calculation: the area of a field

And a triangular field has sides of 40 m and 55 m with an angle of 65 degrees between them. And the area is:

$$
A = \frac{1}{2} \times 40 \times 55 \times \sin 65^\circ = 1100 \times 0.906 = 997 \text{ m}^2
$$

And so the field is just under 1000 square meters, which is about a quarter of a hectare.

## Choosing between the two rules

And the choice comes down to what you have been given. And if you know two angles and one side, use the sine rule. And if you know three sides, use the cosine rule, because it needs no angle at all. And if you know two sides and the included angle, use the cosine rule. And if you know two sides and a non-included angle, you are in the ambiguous case, and the sine rule finds the angle and then you check for the second solution.

## Your turn

**In a triangle, $a = 7$ cm and $A = 30$ degrees. What is $a/\sin A$?** It is 7 divided by 0.5, which is 14 cm.

**Two sides of a triangle are 5 cm and 9 cm with an included angle of 120 degrees. What is the third side?** By the cosine rule, $c^2 = 25 + 81 - 90\cos 120^\circ = 106 + 45 = 151$, so $c = 12.3$ cm.

**Why does the sine rule have a common value of $2R$?** Because the common ratio works out to be the diameter of the circle that passes through the three vertices of the triangle.

**What makes the ambiguous case ambiguous?** The sine of an angle is the same for an angle and its supplement, so knowing a side and a non-included angle can give two different triangles with the same three side lengths.

**A triangle has sides of 5 cm, 6 cm and 7 cm. Which rule do you use to find its area?** The cosine rule, to get the angle first, and then the area formula $A = \frac{1}{2}ab\sin C$ gives about 14.7 square centimeters.

## What to take away

The sine rule connects each side to the sine of its opposite angle and works best when two angles and a side are known, and it carries the ambiguity of the supplementary angle with it. And the cosine rule connects the sides to the cosine of the included angle, it needs no angle at all when three sides are known, and it reduces to the Pythagorean theorem for a right angle. And both of them hand you the area of a triangle on the way past.
