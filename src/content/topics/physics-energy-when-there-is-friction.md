---
title: "Energy When There Is Friction"
level: 4
subject: physics
unit: "E"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Friction doesn't destroy energy, it collects a toll for each meter. Write one balance that includes slopes, springs, motors and rough floors."
---
A skateboarder drops from one side of a ramp and never reaches the same height on the other. On the next swing they go a little lower, and lower again, until they stop at the bottom. If energy is conserved, where has it gone? Touch the wheels. They are warm. The energy account always balances, but friction moves money from an account you can use to another that you can't.

## What is the complete balance?

Separate the work of the conservative forces, which is already in $U$, from all the rest:

$$
K_1 + U_1 + W_{\text{nc}} = K_2 + U_2
$$

$W_{\text{nc}}$ is the work of the non-conservative forces: friction, with a negative sign, and motors, ropes or hands, usually positive. If it is zero, you recover the conservation of mechanical energy.

For friction, $W_f = -f_k\,d$, where $d$ is the length of the **path**. The heat produced is $f_k d$.

**Don't count the weight twice.** If you put $mgh$ in $U$, don't add the work of the weight to $W_{\text{nc}}$.

## The slope and the spring

**Problem 1.** A block of 3 kg slides from rest down a slope of 30°, travels 2 m along it with $\mu_k = 0.2$, and then compresses a spring with $k = 600$ N/m on the slope itself. How much does it compress it?

![A block at the top of a slope, a rough stretch, and a spring at the lower end. The heights of the start and of the end are marked.](/figures/slope-spring.svg)

Let $x$ be the compression. From the start to the point where it stops, the block travels $2 + x$ along the slope and comes down $(2 + x)\sin 30°$. $K_1 = K_2 = 0$:

$$
mg(2 + x)\sin 30° - \mu_k mg\cos 30°(2 + x) = \frac{1}{2}kx^2
$$

$(14.7 - 5.09)(2 + x) = 300x^2$, or $300x^2 - 9.61x - 19.2 = 0$. So $x = \frac{9.61 + \sqrt{92.3 + 23{,}040}}{600} = 0.27$ m.

Two details separate a good answer from a wrong one: the $x$ in the height, and the $x$ in the friction.

### Does it bounce back to where it was?

No. Going up again it pays the toll once more. To find where it stops, write another balance with the new start: $\frac{1}{2}kx^2 = (14.7 + 5.09)D$, so $D = \frac{21.8}{19.8} = 1.10$ m from the point of greatest compression.

## Track with a rough patch

**Problem 2.** A car of 0.5 kg starts from rest at a height of 2 m on a smooth track. At the bottom there is a rough stretch of 1.5 m with $\mu_k = 0.35$, and then the track goes up again. (a) What height does it reach on the other side? (b) Where does it stop at last?

**(a)** $mgh_1 - \mu_k mgL = mgh_2$, so $h_2 = 2 - 0.35 \times 1.5 = 1.475$ m. The mass cancels.

**(b)** On each pass, it loses 0.525 m of height. $\frac{2}{0.525} = 3.81$ passes. It completes 3, and on the fourth it covers 0.81 of the stretch. The fourth pass goes from right to left, so it stops $0.81 \times 1.5 = 1.21$ m from the right end, 0.29 m from the left one. Directly: $d = \frac{h}{\mu_k} = 5.71$ m of rough floor in all, and $5.71 - 4.5 = 1.21$ m.

## With a motor

**Problem 3.** A car of 1,000 kg enters a hill at 90 km/h and leaves 300 m farther on, 15 m higher, at 72 km/h. The resistance is 500 N. What work does the engine do?

$$
\frac{1}{2} \times 1{,}000 \times 25^2 + W_m - 500 \times 300 = \frac{1}{2} \times 1{,}000 \times 20^2 + 1{,}000 \times 9.8 \times 15
$$

$312{,}500 + W_m - 150{,}000 = 200{,}000 + 147{,}000$, so $W_m = 184{,}500$ J.

## How much heat does it produce?

**Problem 4.** A child of 28 kg goes down a slide 3 m high and arrives at 4.5 m/s. Heat: $28 \times 9.8 \times 3 - \frac{1}{2} \times 28 \times 4.5^2 = 823 - 284 = 540$ J. 66% of the initial energy has turned into heat.

**Problem 5. The meteor.** A stone enters the atmosphere at 15 km/s. Each kilogram brings $\frac{1}{2} \times (15{,}000)^2 = 1.1 \times 10^8$ J. To melt and vaporize a kilogram of rock takes about $10^7$ J. There is plenty, and that is why most of them never reach the ground.

**Problem 6. Falling with air.** A parachutist of 80 kg jumps from 1,000 m and lands at 5 m/s. The final kinetic energy is 1,000 J and the initial potential energy 784,000 J. The air has taken 99.9%. At a constant speed, the potential energy goes directly to heat, without passing through $K$.

## Your turn

**What does $W_{\text{nc}}$ include in the energy balance?** The work of all the forces that have no potential energy, such as friction, motors, pushes and tensions that pull along the motion.

**Why must you not add the work of the weight if you use $mgh$?** It would be counted twice, because the change of $mgh$ already represents that work.

**What length do you use for the work of friction?** That of the real path, not the straight distance between the start and the end.

**A body falls at constant speed through the air. What happens to its potential energy?** It turns into heat in the air and the body, since the kinetic energy doesn't change.

**A block goes down a rough slope, bounces on a spring and goes up. Why doesn't it return to its starting height?** Friction takes mechanical energy on the way down and also on the way up.

## What to take away

Write the energy at the start, add the work of motors, subtract that of friction, and set it equal to the energy at the end. Include in the height and in the friction all the distance traveled, even the compression of a spring. The mechanical energy that is missing has become heat. If the body passes several times over the same rough stretch, divide the total energy by what it loses on each pass.
