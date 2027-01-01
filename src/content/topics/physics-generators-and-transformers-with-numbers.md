---
title: "Generators and Transformers with Numbers"
level: 3
subject: physics
unit: "D"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A turning coil makes an alternating voltage, and a block of iron with two coils changes it into any other you like. Learn the two rules that carry electricity into your home."
---
Inside the charger of your toothbrush there's a coil of wire. Inside the toothbrush there's another. They don't touch, and there isn't a single metal contact on the outside. Still, the battery fills up overnight, through two layers of plastic. Energy crosses a gap without any wire. The trick is almost two hundred years old, and every city on Earth depends on it.

## What does a changing field do?

You may remember Faraday's discovery: when the magnetic field **through** a coil changes, a voltage appears in the coil. It's called **induction**.

To calculate with it, we need to say how much field goes through the coil. That's the **magnetic flux**. For a coil that faces the field squarely,

$$
\Phi = B\,S
$$

Then the average voltage is the change of flux per second, times the number of turns:

$$
\mathcal{E} = N\,\frac{\Delta\Phi}{\Delta t}
$$

**Example 1.** A coil of 200 turns, each of 0.010 m², faces a field of 0.30 T. The magnet is pulled away in 0.10 s. What voltage appears?

1. Flux at the start: $0.30 \times 0.010 = 0.0030$ Wb. At the end: 0.
2. $\mathcal{E} = 200 \times \frac{0.0030}{0.10} = 6.0$ V.

Do it in half the time, and you get 12 V. And if you leave the magnet where it is, you get nothing, however strong it may be.

## Why does a turning coil give alternating current?

A generator turns a coil in the field of a magnet (or a magnet inside a coil). When the coil faces the field, the flux is greatest. A quarter of a turn later it lies along the field, and the flux is zero. Another quarter, and the field goes through from the **other** side. So the flux goes up and down like a wave, and the voltage does the same: first plus, then minus. That's **alternating current**, AC.

![Four positions of a turning coil between two magnetic poles, and under them the curve of the voltage: zero when the coil faces the field, greatest when it lies along the field, and then the same with the opposite sign.](/figures/generatorac.svg)

The voltage is greatest when the flux is **changing** fastest, and that's when it passes through zero. When the flux is at its maximum, it stops changing for an instant, and the voltage is zero.

If the coil makes 50 turns in a second, the voltage repeats 50 times a second: 50 Hz. In the Americas they use 60. The "230 V" of the outlet is a kind of average. The peaks reach 325 V.

## How does a transformer work?

Take a ring of iron and wind two coils around it. Send an alternating current through the first, the **primary**. It makes a field that changes all the time. The iron leads that field through the second coil, the **secondary**, and there it induces a voltage.

Each turn of both coils gets the same voltage, because the same flux goes through each. So the voltages are in the same ratio as the turns:

$$
\frac{V_1}{V_2} = \frac{N_1}{N_2}
$$

More turns on the second side, more volts. Fewer turns, fewer volts. That's all.

**Example 2.** A doorbell needs 8 V. The primary has 1,150 turns and is connected to 230 V. How many turns does the secondary need?

1. Volts per turn: $\frac{230}{1{,}150} = 0.20$ V.
2. $N_2 = \frac{8}{0.20} = 40$ turns.

It **only works with alternating current**. A battery would give a steady field, nothing would change, and the secondary would stay silent.

## Do you get energy for nothing?

No. If the voltage goes up, the current goes down. An ideal transformer passes on all the power it receives:

$$
V_1\,I_1 = V_2\,I_2
$$

**Example 3.** A welder needs 200 A at 20 V. What current does the transformer take from the 230 V outlet?

$$
I_1 = \frac{20 \times 200}{230} = 17 \text{ A}
$$

Seventeen amps go in and two hundred come out, enough to melt steel. But the voltage is only 20 V, so you could touch the metal with dry hands.

## Where do you meet them?

At the power plant a transformer raises 20,000 V to 400,000 V, so that the current in the lines is small and they lose little heat. On the way to you, three or four others bring it back down. The gray box in your street is the last of them, and it hums because its iron is squeezed a hundred times a second.

In your toothbrush, the charger is one half of a transformer and the brush is the other. When you put it on its stand, you close it. Phones that charge on a pad do the same, and so do induction stoves. There the "secondary" is the bottom of your pan. It's a coil with a single turn, and the huge current in it makes it hot.

## Your turn

**When does a voltage appear in a coil?** When the magnetic flux through it changes.

**Why does a transformer not work with a battery?** Because a steady current makes a steady field, and nothing changes.

**A transformer has 100 turns on the primary and 500 on the secondary. What does it do with 10 V?** It turns them into 50 V, with a fifth of the current.

**When is the voltage of a turning coil greatest?** When the flux through it is changing fastest, which is when the coil lies along the field and the flux is zero.

**What does an ideal transformer leave unchanged?** The power, and also the frequency.

## What to take away

A changing flux induces a voltage: $\mathcal{E} = N\,\Delta\Phi/\Delta t$. A turning coil gives alternating current. In a transformer the voltages go with the number of turns, $V_1/V_2 = N_1/N_2$, and the power stays the same, so more volts mean fewer amps. It only works with alternating current.
