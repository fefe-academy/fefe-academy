---
title: "The Magnetic Field of Wires, Loops and Solenoids"
level: 5
subject: physics
unit: "C"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Currents make magnetic fields. See their shape, calculate them for a wire, a loop and a coil, and add them as vectors."
---
In 1820, Hans Christian Ørsted had a compass on the table during a class about electricity. When he closed the circuit, the needle moved. Nobody had touched it. For centuries, electricity and magnetism had been two separate subjects, and in that moment they became one. Within a few months, André-Marie Ampère was working out the mathematics.

## What field does a straight wire make?

The field lines are **circles** around the wire. At a distance $r$ from a long wire:

$$
B = \frac{\mu_0I}{2\pi r}
$$

$\mu_0 = 4\pi \times 10^{-7}$ T·m/A is the **permeability** of vacuum. A quick form: $B = 2 \times 10^{-7}\frac{I}{r}$.

**Right-hand rule for the field:** point your thumb along the current, and your fingers curl along the field lines. It is another rule, different from that for the force. This one tells you what the wire **creates**.

![A vertical wire with a current upward and circular field lines around it, counterclockwise seen from above. The circles are farther apart as you move away from the wire.](/figures/wire-field.svg)

**Problem 1.** What is the field 10 cm from a cable with 15 A? $B = 2 \times 10^{-7} \times \frac{15}{0.1} = 3 \times 10^{-5}$ T, similar to that of the Earth. That is why Ørsted's needle moved, and why it didn't move much.

Unlike electric lines, magnetic lines have neither beginning nor end. They always close on themselves. Nobody has ever found an isolated magnetic pole: cut a magnet and you get two smaller magnets.

## And a loop?

If you bend the wire into a circle, all its pieces push the field through the center in the same direction. At the center of a loop of radius $R$, with $N$ turns:

$$
B = \frac{\mu_0NI}{2R}
$$

Notice that here there is no $\pi$ below. The direction comes from curling your fingers with the current: your thumb shows the field. A loop acts like a flat magnet. The side where the field leaves is its north pole.

Where does it come from? From the **Biot–Savart law**. Each small piece of wire $d\vec{\ell}$ creates $d\vec{B} = \frac{\mu_0}{4\pi}\frac{I\,d\vec{\ell} \times \hat{r}}{r^2}$. In a circle, all the pieces are at the same distance and at right angles, so the integral only adds up the length $2\pi R$: $B = \frac{\mu_0I}{4\pi R^2} \cdot 2\pi R = \frac{\mu_0I}{2R}$.

## And a solenoid?

A **solenoid** is a long coil. Inside, the field is uniform and parallel to the axis:

$$
B = \mu_0\frac{N}{L}I = \mu_0nI
$$

Outside it is almost zero. The radius doesn't matter. Only the number of turns **per meter** does.

**Problem 2.** A solenoid 25 cm long has 500 turns and carries 3 A. $B = 4\pi \times 10^{-7} \times 2{,}000 \times 3 = 7.5$ mT.

If you put an **iron core** inside, the field can be multiplied by hundreds or thousands, because the tiny magnets of the iron line up. That is an electromagnet. You can turn it on and off, and it picks up cars in a scrapyard and opens the door of your building.

## How do you add fields?

As vectors, always.

**Problem 3. Two parallel wires.** Two long vertical wires are 20 cm apart. The left one carries 6 A upward and the right one 4 A downward. Find the field (a) halfway, (b) 10 cm to the right of the second one.

Look from above. The first makes counterclockwise circles and the second clockwise ones. With both on the x-axis, the first creates at its right a field along $+\hat{\jmath}$. The second creates at its **left** also $+\hat{\jmath}$, and at its right $-\hat{\jmath}$.

(a) $B = 2 \times 10^{-7}\left(\frac{6}{0.1} + \frac{4}{0.1}\right) = 2 \times 10^{-5}$ T, along $+\hat{\jmath}$.

(b) $B = 2 \times 10^{-7}\left(\frac{6}{0.3} - \frac{4}{0.1}\right) = -4 \times 10^{-6}$ T.

Where is it zero? Beyond the smaller current, because they have opposite directions: $\frac{6}{0.2 + d} = \frac{4}{d}$, $d = 0.4$ m to the right of the second one.

**Problem 4. In a plane.** Two wires perpendicular to the paper, both with 10 A coming out, are at $A(0, 0)$ and $B(8, 0)$ cm. Find the field at $P(0, 6)$ cm.

From $A$: $r = 6$ cm, $3.33 \times 10^{-5}$ T. The field is perpendicular to $AP$, turned counterclockwise: $-\hat{\imath}$. From $B$: $r = 10$ cm, $2 \times 10^{-5}$ T. $\overrightarrow{BP} = (-8, 6)$. Turned 90° counterclockwise: $(-6, -8)$, with the unit vector $(-0.6, -0.8)$.

$\vec{B} = [(-3.33 - 1.2)\,\hat{\imath} - 1.6\,\hat{\jmath}] \times 10^{-5} = (-4.53\,\hat{\imath} - 1.6\,\hat{\jmath}) \times 10^{-5}$ T, with a size of $4.81 \times 10^{-5}$ T.

The trick: to turn a vector $(x, y)$ by 90° counterclockwise, write $(-y, x)$.

## Your turn

**What shape do the field lines around a straight wire have?** They are circles centered on the wire, in planes perpendicular to it.

**How do you find the direction of the field of a wire with your right hand?** Point the thumb along the current. The fingers curl in the direction of the field.

**Does the field inside a long solenoid depend on its radius?** It doesn't. Only the current and the number of turns per meter matter.

**What does an iron core do inside a coil?** It multiplies the field, because its microscopic magnets line up with that of the coil.

**Why can't you separate the north pole of a magnet?** Magnetic field lines are closed. If you cut a magnet, each piece has both poles again.

## What to take away

A current makes a magnetic field. Around a long wire it goes in circles, with $\mu_0I/(2\pi r)$. At the center of a loop it is $\mu_0NI/(2R)$, and inside a long solenoid it is uniform, $\mu_0nI$. For a wire, the thumb follows the current and the fingers the field, and for a loop it is the other way around. With several currents, draw each field perpendicular to its radius and add them as vectors.
