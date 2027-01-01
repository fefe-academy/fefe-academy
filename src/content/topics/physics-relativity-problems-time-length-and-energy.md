---
title: "Relativity Problems: Time, Length and Energy"
level: 5
subject: physics
unit: "H"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Who measures the proper time, and who measures the proper length? If you answer that first, every problem in special relativity takes three lines."
---
Mark and Scott Kelly are identical twins, and both became astronauts. Mark was born six minutes before Scott. Then Scott spent 340 days in a row on the space station, moving at 7.7 kilometers a second. When he came down, he joked that he used to be six minutes younger, and now he was six minutes and some milliseconds younger. He was right. It isn't a figure of speech, and it has nothing to do with sleep or with food. Less time had passed for him.

## Before you calculate anything

Everything depends on

$$
\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}
$$

which is never less than 1. Write $\beta = \frac{v}{c}$, and learn a few pairs that come out nicely:

| $\beta$ | 0.1 | 0.6 | 0.8 | 0.96 | 0.99 | 0.999 |
|---|---|---|---|---|---|---|
| $\gamma$ | 1.005 | 1.25 | 1.67 | 3.57 | 7.09 | 22.4 |

Then ask two questions.

- **Time.** Who sees both events happen **at the same place**? That person's clock shows the proper time $\Delta t_0$, the shortest one. Everybody else measures $\Delta t = \gamma\,\Delta t_0$.
- **Length.** In whose frame is the object **at rest**? That person measures the proper length $L_0$, the longest one. For everybody else, it's $L = \frac{L_0}{\gamma}$.

Most mistakes come from mixing the two up. Check at the end: times of others are **longer** and lengths of moving things are **shorter**.

## One trip, two stories

**Example 1.** A ship flies to a star 8.0 light-years away at $0.80c$.

*From the Earth.* The distance is 8.0 light-years, and it takes $\frac{8.0}{0.80} = 10$ years. The clock on the ship runs slow, and shows $\frac{10}{1.67} = 6.0$ years.

*From the ship.* The crew is at rest, and the star comes toward them at $0.80c$. The space between the Earth and the star is moving, so it's shortened to $\frac{8.0}{1.67} = 4.8$ light-years. $\frac{4.8}{0.80} = 6.0$ years.

Both agree on what the ship's clock says when it arrives. They explain it differently, one with slow clocks and the other with a short road. If the two stories don't fit together in your solution, there's a mistake in it.

![The same trip drawn twice. From the Earth a ship flies a long road with its clock running slow. From the ship the star comes closer along a shortened road while the clock runs normally.](/figures/two-stories.svg)

**Example 2: the twins.** What about the 340 days? $\beta = \frac{7{,}700}{3.0 \times 10^8} = 2.57 \times 10^{-5}$. Your calculator says $\gamma = 1$. For small speeds, use $\gamma \approx 1 + \frac{1}{2}\beta^2$:

$$
\Delta t - \Delta t_0 \approx \tfrac{1}{2}\beta^2\,\Delta t = 3.3 \times 10^{-10} \times 2.94 \times 10^7 = 0.0097 \text{ s}
$$

About ten milliseconds. Gravity has a small effect the other way, and that leaves nine or so.

## Adding velocities

If a ship goes at $u$ and fires a probe forward at $v'$ as measured on board, the simple sum is wrong:

$$
v = \frac{v' + u}{1 + \frac{v'u}{c^2}}
$$

**Example 3.** $u = 0.60c$ and $v' = 0.70c$: $v = \frac{1.30}{1 + 0.42}c = 0.915c$. And with light, $v' = c$: $\frac{c + u}{1 + u/c} = c$. It can't be otherwise. The whole theory was built so that it comes out that way.

## Energy

A body at rest has $E_0 = mc^2$. When it moves, $E = \gamma mc^2$, and the kinetic energy is the **difference**:

$$
K = (\gamma - 1)\,mc^2 \qquad\qquad E^2 = (pc)^2 + (mc^2)^2
$$

With particles, use MeV. An electron has $mc^2 = 0.511$ MeV and a proton 938 MeV.

**Example 4.** An electron is accelerated with 1.0 million volts. $K = 1.0$ MeV, so $\gamma = 1 + \frac{1.0}{0.511} = 2.96$, and $\beta = \sqrt{1 - \frac{1}{\gamma^2}} = 0.941$. With $\frac{1}{2}mv^2$ you'd have gotten $1.98c$. When do you have to worry? If $K$ is more than about 1% of $mc^2$, leave the old formula alone.

![The kinetic energy against the speed, once with one half m v squared and once with the relativistic formula. The curves agree at low speeds, and then the relativistic one shoots up at the speed of light.](/figures/energy-classical.svg)

## Your turn

**How do you recognize the proper time?** It's measured by the clock that's present at both events, so they happen at the same place for it.

**A spaceship flies past you. Who measures its greatest length?** The people on board, because it's at rest for them.

**Two people see each other's clocks run slow. Isn't that a contradiction?** No. They're comparing clocks at different places, and they don't agree on what's simultaneous. To compare them side by side, one of them has to turn around, and that one has lived less.

**What speed do you measure for the light of a star that you fly toward at $0.9c$?** $c$. It's the same for everybody.

**When can you use $\frac{1}{2}mv^2$?** When the kinetic energy is small compared with $mc^2$, so at speeds below about a tenth of that of light.

## What to take away

First find out who measures the proper time, at one and the same place, and who measures the proper length, with the object at rest. All others find longer times and shorter lengths, by the factor $\gamma$. Velocities don't simply add, and nothing gets beyond $c$. The kinetic energy is $(\gamma - 1)mc^2$, and $E^2 = (pc)^2 + (mc^2)^2$.
