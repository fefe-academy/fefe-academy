---
title: "Congruence, Similarity and the Pythagorean Theorem"
level: 1
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two triangles can match exactly, or match after being stretched, and those two situations have different names. One of them also gives you the most useful formula in geometry."
---

Take two triangles. And they might be the same size and shape, or they might be the same shape but one is a bigger version of the other, or they might be neither. And those three cases have three names, and the names are the beginning of almost all of the geometry you will ever need.

And then there is one special kind of triangle, the one with a right angle, and for that one there is a formula so reliable that it has been used unchanged for more than two thousand years. And that formula is the Pythagorean theorem.

## Congruent: the same, exactly

And two shapes are **congruent** when one can be moved, turned or flipped onto the other so that they match exactly. And congruent shapes have identical lengths and identical angles, and the one transformation that changes them is scaling. And a scale factor of 1 means congruent, and that is the link between this section and the next.

And for triangles, you do not need to check all three sides and all three angles. And three tests are enough, and they have names. And **SSS**, side-side-side, says three equal sides give congruent triangles. And **SAS**, side-angle-side, says an equal side, an equal included angle and another equal side give congruent triangles. And **ASA**, angle-side-angle, says two equal angles and the included equal side give congruent triangles.

### Worked calculation: testing for congruence

And you have two triangles, and the first has sides of 5 cm, 6 cm and 7 cm, and the second has sides of 5 cm, 6 cm and 7 cm. And all three pairs of sides match, so the triangles are congruent by SSS.

And now a second pair, where the first has sides of 4 cm, 4 cm and 6 cm and the second has sides of 4 cm, 4 cm and 8 cm. And the third sides do not match, so the triangles are not congruent, and a sketch would show the first is squat and the second is stretched.

## Similar: the same shape, a different size

And two shapes are **similar** when one can be obtained from the other by scaling, possibly together with turning or flipping. And similar shapes have the same shape but not necessarily the same size, and their corresponding sides are in proportion while their corresponding angles are equal.

And for triangles the test is the easiest of all: if the angles match, the triangles are similar. And that is called the **AAA** criterion, and it works because once the three angles are fixed the shape is fixed, and only the size is left free.

And the ratio between the matching sides is called the **scale factor**, and it is the same for every pair of corresponding sides, and that consistency is exactly what lets you find an unknown length.

### Worked calculation: using similarity to find a length

And a small triangle sits inside a large one, with the smaller triangle sharing the top vertex, and the small triangle's base is 3 cm while the large triangle's base is 10 cm, and the small triangle's left side is 4 cm. And the two triangles have the same three angles, so they are similar, and the scale factor from small to large is 10 divided by 3, which is about 3.33. And so the large triangle's left side is 4 times 3.33, which is 13.3 cm.

$$
\frac{10}{3} = \frac{x}{4} \quad \Rightarrow \quad x = 4 \times \frac{10}{3} = 13.3 \text{ cm}
$$

## The Pythagorean theorem

And now the right triangle. And a **right triangle** has one angle of exactly 90 degrees, and the side opposite it, the longest one, is called the **hypotenuse**. And the Pythagorean theorem states that the area of the square on the hypotenuse equals the sum of the areas of the squares on the other two sides, which in symbols means that the square of the hypotenuse equals the sum of the squares of the other two sides.

$$
a^2 + b^2 = c^2
$$

And the theorem holds only for right triangles, and it is worth being clear about that, because a very common error is to apply it to any triangle you happen to have three sides for.

And the reason it says something about squares is geometric. And when you draw a square on each side of the right triangle, the two smaller squares together have exactly the same area as the big one, and rearranging the pieces proves it without any algebra at all. And the theorem appears in the surviving ancient Indian and Chinese texts, and it was proved in the formal deductive style by Euclid around 300 BC, and it has more known proofs today than any other theorem in mathematics.

### Worked calculation: finding the hypotenuse

And a right triangle has legs of 3 cm and 4 cm. And the hypotenuse is $c$, and $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, so $c = 5$ cm. And this triangle, with sides 3, 4 and 5, is the most famous triangle in mathematics, and it is the one the ancient Egyptians used to make their ropes for laying out buildings at right angles.

$$
c = \sqrt{3^2 + 4^2} = \sqrt{25} = 5 \text{ cm}
$$

### Worked calculation: finding a missing leg

And a right triangle has a hypotenuse of 13 cm and one leg of 5 cm. And the other leg is $b$, and $5^2 + b^2 = 13^2$, so $b^2 = 169 - 25 = 144$, and $b = 12$ cm. And the triple 5, 12 and 13 works just as well as 3, 4 and 5.

$$
b = \sqrt{13^2 - 5^2} = \sqrt{144} = 12 \text{ cm}
$$

## The Pythagorean triples

And the triangles whose sides are whole numbers are called **Pythagorean triples**, and they are the reason the theorem is so usable. And apart from the 3, 4, 5 family, the next ones are 5, 12, 13 and 8, 15, 17 and 7, 24, 25 and 20, 21, 29. And the smallest triple with no whole-number answer at all is the one with legs of 1 and 1, which gives a hypotenuse of the square root of 2, which is not a whole number at all, and that is the first appearance of an irrational number in the whole story.

## Your turn

**Two triangles have sides 3, 4, 5 and 6, 8, 10. Are they congruent, similar, or neither?** Similar, because all sides of one are twice the corresponding sides of the other, but not congruent because the sizes differ.

**A right triangle has legs of 6 cm and 8 cm. How long is the hypotenuse?** Ten centimeters, because $6^2 + 8^2 = 36 + 64 = 100$ and the square root of 100 is 10.

**Can a rhombus be a rectangle?** Only if it is a square, because a rhombus has equal sides and a rectangle has right angles, and having both means having both.

**Why does AAA work for similarity but not for congruence?** Similarity only fixes the shape, and the angles alone fix the shape, so the size can still differ. Congruence also fixes the size, and the angles alone do not.

**A ladder leans against a wall with its foot 2 m out and its top 5 m up. How long is the ladder?** Just over 5.4 meters, since the length is the square root of $2^2 + 5^2 = 29$.

## What to take away

Congruent means identical in size and shape, and SSS, SAS and ASA are enough to prove it for triangles. Similar means the same shape at a different scale, and equal angles are enough to prove it. And for right triangles only, the Pythagorean theorem says the square of the hypotenuse equals the sum of the squares of the other two sides, which turns a missing length into a square root.
