---
title: "Why Faults Form at Certain Angles"
level: 5
subject: geology
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 1962, Denver started to have earthquakes for no apparent reason. The culprit was a well. Draw one circle, one line, and know when rock breaks and at what angle."
---
In the spring of 1962, the ground near Denver began to shake. There'd been no earthquakes there for 80 years, and now there were several every week, more than 700 within three years. In 1965, a local geologist, David Evans, put two curves next to each other. One showed the number of quakes per month. The other showed how much waste water was being pumped into a well 3.7 km deep, northeast of the city. They went up and down together. Nobody had hit anything or blown anything up. They'd only put water into a crack. Why's that enough to move a mountain?

## Pressing and sliding

On every surface in the rock, there are two stresses:

- **Normal stress $\sigma_n$**: it presses the two sides together.
- **Shear stress $\tau$**: it tries to move one side past the other.

Deep underground, there are three main directions in which it only presses. The strongest is $\sigma_1$, the weakest $\sigma_3$. For a plane whose normal makes an angle θ with $\sigma_1$:

**Example 1.** $\sigma_1 = 100$ MPa, $\sigma_3 = 20$ MPa, θ = 60°. $\sigma_n = 60+40\cdot\cos 120° = 40$ MPa and $\tau = 40\cdot\sin 120° = 34.6$ MPa.

## One circle for all planes

If you plot $\tau$ against $\sigma_n$ for every angle, you get a circle, **Mohr's circle**. Its center is at $\frac{\sigma_1+\sigma_3}{2}$, and its radius is $\frac{\sigma_1-\sigma_3}{2}$.

![Shear stress against normal stress. A half circle from sigma 3 to sigma 1, and a rising straight line above it. The circle grows until it touches the line: that's when the rock breaks.](/figures/mohr-circle.svg)

And when does it break? Rock has **cohesion** $c$, the glue, and friction. The harder you press, the more it holds:

That's a straight line. If the circle stays below it, nothing happens. If it touches it, the rock breaks, and at exactly that angle which belongs to the point of contact:

**Example 2.** φ = 30°: θ = 60°, so the fault makes an angle of **30°** with the direction of the strongest pressure. Not 45°, where the shear stress is greatest. There, it would be pressed together too firmly as well. The rock looks for the best compromise.

## Three cases, three kinds of faults

Nothing can push on the open surface of the Earth, so one of the three main directions is always nearly vertical. Ernest Anderson noticed in 1905 that only three cases are left:

| Vertical is | Name | Dip of the fault (φ = 30°) |
| --- | --- | --- |
| $\sigma_1$ (the weight is strongest) | normal fault, stretching | 60° |
| $\sigma_3$ (the weight is weakest) | reverse fault, squeezing | 30° |
| $\sigma_2$ | strike-slip fault | 90° |

![Three blocks with arrows. Normal fault at 60 degrees, reverse fault at 30 degrees and a vertical strike-slip fault.](/figures/three-faults.svg)

So from the dip, you can often guess what kind it is, before you've even looked for anything else.

**Example 3. Will it break?** $c = 15$ MPa, φ = 30°, $\sigma_3 = 30$ MPa. At what $\sigma_1$ does it fail? The circle touches the line if $\sigma_1 = \sigma_3\frac{1+\sin\varphi}{1-\sin\varphi} + 2c\,\frac{\cos\varphi}{1-\sin\varphi}$. With 30°: $\sigma_1 = 3\sigma_3 + 3.46c = 90+52 = 142$ MPa.

## What water does

Water in the pores pushes the two sides apart. It takes part of the load. What counts for friction is only the **effective stress**:

In the drawing, the whole circle slides to the left by $p$ without changing its size. The line stays where it is. At some point they touch.

![The same circle twice. With water pressure, it has moved to the left without changing its size, and now it touches the line.](/figures/pore-shift.svg)

**Example 4. Denver.** On an old fault, there's no more glue ($c = 0$), and its friction is $\tan\varphi = 0.6$. Say $\sigma_n = 70$ MPa, $\tau = 20$ MPa, and the water pressure is $p = 27$ MPa. It can hold $0.6\cdot(70-27) = 25.8$ MPa, so it doesn't move. Now 12 MPa are added by pumping: $0.6\cdot(70-39) = 18.6$. That's less than 20. It slips.

**Example 5. How much is too much?** It starts when $0.6(70-p) = 20$, so $p = 70-33.3 = 36.7$ MPa. That's 9.7 MPa more than before. The quakes would stop as soon as the pressure's back below that. In Denver, pumping ended in February 1966. But the water kept spreading on its own, and the largest quakes came a year and a half later.

## Your turn

**What two stresses act on a plane?** Normal stress, which presses, and shear stress, which tries to slide.

**What's the radius of Mohr's circle?** Half the difference between the largest and the smallest stress.

**At what angle to the strongest pressure do faults form if φ = 30°?** At 30°.

**How steep are normal and reverse faults on average?** Normal faults about 60°, reverse faults about 30°.

**Why does water under pressure trigger quakes?** It pushes the two sides apart, so there's less friction.

## What to take away

On every plane, there's a normal stress and a shear stress. All of them together make Mohr's circle, with radius (σ₁ − σ₃)/2. When it touches the line τ = c + σₙ tan φ, the rock breaks, at 45° − φ/2 to σ₁. That makes normal faults steep (60°), reverse faults flat (30°) and strike-slip faults vertical. Pore water shifts the circle to the left, and so it can trigger quakes.
