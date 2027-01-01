---
title: "Problems with the Pythagorean Theorem"
level: 1
subject: maths
unit: "P"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Ladders, screens, boxes and shortcuts across a park all hide a right triangle. Learn to find it, draw it and let the theorem do the rest."
---
You are at one corner of a rectangular park, 300 m long and 400 m wide, and you want to reach the opposite corner. Walking along the edges takes 700 m. How much do you save if you cross the grass? The path across is the longest side of a right triangle, and the Pythagorean theorem gives its length.

$$
a^2 + b^2 = c^2
$$

The two sides that form the right angle, $a$ and $b$, are the **legs**. The side opposite the right angle, $c$, is the **hypotenuse**, and it is always the longest. In the park:

$$
c = \sqrt{300^2 + 400^2} = \sqrt{250{,}000} = 500 \text{ m}
$$

You save 200 m.

## How do you set up a problem?

1. Draw the situation, even if the drawing is ugly.
2. Look for a right angle: a wall and the floor, a mast and the deck, the sides of a rectangle, the height of a triangle.
3. Decide whether the length you want is the hypotenuse or a leg.
4. Write the theorem, and check that the hypotenuse is the longest side.

The third step decides everything. For the hypotenuse you add the squares. For a leg you subtract them:

$$
c = \sqrt{a^2 + b^2} \qquad\qquad a = \sqrt{c^2 - b^2}
$$

## How high does the ladder reach?

A ladder 6.5 m long leans against a wall, with its foot 2.5 m from the wall. The ladder is the hypotenuse, since it faces the right angle between the wall and the ground. You are looking for a leg:

$$
h = \sqrt{6.5^2 - 2.5^2} = \sqrt{42.25 - 6.25} = \sqrt{36} = 6 \text{ m}
$$

### What happens if the foot slips?

The foot slides 1.4 m farther away, to 3.9 m. Now $h = \sqrt{42.25 - 15.21} = \sqrt{27.04} = 5.2$ m. The top has come down only 0.8 m. The two ends of the ladder don't move by the same amount.

## How do you find a height that splits a triangle?

An isosceles triangle has equal sides of 13 cm and a base of 10 cm. To find its area you need the height, and it isn't given. Draw it. It falls in the middle of the base and creates two right triangles, each with a hypotenuse of 13 cm and a leg of 5 cm.

$$
h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12 \text{ cm} \qquad A = \frac{10 \times 12}{2} = 60 \text{ cm}^2
$$

The same method works for an equilateral triangle with a side $l$. Half of the base is $\frac{l}{2}$, and the height comes out as $\frac{\sqrt{3}}{2}\,l$, about 87% of the side.

## Does the theorem work in three dimensions?

Use it twice. What is the longest stick that fits inside a box of 30 by 40 by 120 cm?

The diagonal of the bottom is $\sqrt{30^2 + 40^2} = 50$ cm. That diagonal and the height of the box form another right triangle, and its hypotenuse goes from one corner to the opposite one through the inside:

$$
\sqrt{50^2 + 120^2} = 130 \text{ cm}
$$

In one step, the diagonal of a box is $\sqrt{a^2 + b^2 + c^2}$.

## How do you know whether a corner is square?

Turn the theorem around. If the sides of a triangle satisfy $a^2 + b^2 = c^2$, the angle opposite $c$ is a right angle. Builders use this. They measure 3 m along one wall and 4 m along the other. If the distance between the two marks is exactly 5 m, the corner is square.

Whole numbers that fit the theorem are called **Pythagorean triples**. The best known are 3-4-5, 5-12-13, 8-15-17 and 7-24-25, along with all their multiples, such as 6-8-10. Recognizing one can save you a square root.

If $c^2$ is larger than $a^2 + b^2$, the triangle has an obtuse angle. If it is smaller, all the angles are acute.

## What does 55 inches mean for a screen?

Screens are measured along the diagonal, and an inch is 2.54 cm. A 55 inch screen has a diagonal of 139.7 cm. Its width and height are in the ratio $16 : 9$, so call them $16x$ and $9x$:

$$
(16x)^2 + (9x)^2 = 337x^2 = 139.7^2 \quad \Rightarrow \quad x = \frac{139.7}{\sqrt{337}} = 7.61 \text{ cm}
$$

The screen is $16 \times 7.61 = 122$ cm wide and 68.5 cm high.

## Your turn

**How do you know which side of a right triangle is the hypotenuse?** It is the side opposite the right angle, the only one that doesn't touch it. It is also always the longest of the three.

**A right triangle has a hypotenuse of 17 cm and a leg of 8 cm. How long is the other leg?** Subtract the squares: $\sqrt{289 - 64} = \sqrt{225} = 15$ cm. You subtract because the unknown side is a leg.

**Is a triangle with sides of 9, 12 and 16 cm a right triangle?** Its shorter sides give $81 + 144 = 225$, while $16^2 = 256$. The two are different, so it has no right angle. With 15 cm instead of 16, it would have one.

**How do you find the diagonal of a box?** Find the diagonal of the base first. Then use it as a leg together with the height. The result is the square root of the sum of the squares of the three edges.

**Why does the height of an isosceles triangle cut the base in half?** The two sides are equal and the height is the same for both halves, so the theorem gives the same length for the two pieces of the base.

## What to take away

Look for the right angle and draw the triangle. Add the squares to find the hypotenuse, and subtract them to find a leg. A height, a diagonal or a second triangle often brings the right angle that seems to be missing. If the sides of a triangle satisfy the theorem, it has a right angle.
