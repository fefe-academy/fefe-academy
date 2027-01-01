---
title: "Launches, Orbit Changes and Escape"
level: 5
subject: physics
unit: "A"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "To catch the spacecraft ahead of you, you have to brake. Energy and angular momentum explain the strange rules of driving in orbit."
---
In June 1965, the astronaut James McDivitt tried to fly up to the empty rocket stage that was drifting a few hundred meters away from his capsule. He pointed his nose at it and fired his engine. The stage moved farther away. He fired again, and it got worse. After a while, he'd used up half of his fuel and had to give up. He was an excellent test pilot, and he'd done just what anyone would do in a car. In orbit it's wrong, and you can show it with two formulas.

## One number decides the orbit

In a circular orbit, gravity is the centripetal force, and that gives $v = \sqrt{\frac{GM}{r}}$ and an energy of $-\frac{GMm}{2r}$. For an ellipse, it's the same formula with half of the long axis, $a$, in place of $r$:

$$
E = -\frac{GMm}{2a} \qquad\Rightarrow\qquad v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)
$$

With this one you can find the speed at any place on any orbit. For the Earth, $GM = 3.99 \times 10^{14}$ m³/s², and its radius is $6.37 \times 10^6$ m.

Look at what follows. More energy means a larger orbit, and in a larger orbit the satellite is **slower**. So if you speed up, you rise, and then you fall behind. To catch someone ahead of you, you brake. You drop into a lower orbit, where you go around faster, and when you're below them, you climb back up. McDivitt was chasing and kept moving backward.

![Two spacecraft on a circular orbit around the Earth. The one behind fires forward to slow down, drops to a smaller, faster orbit and passes below the one in front.](/figures/orbit-chase.svg)

## What does a launch cost?

On the launch pad, a satellite already has an energy, $-\frac{GMm}{R}$ plus a little from the Earth's rotation. In orbit at the radius $r$, it has $-\frac{GMm}{2r}$. The difference has to come from the rocket:

$$
\Delta E = GMm\left(\frac{1}{R} - \frac{1}{2r}\right)
$$

**Example 1.** How much energy does it take to put 1,000 kg into an orbit 400 km high? $r = 6.77 \times 10^6$ m:

$$
\Delta E = 3.99 \times 10^{17}\left(\frac{1}{6.37 \times 10^6} - \frac{1}{13.54 \times 10^6}\right) = 3.32 \times 10^{10} \text{ J}
$$

Only 3.7 of the 33 billion joules are for the height. All the rest is speed. Space is close. Staying there is the hard part.

The Earth's rotation helps if you launch toward the east. At the equator it gives you 465 m/s for nothing. That's why launch sites are as far south as possible in Florida and in French Guiana.

## Changing the orbit

The cheapest way from one circle to a larger one was found by Walter Hohmann in 1925. It takes two short burns. The first one turns the circle into an ellipse that just touches the larger circle. Half a turn later, at the far end, the second one turns the ellipse into that circle.

**Example 2.** From a low orbit, $r_1 = 6.77 \times 10^6$ m, to the geostationary one, $r_2 = 4.22 \times 10^7$ m. The ellipse has $a = \frac{r_1 + r_2}{2} = 2.45 \times 10^7$ m.

| Place | Speed before | Speed after | Burn |
|---|---|---|---|
| low orbit | 7,680 m/s | 10,080 m/s | +2,400 m/s |
| high orbit | 1,620 m/s | 3,070 m/s | +1,460 m/s |

You speed up twice, and in the end you're less than half as fast as at the beginning. The trip takes half of the ellipse's period: $T = 2\pi\sqrt{\frac{a^3}{GM}} = 38{,}100$ s, so 5.3 hours.

![A small and a large circle around the Earth, joined by half an ellipse that touches both. Two arrows mark the burns, one at the nearest point and one at the farthest.](/figures/hohmann.svg)

There's a quick check for the two ends of an ellipse. Gravity exerts no torque about the center of the Earth, so angular momentum is conserved and $r_1v_1 = r_2v_2$: $6.77 \times 10{,}080 = 42.2 \times 1{,}617$. It fits.

## Getting away

If $E = 0$, the satellite gets just as far as infinity and comes to rest there. So the escape velocity at the distance $r$ is $v_e = \sqrt{\frac{2GM}{r}}$, which is $\sqrt{2}$ times the speed of the circular orbit at that place. From a low orbit, you need 10,860 m/s, only 3,180 more than you already have. That's the famous saying that once you're in orbit, you're halfway to anywhere.

**Example 3.** A probe leaves a low orbit with 12,000 m/s. What speed is left far from the Earth? $\frac{1}{2}v_\infty^2 = \frac{1}{2}v^2 - \frac{GM}{r}$, so $v_\infty = \sqrt{12{,}000^2 - 10{,}857^2} = 5{,}110$ m/s. It was 1,143 m/s too fast, and it keeps 5,110. That's no mistake. It's the squares that subtract and not the speeds, so a burn is worth the most **deep down**, where you're fast.

## Your turn

**You're behind another spacecraft on the same orbit. What do you do to catch up?** Brake. You drop to a lower orbit, where you go around in less time.

**What does $a$ mean in the formula for the speed on an orbit?** Half of the long axis of the ellipse. For a circle, it's the radius.

**What's the total energy of a probe that just barely escapes?** Zero.

**Why do rockets start toward the east?** The Earth turns that way, so they already have a part of the speed they need.

**Where on an elliptical orbit is a satellite fastest?** At the point nearest to the planet, because $rv$ is the same at both ends.

## What to take away

The energy of an orbit depends only on its long axis, $E = -\frac{GMm}{2a}$, and the speed at any point follows from $v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$. More energy means a larger and slower orbit. The cheapest way between two circles is half an ellipse with a burn at each end. With zero total energy, a body escapes.
