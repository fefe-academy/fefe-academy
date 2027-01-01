---
title: "Drag and Terminal Velocity"
level: 4
subject: physics
unit: "B"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Air pushes back harder the faster you go. Sooner or later its push equals your weight, and from then on you fall without getting any faster."
---
On October 14, 2012, Felix Baumgartner stepped out of a capsule 39 kilometers above New Mexico. After 50 seconds he was falling at 1,357 km/h, faster than sound. And then something odd happened. He was still falling, nothing was holding him, his parachute was closed, and he got **slower**. By the time he pulled the cord, he was doing about 200 km/h, like any other skydiver. Who had put on the brakes?

## A force that depends on the speed

All the forces you've worked with so far were constant, or depended on the position. The resistance of a fluid is another kind: it depends on how fast you move through it. For large, fast things in air, such as cars, balls or people, it grows with the square of the speed:

$$
F_d = \tfrac{1}{2}\,\rho\,C_d\,A\,v^2
$$

Here $\rho$ is the density of the fluid, 1.2 kg/m³ for air at sea level. $A$ is the area that the body shows to the wind, and the drag coefficient $C_d$ depends on the shape. The square makes sense. At twice the speed you hit twice as much air per second, and you have to throw each bit of it aside twice as fast.

Very small things live in another world. For a droplet of fog or a grain of pollen, the air is like honey, and the drag is proportional to the speed itself: $F_d = 6\pi\eta r v$, which is Stokes' law.

**Example 1.** A car with $A = 2.2$ m² and $C_d = 0.30$ drives at 25 m/s. Drag: $\frac{1}{2} \times 1.2 \times 0.30 \times 2.2 \times 25^2 = 248$ N. To keep going, the engine has to deliver $P = F_d\,v = 6.2$ kW against the air. At 50 m/s the drag is four times as large, and the power **eight** times: 50 kW. That's why driving fast is so expensive.

## The fall, stage by stage

Only two forces act on a skydiver: the weight down and the drag up. With the positive direction pointing down, Newton's second law says

$$
mg - \tfrac{1}{2}\rho C_dAv^2 = ma
$$

- At the start $v = 0$, there's no drag, and $a = g$.
- As the speed grows, so does the drag. The acceleration shrinks, although the body keeps getting faster.
- At some speed the two forces are equal. Then $a = 0$ and the speed doesn't change anymore.

That speed is the **terminal velocity**:

$$
v_t = \sqrt{\frac{2mg}{\rho\,C_d\,A}}
$$

![Three skydivers at different moments. The weight arrow is always the same. The drag arrow is missing at first, then half as long as the weight and finally equal to it, and a graph shows the speed leveling off.](/figures/drag-fall.svg)

**Example 2.** A skydiver with equipment has a mass of 80 kg. Lying flat, $A = 0.70$ m² and $C_d = 1.0$:

$$
v_t = \sqrt{\frac{2 \times 80 \times 9.8}{1.2 \times 1.0 \times 0.70}} = 43 \text{ m/s} = 155 \text{ km/h}
$$

Diving head first, $A = 0.25$ m² and $C_d = 0.7$, it's 86 m/s. With the parachute open, $A = 45$ m² and $C_d = 1.4$, it's 4.6 m/s. That's like jumping off a wall one meter high, and the knees can take it.

Now Baumgartner makes sense. At 39 km, the density of the air is only about 0.3% of what it is at sea level, so his terminal velocity up there was enormous. As he came down into thicker air, $v_t$ kept getting smaller, and the air slowed him down to it.

## Who falls faster, the mouse or the horse?

Compare two bodies of the same shape and the same material, one of them ten times as long. Its area is $10^2 = 100$ times as large, but its mass is $10^3 = 1{,}000$ times. So $\frac{m}{A}$ is ten times as large, and $v_t$ is $\sqrt{10} = 3.2$ times.

Small things fall slowly. An ant that drops from a skyscraper lands and walks away. A mouse shakes itself. For a person it's deadly. And with this, Aristotle's old idea that heavy things fall faster has a grain of truth in it. In air, they often do.

## How long does it take to get there?

If you solve the equation with calculus, the speed is $v = v_t\tanh\left(\frac{gt}{v_t}\right)$. You don't need to remember it. What helps is the **characteristic time** $\tau = \frac{v_t}{g}$. After $\tau$, the body has reached 76% of its terminal velocity, and after $2\tau$, 96%.

**Example 3.** For the skydiver $\tau = \frac{43}{9.8} = 4.4$ s. After about 9 s they fall practically at constant speed. For a raindrop with $v_t = 8$ m/s, it's less than a second. Without the air, a drop from a cloud at 1,500 m would arrive at 170 m/s, like a bullet. So be grateful for the drag every time it rains.

For a dense ball thrown a few meters, on the other hand, the drag is a hundredth of its weight, and you can leave it out with a clear conscience. Before you do, compare the two forces.

## Your turn

**By what factor does the drag grow if the speed is tripled?** By nine, because it goes with the square. The power needed grows by 27.

**What's the acceleration of a body that falls at its terminal velocity?** Zero. The drag and the weight cancel.

**A skydiver opens the parachute. Which way does the acceleration point at that moment?** Upward. The drag is now much larger than the weight, so they slow down until they reach the new, smaller terminal velocity.

**Two balls have the same size. One is made of steel and the other of cork. Which has the larger terminal velocity?** The steel one. It needs a higher speed for the drag to equal its larger weight.

**Why may you leave out the drag when you throw a stone a few meters?** At such speeds it's much smaller than the weight. You can check by calculating both.

## What to take away

For large bodies in air, the drag grows with the square of the speed: $F_d = \frac{1}{2}\rho C_dAv^2$. A falling body speeds up with a smaller and smaller acceleration until the drag equals its weight, and then it falls at its terminal velocity. A larger mass raises that speed, and a larger area or denser air lowers it.
