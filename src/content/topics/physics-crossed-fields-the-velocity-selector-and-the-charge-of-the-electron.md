---
title: "Crossed Fields: The Velocity Selector and the Charge of the Electron"
level: 5
subject: physics
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Let an electric and a magnetic field pull in opposite directions. Only one speed gets through, and with that trick the electron was weighed for the first time."
---
In 1883, Heinrich Hertz sent the strange rays from a glowing wire between two charged plates and saw that they went straight on. So they have no charge, he wrote. Hertz was one of the best experimenters of his century, and he was wrong. There was still too much gas in his tube. Fourteen years later, J. J. Thomson pumped his out better, and the ray bent. Then he did something more clever: he switched on a magnet as well and bent it back. In that moment he had everything he needed to discover the first particle smaller than an atom.

## Two forces against each other

Let a charge $q$ fly to the right at the speed $v$. An electric field points down, and a magnetic field points into the page.
- The electric force is $qE$, down for a positive charge. It **doesn't** depend on the speed.
- The magnetic force is $qvB$, up. It grows with the speed.

They cancel at exactly one speed:

$$
qE = qvB \quad\Rightarrow\quad v = \frac{E}{B}
$$

![Two charged plates with the electric field pointing down and a magnetic field into the page. A charge flies straight through. A slower one is bent down, and a faster one is bent up.](/figures/velocity-selector.svg)

Neither the charge nor the mass is in there, and not even the sign: for a negative charge, both forces turn around. That's a **velocity selector**. Slower particles are pulled the way of the electric force, faster ones the other way, and both hit the wall. What comes out at the far end is a beam with a single speed.

**Example 1.** Between two plates 2.0 cm apart there are 600 V, and $B = 15$ mT. $E = 30{,}000$ V/m, so $v = \frac{30{,}000}{0.015} = 2.0 \times 10^6$ m/s. An electron that's 1% faster feels a net force of 1% of $qE$, which is $4.8 \times 10^{-17}$ N. That's tiny, but so is its mass: $a = 5.3 \times 10^{13}$ m/s². In 5 cm of flight it moves 16 mm off course.

## Thomson's experiment

**First step: both fields on.** He adjusted them until the spot was back in the middle. So $v = \frac{E}{B}$, and he knew the speed: about a tenth of that of light.

**Second step: only the magnetic field.** Now the electrons move in a circle with $r = \frac{mv}{qB}$, and he could measure the radius. Put in the speed:

$$
\frac{q}{m} = \frac{v}{rB} = \frac{E}{rB^2}
$$

**Example 2.** With $E = 2.0 \times 10^4$ V/m and $B = 0.80$ mT, the beam goes straight. Without $E$, it makes a circle of 17.8 cm. $v = 2.5 \times 10^7$ m/s, and

$$
\frac{q}{m} = \frac{2.0 \times 10^4}{0.178 \times (8.0 \times 10^{-4})^2} = 1.76 \times 10^{11} \text{ C/kg}
$$

The same number came out with any metal and any gas. And for hydrogen ions it was 1,836 times smaller. So either this thing had a gigantic charge, or it was almost two thousand times lighter than the lightest atom. Atoms, whose name means "can't be cut", had pieces.

## And the charge alone?

From this experiment you only get $q$ divided by $m$. For one of them by itself, you need another idea. Robert Millikan and his student Harvey Fletcher had it in 1909. They took a perfume atomizer, sprayed tiny drops of oil between two plates and watched one of them through a microscope. Some had picked up a few electrons from the friction. With the right voltage, a drop stands still:

$$
qE = mg \quad\Rightarrow\quad q = \frac{mgd}{V}
$$

They got the mass by switching off the voltage and measuring how fast it sank through the air.

**Example 3.** A drop of $3.3 \times 10^{-15}$ kg floats between plates 1.0 cm apart at 505 V. $q = \frac{3.3 \times 10^{-15} \times 9.8 \times 0.010}{505} = 6.4 \times 10^{-19}$ C. Others had 4.8, 8.0, 3.2 and 9.6, always with $10^{-19}$. What's the largest number that divides them all? 1.6. So charge comes in portions, and nobody has ever found a free half of one. With this, $m = \frac{1.6 \times 10^{-19}}{1.76 \times 10^{11}} = 9.1 \times 10^{-31}$ kg. They had weighed the electron.

![Drops of oil between two charged plates with a microscope at the side. One of them floats, with its weight pointing down and an equal electric force pointing up.](/figures/oil-drop.svg)

## The same balance in a wafer of metal

Send a current through a thin strip in a magnetic field. The electrons are pushed to one side, and they pile up there until their electric field balances the magnetic force. Again $E = vB$. Across a strip of width $w$ you measure the voltage $V_H = vBw$. It's called the **Hall effect**. Your phone's compass works with it, and so does the sensor that knows if your laptop is closed.

**Example 4.** In copper the electrons drift at $7.0 \times 10^{-4}$ m/s. With 1.0 T and $w = 1.0$ cm: $V_H = 7.0$ µV. In semiconductors, where the carriers are faster, it's thousands of times more.

## Your turn

**Which particles go straight through a velocity selector?** Those with $v = \frac{E}{B}$, whatever their mass and charge.

**A particle is faster than that. Which force wins?** The magnetic one, because it grows with the speed.

**Why does a velocity selector work for electrons and for protons without any change?** Both forces are proportional to $q$. If the sign changes, both turn around.

**What did Thomson's experiment give him, and what didn't it?** The ratio of charge to mass. It didn't give either of them alone.

**How did Millikan know that there's a smallest charge?** All the charges he measured were whole multiples of $1.6 \times 10^{-19}$ C.

## What to take away

In crossed electric and magnetic fields, the two forces cancel for the speed $v = \frac{E}{B}$, for any charge and mass. Thomson used this to measure the speed of the electron and, from its circle in the magnetic field, its ratio $\frac{q}{m}$. Millikan balanced oil drops against gravity and found the charge. Together they give the mass of the electron. The Hall effect is the same balance in a piece of metal.
