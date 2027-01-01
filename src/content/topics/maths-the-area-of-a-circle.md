---
title: "The Area of a Circle"
level: 1
subject: maths
unit: "O"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Cut a pizza into many thin slices, lay them side by side, and suddenly you're looking at a rectangle. That's where pi times r squared comes from, and why big pizzas are a bargain."
---
How many squares fit into a circle? That sounds like a bad joke. Squares have corners, and circles don't have any. But people needed to know it. An Egyptian scribe wrote down a recipe more than 3,500 years ago: take away a ninth of the diameter, and square the rest. It's wrong by less than one percent, and nobody knows how he found it. You'll get to know a better way, and it begins with a pizza.

## Why is it pi times r squared?

Cut a circle into many equal slices. Lay them side by side, one with its tip up, the next one with its tip down.

![A circle cut into 16 slices. Next to it, the slices lie side by side with their tips up and down, and form almost a rectangle with the height r and the width pi times r.](/figures/circlerect.svg)

It looks almost like a parallelogram, with a slightly bumpy edge. The more slices you take, the smoother it gets, and in the end it's a rectangle. Its height is the radius, $r$. Its width is **half** of the circumference, because half of the crust is at the top and the other half at the bottom: $\pi r$. So the area is

$$
 A = \pi r \cdot r = \pi r^2 
$$

And now look back. For a regular polygon, it was half of the perimeter times the apothem. For a circle, it's half of the circumference times the radius. It's the same formula.

## How do you use it?

**Example 1.** Radius 5 cm: $A = 3.14 \times 5^2 = 3.14 \times 25 = 78.5$ cm². Square first, and then multiply by π.

**Example 2.** A round table has a diameter of 1.2 m. The radius is 0.6 m, so $A = 3.1416 \times 0.36 \approx 1.13$ m². Don't put the diameter into the formula! That would be four times too much.

**Example 3.** Backward: a sprinkler is to water 50 m². What radius does it need? $r^2 = 50 \div 3.1416 \approx 15.9$, so $r \approx 3.99$ m.

**Example 4.** You know the circumference, 20 m, and need the area. First the radius: $20 \div (2 \times 3.1416) \approx 3.18$ m. Then the area: $3.1416 \times 3.183^2 \approx 31.8$ m².

With 20 m of fence, a square would give you only $5 \times 5 = 25$ m². No shape with the same length around it holds more than a circle. That's why soap bubbles are round, and why many old cities had round walls.

## What happens if the radius is doubled?

The area isn't doubled. It's **four** times as big, because the radius is squared.

**Example 5.** A pizza with a diameter of 24 cm costs \$8, one with 36 cm costs \$14. Which one's the better deal? The radii are 12 cm and 18 cm, and the areas are $144\pi$ and $324\pi$. The large one is 2.25 times as big, but it only costs 1.75 times as much. Take the large one, and a friend.

**Example 6.** Two small pizzas of 24 cm, or one of 36 cm? The two have $288\pi$ together, which is less than $324\pi$. One large pizza beats two small ones.

## What about slices and rings?

A slice is called a **sector**. Its share is the same as the share of its angle.

$$
 A = \pi r^2 \cdot \frac{\alpha}{360°} 
$$

**Example 7.** A windshield wiper is 50 cm long and sweeps an angle of 120°. It cleans $3.1416 \times 2{,}500 \times \frac{1}{3} \approx 2{,}618$ cm². If the rubber only starts 10 cm away from the pivot, then you have to take away the small sector: $3.1416 \times 100 \div 3 \approx 105$ cm².

A **ring** is a large circle minus a small one.

$$
 A = \pi R^2 - \pi r^2 = \pi (R^2 - r^2) 
$$

**Example 8.** Around a round pond with a radius of 4 m, there's a path that's 1 m wide. $A = 3.1416 \times (25 - 16) \approx 28.3$ m². It's **not** $\pi \times 1^2$. The path is much bigger than a circle with a radius of 1 m.

**Example 9.** *The crust.* A pizza has a radius of 15 cm, and the crust is 2 cm wide. What share of the pizza is crust? $\frac{225 - 169}{225} \approx 0.249$. So a quarter of your pizza is crust, although it's only 2 cm wide.

**Example 10.** The Egyptian recipe for a diameter of 9: take away a ninth, which leaves 8, and $8^2 = 64$. The true area is $3.1416 \times 4.5^2 \approx 63.6$. Not bad at all for the year 1550 BCE.

## Your turn

**What's the area of a circle with a radius of 3 m?** It's π times 9, about 28.3 m².

**The diameter is 20 cm. Which number do you have to square?** The radius, 10 cm. The area is about 314 cm².

**What happens to the area if the radius becomes three times as long?** It becomes nine times as big, because the radius is squared.

**How do you find the area of a ring?** Subtract the area of the inner circle from the area of the outer one.

**Why does a rectangle appear when you lay the slices side by side?** Its height is the radius and its width is half of the circumference, so its area is πr times r.

## What to take away

The area of a circle is π times the radius squared. If you know the diameter, halve it first. A sector is the same fraction of the circle as its angle is of 360°, and a ring is the difference of two circles. Twice the radius means four times the area.
