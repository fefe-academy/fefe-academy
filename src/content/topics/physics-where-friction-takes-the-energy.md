---
title: "Where Friction Takes the Energy"
level: 3
subject: physics
unit: "F"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Real roller coasters never climb back to the height they started from. Learn to keep the accounts when friction takes its share, and to find out exactly where it went."
---
In 2003 a roller coaster in Ohio shot its riders up a tower 128 m high at almost 200 km/h. Now and then, on a cold or windy day, a train didn't quite make it. It slowed down at the very top, hung there for a moment and rolled back to where it had come from. The engineers had done their sums. But they could never know exactly how much the friction would take that day.

## What happens to the mechanical energy?

When nothing rubs, kinetic and potential energy only change places, and $K + U$ stays the same. Friction changes that. It always points against the motion, so its work is **negative**:

$$
W_f = -f\,d
$$

The mechanical energy goes down by exactly that amount:

$$
K_2 + U_2 = K_1 + U_1 - f\,d
$$

Notice that $d$ is the length of the **path** and not the height. For gravity only the height matters. For friction every meter counts.

## Is that energy lost?

No. It turns into **thermal energy**. Both surfaces get a little warmer, and their atoms jiggle a little faster. If you add it in, the total is exactly what it was. Nobody has ever found an exception.

But it's spread out among billions of billions of atoms, and you can't gather it up again to push the train. So we say that the energy is **degraded**. It's still there. It just isn't good for much anymore.

![Bars of energy for a skater on a ramp at four moments. The potential part shrinks, the kinetic part grows, and a third part, the thermal energy, grows all the time. The total height of each bar is the same.](/figures/skaterbars.svg)

## How do you solve a problem?

1. Choose the two moments, **before** and **after**.
2. Write $K$ and $U$ for each. Cross out whatever is zero.
3. Find the friction: $f = \mu_k\,F_N$. On a slope, $F_N = m\,g\cos\theta$.
4. Multiply it by the length of the path.
5. Put it all in the equation and solve.

**Example 1.** A 50 kg skateboarder starts from rest at the top of a ramp 3.0 m high and reaches the bottom at 6.5 m/s. How much energy did friction take?

1. At the top: $U_1 = 50 \times 9.8 \times 3.0 = 1{,}470$ J.
2. At the bottom: $K_2 = \frac{1}{2} \times 50 \times 6.5^2 = 1{,}056$ J.
3. The difference, $1{,}470 - 1{,}056 = 414$ J, became heat.

Without friction the speed would have been 7.7 m/s. If the ramp is 8.0 m long, the friction was $\frac{414}{8.0} = 52$ N.

**Example 2.** A sled of 20 kg goes down a slope of 30° that's 10 m long, with $\mu_k = 0.10$. How fast is it at the bottom?

1. Height: $10\,\sin 30° = 5.0$ m. $U_1 = 980$ J.
2. Friction: $f = 0.10 \times 196 \times \cos 30° = 17$ N. Over 10 m: 170 J.
3. $K_2 = 980 - 170 = 810$ J, so $v = \sqrt{\frac{2 \times 810}{20}} = 9.0$ m/s.

**Example 3.** After the slope comes level snow with the same $\mu_k$. How far does the sled go? Now all that's left, 810 J, is used up by friction:

$$
0.10 \times 196 \times d = 810 \quad\Rightarrow\quad d = 41 \text{ m}
$$

## How far does a car skid?

The same idea gives a famous result. A car with locked wheels stops when friction has eaten all its kinetic energy:

$$
\mu_k\,m\,g\,d = \frac{1}{2}\,m\,v^2 \quad\Rightarrow\quad d = \frac{v^2}{2\,\mu_k\,g}
$$

The mass has gone. A truck and a small car skid equally far. And the speed is **squared**: twice as fast, four times as far. The police use it backward. They measure the black marks on the road and find out how fast the car was going.

**Example 4.** The marks are 32 m long, and $\mu_k = 0.70$. $v = \sqrt{2 \times 0.70 \times 9.8 \times 32} = 21$ m/s, which is 75 km/h.

## Is friction always the villain?

Without it you couldn't walk, write or tie your shoes. Brakes are machines for turning kinetic energy into heat as fast as possible. A 1,500 kg car at 30 m/s has 675,000 J, and after an emergency stop its brake disks can be at 300 °C. Electric cars are cleverer. Their motors run as generators while they brake, and about two thirds of the energy goes back into the battery.

## Your turn

**What does friction do with the mechanical energy?** It turns part of it into thermal energy.

**Why does the length of the path matter for friction and not for gravity?** Friction acts against the motion at every meter. The work of gravity depends only on the change of height.

**Is energy conserved when there's friction?** Yes, the total is, if you count the thermal energy. The mechanical energy isn't.

**How do the skid marks change if you drive three times as fast?** They're nine times as long.

**Why can't we use the heat of friction to push the car again?** Because it's spread out at random among a huge number of atoms.

## What to take away

Friction does negative work, $-f\,d$, along the whole path. The mechanical energy at the end is what there was at the start minus that amount, and the rest has become thermal energy. The total is always conserved. A skid of length $d$ tells you the speed: $v = \sqrt{2\mu_k g d}$.
