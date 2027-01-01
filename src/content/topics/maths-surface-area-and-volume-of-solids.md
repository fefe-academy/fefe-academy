---
title: "Surface Area and Volume of Solids"
level: 2
subject: maths
unit: "J"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Unfold a solid to find its surface, and stack its layers to find its volume. Prisms, pyramids, cylinders, cones and spheres all give in to those two ideas."
---
A soda can holds 330 mL. How much aluminum does it need, and would a wider, shorter can need less? The first question is about the **volume**, the space inside. The second is about the **surface area**, the skin that covers it. Food companies ask both every day, because they sell the inside and pay for the outside.

## How do you find a volume?

Think of layers. A pile of equal sheets of paper has the area of one sheet times the height of the pile. That works for every solid with the same cross-section all the way up, such as a **prism** or a **cylinder**:

$$
V = A_{\text{base}} \times h
$$

For a cylinder the base is a circle, so $V = \pi r^2 h$. If you push the pile sideways so that it leans, the volume doesn't change, because the sheets are the same. That observation is called **Cavalieri's principle**.

**Pyramids and cones** end in a point. They take up exactly a third of the prism or cylinder with the same base and height. You can check it by filling a cone with water and pouring it into the cylinder. It fits three times.

$$
V = \frac{1}{3} A_{\text{base}} \times h
$$

**The sphere** has a volume of $\frac{4}{3}\pi r^3$. Archimedes discovered that it fills two thirds of the cylinder that wraps it tightly. He was so proud of it that he asked for the drawing to be carved on his tomb.

## How do you find a surface area?

Unfold the solid until it lies flat. The drawing you get is its **net**, and you add the areas of its pieces.

- **Cylinder.** Two circles and a rectangle. When you unroll the side, its width is the circumference of the base: $A = 2\pi r^2 + 2\pi r h$.
- **Cone.** A circle and a sector. The side has an area of $\pi r s$, where $s$ is the **slant height**, measured along the surface from the tip to the edge: $A = \pi r^2 + \pi r s$.
- **Pyramid.** The base and its triangles. The height of each triangle also runs along the surface.
- **Sphere.** $A = 4\pi r^2$, exactly four times the circle you see when you look at it.

### Which height should you use?

The volume uses the vertical height $h$, and the surface uses the slant height $s$. They are linked by the Pythagorean theorem. In a cone with $r = 5$ cm and $h = 12$ cm, $s = \sqrt{25 + 144} = 13$ cm. Its volume is $\frac{1}{3}\pi \times 25 \times 12 = 314$ cm³ and its total surface is $\pi \times 25 + \pi \times 5 \times 13 = 283$ cm².

## How do you work with the soda can?

A can with a radius of 3.3 cm holds 330 cm³. Its height is $\frac{330}{\pi \times 3.3^2} = 9.65$ cm. The aluminum measures $2\pi \times 3.3^2 + 2\pi \times 3.3 \times 9.65 = 268$ cm².

Try a wider can with a radius of 3.75 cm. The height becomes 7.47 cm, and the surface becomes 264 cm². It is the smallest possible, and that can is as tall as it is wide. Real cans are taller, because they fit your hand better, and their tops are thicker than their sides.

## How do you deal with solids made of several parts?

Split them up. A silo is a cylinder with a radius of 3 m and a height of 10 m, with half a sphere on top. Its volume is

$$
\pi \times 9 \times 10 + \frac{1}{2} \times \frac{4}{3}\pi \times 27 = 90\pi + 18\pi = 108\pi = 339 \text{ m}^3
$$

For the surface, count only what you can touch. The circle where the two parts meet is hidden inside. Without the floor, the outside measures $2\pi \times 3 \times 10 + 2\pi \times 9 = 78\pi = 245$ m².

### What if you cut the tip off a cone?

A bucket is a cone without its tip, called a **frustum**. Complete the cone and subtract the part you added. If the radii are 15 cm and 10 cm and the height is 24 cm, similar triangles tell you that the full cone is 72 cm high and the missing one is 48. The volume is $\frac{\pi}{3}(15^2 \times 72 - 10^2 \times 48) = 11{,}938$ cm³, almost 12 liters.

## How do units of volume work?

One liter is a cube with an edge of 10 cm, so $1 \text{ L} = 1{,}000 \text{ cm}^3$, and 1 mL is 1 cm³. A cubic meter holds 1,000 liters. When a length is multiplied by 10, the volume is multiplied by $10^3 = 1{,}000$. Convert the lengths before you multiply, and the problem disappears.

## Your turn

**Why is the volume of a leaning cylinder the same as that of a straight one with the same base and height?** Both are piles of the same thin layers, and sliding the layers sideways doesn't change how much space they take up.

**How many cones of ice cream fill a cylinder with the same base and height?** Exactly three, because the cone has a third of the volume of the cylinder.

**What is the difference between the height and the slant height of a cone?** The height goes straight from the tip to the center of the base and is used for the volume. The slant height runs along the surface to the edge and is used for the area.

**If you double the radius of a ball, what happens to its surface and its volume?** The surface becomes 4 times as large and the volume 8 times as large, because they depend on the square and on the cube of the radius.

**How many liters does a cube with an edge of 50 cm hold?** Its volume is $50^3 = 125{,}000$ cm³, and each liter is 1,000 cm³. It holds 125 liters.

## What to take away

Prisms and cylinders have a volume of base times height, pyramids and cones have a third of that, and a sphere has $\frac{4}{3}\pi r^3$. For the surface, unfold the solid and add the pieces, using the slant height for cones and pyramids. Split compound solids into parts, and don't count the faces that are hidden where the parts meet.
