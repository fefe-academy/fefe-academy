---
title: "Kinetic Theory: Temperature as Motion"
level: 4
subject: physics
unit: "F"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The pressure in a tire comes from billions of tiny collisions, and its temperature tells you how hard they are. Newton's laws for one molecule explain the gas laws for all of them."
---
In 1845, a teacher named John James Waterston sent a long paper from India to the Royal Society in London. A gas, he wrote, consists of tiny particles that fly around, and its temperature is simply the energy of their motion. The referee wrote that the paper was nonsense, unfit even to be read aloud. Waterston never got it back. Forty-six years later, a physicist found it in a cupboard and saw that almost everything in it was right. By then, others had become famous for the same idea, and Waterston was dead.

## Where does pressure come from?

Put a single molecule in a box with edges of length $L$. It flies back and forth at $v_x$. Each time it hits the right wall, its momentum changes from $+mv_x$ to $-mv_x$, so the wall gets $2mv_x$. The way there and back is $2L$, so it comes again after $\frac{2L}{v_x}$. On average, then, it pushes with the force

$$
F = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L}
$$

Now put in $N$ of them and divide by the area $L^2$: $p = \frac{Nm\overline{v_x^2}}{V}$. No direction is special, so $\overline{v_x^2}$ is a third of $\overline{v^2}$:

$$
pV = \tfrac{1}{3}Nm\overline{v^2} = \tfrac{2}{3}N\,\overline{K}
$$

There's nothing in it but Newton. The pressure in a gas is the drumming of molecules on the wall.

![A molecule bounces between two walls of a box. Its velocity arrow before the impact points to the right and afterward to the left, and the change in momentum is marked as two m v.](/figures/box-molecule.svg)

## And temperature?

From experiments you know that $pV = nRT$. Write it with the number of molecules: $pV = Nk_BT$, where $k_B = \frac{R}{N_A} = 1.38 \times 10^{-23}$ J/K is the **Boltzmann constant**. Compare the two equations, and $N$ cancels:

$$
\overline{K} = \tfrac{3}{2}k_BT
$$

That's the heart of the whole thing. The absolute temperature **is** the average kinetic energy of the molecules, apart from a constant. So there's a lowest temperature, where nothing moves anymore, and that's why you have to use kelvins.

**Example 1.** At 20 °C, or 293 K: $\overline{K} = 1.5 \times 1.38 \times 10^{-23} \times 293 = 6.07 \times 10^{-21}$ J. It's very little. But in one mole there are $6.02 \times 10^{23}$ of them, and together they have 3,650 J. In a room of 50 m³, it's seven and a half million joules, as much as two kilowatt-hours.

## How fast are they?

From $\frac{1}{2}m\overline{v^2} = \frac{3}{2}k_BT$ you get the typical speed, called the **root mean square**:

$$
v_{\text{rms}} = \sqrt{\frac{3k_BT}{m}} = \sqrt{\frac{3RT}{M}}
$$

**Example 2.** Nitrogen has $M = 0.028$ kg/mol. At 293 K: $v_{\text{rms}} = \sqrt{\frac{3 \times 8.314 \times 293}{0.028}} = 511$ m/s. The air in front of your nose is moving faster than sound. You don't feel any wind, because there are as many flying one way as the other.

If someone opens a bottle of perfume, why does it take minutes to reach you? It's because a molecule hits another one every 0.00007 mm. It makes billions of zigzags a second and gets almost nowhere.

At the same temperature, all gases have the same $\overline{K}$, so light molecules have to be faster. Hydrogen does 1,900 m/s. A few of them are always much faster than the average, fast enough to leave the Earth. That's why there's hardly any hydrogen in our air, although it's the most common element in the universe.

![Curves that show how many molecules have each speed, for nitrogen at two temperatures and for hydrogen. The warm curve is lower and wider than the cold one, and the one for hydrogen lies far to the right.](/figures/speed-curves.svg)

## What it explains

With this picture, the gas laws become obvious.

- **Press the gas into half the space.** The molecules have half as far to go and hit the walls twice as often. The pressure doubles.
- **Heat it in a closed can.** They hit harder and more often. The pressure rises in proportion to $T$.
- **Push in the piston of a pump.** Each molecule that meets the moving piston bounces back faster, like a tennis ball off a racket. So the gas gets warmer without any flame.
- **Let sweat evaporate.** The fastest molecules are the ones that escape. Those left behind are slower on average, and that means colder.

**Example 3.** To double the typical speed of the molecules in a gas at 27 °C, $T$ has to become four times as large: $4 \times 300 = 1{,}200$ K, which is 927 °C. Anyone who says 54 °C has doubled the wrong thing twice.

## How much energy does it take to heat it?

In a gas of single atoms, such as helium, all the internal energy is motion: $U = \frac{3}{2}nRT$. So one mole needs $\frac{3}{2}R = 12.5$ J for each kelvin at constant volume. The measured value is 12.5. Nitrogen has two atoms and can turn as well, and each way of turning adds another $\frac{1}{2}R$. That makes $\frac{5}{2}R = 20.8$ J, and that's also what you measure.

## Your turn

**What makes the pressure of a gas?** The collisions of its molecules with the walls. Each one gives the wall a little momentum.

**What does absolute temperature measure?** The average kinetic energy of the molecules.

**Oxygen and hydrogen are at the same temperature. Which molecules have more kinetic energy on average, and which are faster?** The energy is the same. The hydrogen molecules are four times as fast, because their mass is a sixteenth.

**The temperature in kelvins is made four times as high. What happens to the typical speed?** It doubles, because it goes with the square root.

**Why does a gas get warmer when it's compressed quickly?** The molecules bounce off the approaching piston faster than they arrived, so their kinetic energy grows.

## What to take away

A gas is a crowd of molecules that fly around and collide. Their blows on the walls are the pressure, $pV = \frac{2}{3}N\overline{K}$, and their average kinetic energy is the temperature, $\overline{K} = \frac{3}{2}k_BT$. The typical speed is $\sqrt{\frac{3RT}{M}}$, with $M$ in kilograms per mole. At the same temperature, light molecules are faster.
