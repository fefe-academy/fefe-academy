---
title: "Cylinders and Cones: Surface and Volume"
level: 2
subject: maths
unit: "J"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Cans, pipes, party hats and ice cream cones. Roll out their walls, find their volumes, and see why two sheets of paper make two different tubes."
---
Take two sheets of paper, exactly the same. Roll the first one the long way, and the second one the short way. Now you've got two tubes: one's tall and thin, the other's short and fat. Which of them holds more popcorn? It's the same paper, so surely it must be the same. Fill them, and you'll see: the fat one wins by far.

## The cylinder

It's nothing but a prism with a round base:

$$
V = \pi r^2 h
$$

If you unroll the wall, you get a rectangle. It's as long as the circle around the base, $2\pi r$, and as high as the can:

$$
S = 2\pi r^2 + 2\pi r h
$$

![A cylinder beside its net: a rectangle with the sides 2 pi r and h, and two circles.](/figures/canunrolled.svg)

**Example 1.** A can has $r = 4$ cm and $h = 10$ cm. $V = 160\pi \approx 503$ cm³. $S = 32\pi + 80\pi = 112\pi \approx 352$ cm².

**Example 2. The paper tubes.** A sheet of 21 cm by 29.7 cm. Tall: the 21 cm go around, so $r = \frac{21}{2\pi} \approx 3.34$ cm and $V = \pi \cdot 3.34^2 \cdot 29.7 \approx 1042$ cm³. Fat: $r = \frac{29.7}{2\pi} \approx 4.73$ cm and $V = \pi \cdot 4.73^2 \cdot 21 \approx 1474$ cm³. That's 41% more. The radius is **squared**, and the height isn't.

**Example 3. A pipe.** An iron pipe's 2 m long, 5 cm in radius on the outside, and 4 cm on the inside. Volume of the iron: $\pi(25 - 16) \cdot 200 = 1800\pi \approx 5655$ cm³. With 7.87 g for each cm³, that's about 44.5 kg. Two people should carry it.

## The cone

It's a pyramid with a round base, so it's a third of the cylinder:

$$
V = \frac{\pi r^2 h}{3}
$$

The slant height $s$ goes from the edge to the tip, and $s^2 = h^2 + r^2$.

And the wall? Cut it open and lay it flat. You don't get a triangle. You get a **piece of a circle** with the radius $s$:

$$
A_{\text{wall}} = \pi r s
$$

![A cone with radius r, height h and slant height s. Beside it, its wall rolled out flat: a sector of a circle with the radius s and an arc of length 2 pi r.](/figures/coneunrolled.svg)

Where does that come from? The arc of the sector's as long as the circle at the bottom, $2\pi r$. A full circle with the radius $s$ would have $2\pi s$. So the sector is $\frac{2\pi r}{2\pi s} = \frac{r}{s}$ of the full circle, and its area's $\frac{r}{s} \cdot \pi s^2 = \pi r s$.

**Example 4.** A party hat has $r = 9$ cm and $h = 40$ cm. $s = \sqrt{1600 + 81} = 41$ cm. Cardboard: $\pi \cdot 9 \cdot 41 \approx 1159$ cm². And which angle do you have to cut out? $360° \cdot \frac{9}{41} \approx 79°$.

**Example 5.** A pile of sand has the shape of a cone. It's 3 m high, and it's 20 m around at the bottom. $r = \frac{20}{2\pi} \approx 3.18$ m. $V = \frac{\pi \cdot 3.18^2 \cdot 3}{3} \approx 31.8$ m³. A truck takes 8 m³, so it has to come four times.

**Example 6.** Half a circle with a radius of 10 cm is rolled up into a cone. How high is it? $s = 10$. The arc's $10\pi$, and that's the circle at the bottom: $2\pi r = 10\pi$, $r = 5$. So $h = \sqrt{100 - 25} \approx 8.66$ cm. From the side, it's an equilateral triangle, with 10, 10 and 10.

## Turning shapes

Glue a rectangle to a stick, and spin it: you'll see a cylinder. Spin a right triangle around one of its legs, and it's a cone. These are called **solids of revolution**. The side you spin it around matters.

**Example 7.** A right triangle with the legs 3 and 4. Around the 4: $r = 3$, $h = 4$, $V = 12\pi$. Around the 3: $r = 4$, $h = 3$, $V = 16\pi$. It's the same triangle. Again, whoever gets to be squared decides.

## Before you start to calculate

Three questions save you from most mistakes with these solids.

**Radius or diameter?** Somebody who measures a can measures right across it, so they get the diameter. The formulas want the radius. If you put in the diameter by mistake, your volume's four times too large.

**With or without a lid?** A can has two circles, a drinking glass has one, and a pipe has none. A party hat has no circle at all, since there's supposed to be a head in it. So "the surface" can mean different things, and you have to read what it's for.

**Which height?** With a cone, there's the height $h$ inside, and the slant height $s$ outside. The volume needs the inner one, and the cardboard needs the outer one. If you know two of $r$, $h$ and $s$, you get the third from Pythagoras.

**Example 8.** Someone wants to paint the outside of a round water tank without the bottom. It's 6 m across and 4 m high. The radius is 3 m. Wall: $2\pi \cdot 3 \cdot 4 = 24\pi$. Top: $9\pi$. Together $33\pi \approx 104$ m². One can of paint's enough for 12 m², so they need 9 cans.

## Your turn

**What does the wall of a cylinder look like when it's unrolled?** A rectangle with the sides 2πr and h.

**Which grows the volume of a can more, doubling r or doubling h?** Doubling r. That makes it four times as large, and doubling h only twice.

**What's the slant height of a cone with r = 5 and h = 12?** 13.

**What does the wall of a cone look like when it's laid flat?** A sector of a circle with the slant height as its radius.

**A cone and a can have the same base and height. How many cones fill the can?** Exactly three.

## What to take away

Cylinder: V = πr²h, wall 2πrh. Cone: V = πr²h/3, wall πrs, with s² = h² + r². The radius is squared, so it counts more than the height.
