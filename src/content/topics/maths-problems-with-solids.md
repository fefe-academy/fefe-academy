---
title: "Problems with Solids"
level: 1
subject: maths
unit: "Q"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A silo, a sharpened pencil, a pool and a wooden toy. Real things are put together from simple solids. Learn to take them apart, and to ask first whether you need the surface or the volume."
---
Somebody asks you how much paint a silo needs, and how much grain it holds. Those are two completely different questions about the same thing. For the paint, you need a **surface**. For the grain, you need a **volume**. Before you write down a single number, decide which one it is. After that, it's the same game as with flat shapes: take it apart, look at each piece, and put the numbers back together.

## How do you go about it?

1. **Surface or volume?** Paint, paper, sheet metal, cloth: surface. Water, sand, mass, price per kilo: volume.
2. **Which solids** is it made of? Make a sketch, and write all lengths on it.
3. **Same units.** Change everything into cm or into m before you begin.
4. Calculate each piece. Leave π in until the end.
5. **Does it make sense?** Compare with something that you know.

| Solid | Lateral area | Volume |
| --- | --- | --- |
| prism | $P h$ | $B h$ |
| cylinder | $2\pi r h$ | $\pi r^2 h$ |
| pyramid | $\frac{P \ell}{2}$ | $\frac{B h}{3}$ |
| cone | $\pi r \ell$ | $\frac{\pi r^2 h}{3}$ |
| sphere | $4\pi r^2$ | $\frac{4}{3}\pi r^3$ |

## Can you put them together?

![A silo made of a cylinder with a radius of 3 meters and a height of 10 meters, with a cone of 4 meters in height on top. Beside it, the pieces are drawn separately with their formulas.](/figures/silo.svg)

**Example 1.** *The silo.* A cylinder with $r = 3$ m and $h = 10$ m, with a cone on top that's 4 m high. **Grain:** $\pi \times 9 \times 10 + \frac{\pi \times 9 \times 4}{3} = 90\pi + 12\pi = 102\pi \approx 320$ m³.

**Paint:** the cylinder's side is $2\pi \times 3 \times 10 = 60\pi$. The cone's slant height is $\sqrt{9 + 16} = 5$ m, so its surface is $\pi \times 3 \times 5 = 15\pi$. Together, $75\pi \approx 236$ m². The circle between the two parts doesn't count. Nobody can paint it, because it's inside.

That's the most common mistake with surfaces. Where two pieces are glued together, both faces **disappear**. With volumes, you simply add.

**Example 2.** *A wooden toy* is a half sphere with a cone on top, both with a radius of 3 cm, and the cone is 4 cm high. Surface: $2\pi \times 9 + \pi \times 3 \times 5 = 33\pi \approx 103.7$ cm². Volume: $\frac{2}{3}\pi \times 27 + \frac{\pi \times 9 \times 4}{3} = 18\pi + 12\pi = 30\pi \approx 94.2$ cm³.

## And if something's missing?

**Example 3.** *A nut* for a screw is a hexagonal prism with a side of 1 cm and a height of 0.8 cm. It has a round hole with a diameter of 1 cm. Hexagon: 2.598 cm². Hole: 0.785 cm². $V = (2.598 - 0.785) \times 0.8 \approx 1.45$ cm³. Made of steel, with 7.85 g/cm³, it has a mass of 11.4 g.

**Example 4.** *Out of a cube* with an edge of 10 cm, the largest possible cone is turned on a lathe. How much wood is lost? $r = 5$ cm, $h = 10$ cm: $\frac{\pi \times 25 \times 10}{3} \approx 261.8$ cm³. So 738 cm³ of the 1,000 cm³ are shavings, 74%.

## What happens when something is put into water?

**Example 5.** A cylindrical glass has a radius of 4 cm, and there's water in it up to 9 cm. You drop in 5 marbles, each with a radius of 1.2 cm. By how much does the water rise? Marbles: $5 \times \frac{4}{3}\pi \times 1.728 \approx 36.2$ cm³. The water rises by $36.2 \div (3.1416 \times 16) \approx 0.72$ cm.

**Example 6.** *The crow and the jar.* In an old fable, a thirsty crow throws stones into a jar until the water comes up to the rim. The jar has a cross section of 50 cm², and the water's 6 cm too low. The crow needs $50 \times 6 = 300$ cm³ of stones. With 20 cm³ each, that's 15 stones. In 2014, researchers gave real New Caledonian crows such tubes of water. They did it, and they even chose stones that sink over pieces of foam that float.

## How do you save material?

**Example 7.** A can should hold half a liter. Which shape needs the least sheet metal? Try it out. For each radius, $h = \frac{500}{\pi r^2}$.

| $r$ (cm) | $h$ (cm) | Surface (cm²) |
| --- | --- | --- |
| 3 | 17.7 | 390 |
| 4 | 9.9 | 351 |
| 4.3 | 8.6 | 349 |
| 5 | 6.4 | 357 |
| 6 | 4.4 | 393 |

The best can is exactly as high as it's wide. So why are soda cans taller than that? They have to fit into a hand. Sometimes it isn't the mathematics that decides.

**Example 8.** *Three times as large.* A model of a statue is 30 cm high, weighs 2 kg, and needs 0.1 L of paint. The real one will be 3 m high, out of the same material. All lengths are multiplied by 10. Paint: $10^2 \times 0.1 = 10$ L. Mass: $10^3 \times 2 = 2{,}000$ kg. So its feet have to carry 1,000 times as much, on an area that's only 100 times as large. That's why large statues, large animals and large buildings need much thicker legs.

## Your turn

**When do you need the surface, and when the volume?** For paint, paper or sheet metal it's the surface. For contents and mass it's the volume.

**Two solids are glued together. What happens to the faces in between?** They disappear from the surface, both of them. The volumes are simply added.

**A stone makes the water rise by 3 cm in a glass with a base of 40 cm². How big is the stone?** It's 120 cm³, because it pushes away exactly its own volume.

**All lengths of a solid are doubled. What happens to its mass?** It's multiplied by 8, because mass goes with the volume.

**Which can with a given volume needs the least metal?** The one that's exactly as high as it's wide.

## What to take away

Decide first whether you need a surface or a volume. Take the thing apart into simple solids, use the same units, and leave π in until the end. Glued faces don't belong to the surface. If all lengths grow by k, surfaces grow by k squared and volumes and masses by k cubed.
