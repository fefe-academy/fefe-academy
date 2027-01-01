---
title: "Springs and Hooke's Law"
level: 4
subject: physics
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Stretch a spring twice as much and it pulls twice as hard. Measure forces with it, combine several and find the energy they hide."
---
In 1676 Robert Hooke published an anagram in Latin so that nobody could steal his discovery: *ceiiinosssttuv*. Two years later he explained it: *ut tensio, sic vis*, "as the extension, so the force". Twice the stretch, twice the force. It is one of the simplest laws in physics. It works for springs, and also for bridges, bones and the bonds between atoms, as long as you don't stretch them too much.

## What does Hooke's law say?

$$
F_s = -k\,x
$$

Here $x$ is the **change** in length with respect to the natural length $\ell_0$, not the length itself. $k$ is the **spring constant**, in N/m. A stiff spring has a large $k$. The minus sign says that the force always points back toward the natural length. If you only need its size, use $F = kx$.

**Problem 1.** A spring measures 15 cm. With 200 g hanging it measures 19 cm. Find $k$. What will it measure with 350 g?

$x = 0.04$ m, $F = 0.2 \times 9.8 = 1.96$ N, so $k = \frac{1.96}{0.04} = 49$ N/m. With 350 g: $x = \frac{3.43}{49} = 0.07$ m, and it measures 22 cm.

### What if they give you two loads and not the natural length?

**Problem 2.** A spring measures 24 cm with 3 N and 30 cm with 7.5 N. Subtract: 4.5 N more stretch it 6 cm more. $k = \frac{4.5}{0.06} = 75$ N/m. With 3 N it is stretched by $\frac{3}{75} = 4$ cm, so $\ell_0 = 20$ cm.

In a graph of force against length, $k$ is the slope, and the point where the line meets the axis of lengths is $\ell_0$. A **dynamometer** is just a spring with a scale painted beside it.

## Where does the law stop?

Every spring has an **elastic limit**. Below it, the spring returns to its natural length. Above it, it stays deformed, and the law no longer works. A paper clip that you bend a little returns, and if you bend it a lot, it doesn't.

![A graph of force against stretch. It is a straight line up to the elastic limit, and then it curves until the spring breaks.](/figures/hooke.svg)

## How do springs combine?

**Side by side (parallel):** both stretch the same and share the force: $k = k_1 + k_2$. The set is stiffer.

**One after another (series):** both bear the same force and the stretches are added: $\frac{1}{k} = \frac{1}{k_1} + \frac{1}{k_2}$. The set is softer.

**Problem 3.** Two springs of 100 N/m hold a block of 3 kg. Side by side: $k = 200$, and $x = \frac{29.4}{200} = 14.7$ cm. One after another: $k = 50$, and $x = 58.8$ cm, four times as much.

A consequence: if you cut a spring in half, each half has **twice** the constant. Half the length stretches half as much with the same force.

## How do you use it in dynamics?

A spring is one more force in the diagram.

**Problem 4. On a slope.** A block of 2 kg rests on a slope of 30° without friction, held from above by a spring with $k = 140$ N/m. $kx = mg\sin 30° = 9.8$ N, so $x = 7$ cm.

**Problem 5. In an elevator.** A mass of 0.5 kg hangs from a spring with $k = 100$ N/m in an elevator that accelerates upward at 2 m/s². $kx - mg = ma$: $x = \frac{0.5 \times 11.8}{100} = 5.9$ cm. At rest it was 4.9 cm. You can measure the acceleration of the elevator with a ruler.

**Problem 6. Spinning.** A mass of 0.3 kg turns on a table without friction, tied to the center by a spring with $\ell_0 = 20$ cm and $k = 60$ N/m, at 2 turns per second. How much does the spring stretch?

The spring gives the centripetal force, and the radius is $\ell_0 + x$:

$$
kx = m\omega^2(\ell_0 + x) \quad \Rightarrow \quad x = \frac{m\omega^2\ell_0}{k - m\omega^2}
$$

$\omega = 4\pi$, $m\omega^2 = 47.4$ N/m. $x = \frac{47.4 \times 0.2}{12.6} = 0.75$ m. It becomes almost five times as long! And if $m\omega^2$ reaches $k$, at 2.25 turns per second, no stretch is enough, and the spring breaks.

## How much energy does it store?

The force grows from 0 to $kx$, so the work is the area of a triangle:

$$
U_s = \frac{1}{2}kx^2
$$

With twice the stretch, four times the energy.

**Problem 7. Slowly or suddenly?** You hang a mass from a spring and lower it gently with your hand. It stops at $x = \frac{mg}{k}$. If you **let it go** from the natural length, it falls farther. With energy, $mgx = \frac{1}{2}kx^2$ gives $x = \frac{2mg}{k}$, exactly **twice** as much. Then it bounces up and down around the equilibrium point. That is where oscillations begin.

## Your turn

**What does $x$ mean in Hooke's law?** The change in length of the spring with respect to its natural length, whether it is stretched or compressed.

**A spring with $k = 80$ N/m is cut in half. What is the constant of each half?** 160 N/m. Each half stretches half as much with the same force, so it is twice as stiff.

**How can you find $k$ with two different loads if you don't know the natural length?** Divide the difference of the forces by the difference of the lengths. The natural length isn't needed.

**What happens if you go past the elastic limit?** The spring stays deformed when you remove the load, and the force is no longer proportional to the stretch.

**A mass is suddenly let go on a spring. How far does it stretch compared with the equilibrium position?** Twice as far, because at the lowest point all the lost potential energy is stored in the spring.

## What to take away

The force of a spring is proportional to its change in length and points toward its natural length. With two loads you can find the constant and the natural length. Springs side by side add their constants, and one after another they get softer. In dynamics, draw the spring as one more force. The energy it stores is $\frac{1}{2}kx^2$. All this works below the elastic limit.
