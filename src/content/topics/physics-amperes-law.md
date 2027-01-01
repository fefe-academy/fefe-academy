---
title: "Ampère's Law"
level: 5
subject: physics
unit: "C"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Walk around a closed path, add up the magnetic field along the way, and you know how much current passes through it. Then use it backward to find fields."
---
Electricians have a clamp that they close around a cable. They don't cut the wire or touch the metal, and on the screen they read the current. How does the clamp know what flows inside? It walks around the cable. If you follow a closed path and add up the magnetic field along your steps, the result depends only on the current that crosses it.

## What does the law say?

$$
\oint\vec{B}\cdot d\vec{\ell} = \mu_0I_{\text{in}}
$$

The integral on the left is the **circulation** of the field. In each small step $d\vec{\ell}$ you take the part of $\vec{B}$ **along** your path and multiply it by the length of the step. $I_{\text{in}}$ is the net current that crosses the surface enclosed by the path.

**Signs.** Curl the fingers of your right hand in the direction in which you go around. The currents along your thumb are positive and the others negative.

**Problem 1.** A path encloses wires with 5 A coming out, 8 A going in and 2 A coming out. Another with 20 A is outside. Going counterclockwise: $\oint\vec{B}\cdot d\vec{\ell} = \mu_0(5 - 8 + 2) = -\mu_0 = -1.26 \times 10^{-6}$ T·m. The wire outside changes the field at each point of the path, but not the total.

An electrician's clamp around a normal **two-wire** cable shows zero. The current goes in one wire and comes back in the other. You have to put the clamp around only one.

### How does it compare with Gauss's law?

| | Gauss | Ampère |
| --- | --- | --- |
| field | $\vec{E}$ | $\vec{B}$ |
| you choose | a closed **surface** | a closed **path** |
| you add | the flux through it | the field along it |
| source | charge inside | current through it |

There is a deep difference. In an electric field made by charges at rest, the circulation is always zero, since the force is conservative. For the magnetic field, it is zero only if the net current enclosed is zero. That is why you can't define a magnetic potential like $V$.

## How do you use it to find a field?

As with Gauss, you need symmetry. Choose a path on which $B$ is constant and parallel to your steps, or perpendicular to them.

**The long wire.** The path is a circle of radius $r$. $B$ is tangent and constant:

$$
B \cdot 2\pi r = \mu_0I \quad \Rightarrow \quad B = \frac{\mu_0I}{2\pi r}
$$

In one line you have the result that takes a page with Biot–Savart.

**Inside the wire.** A thick wire of radius $R$ has its current spread evenly. A circle with $r < R$ encloses only the fraction $\frac{r^2}{R^2}$:

$$
B \cdot 2\pi r = \mu_0I\frac{r^2}{R^2} \quad \Rightarrow \quad B = \frac{\mu_0I}{2\pi R^2}\,r
$$

It is zero on the axis and grows in a straight line up to the surface. Outside it falls as $\frac{1}{r}$.

![A graph of the magnetic field against the distance to the axis of a thick wire. It rises in a straight line up to the surface and then falls as one over r.](/figures/ampere-wire.svg)

**The solenoid.** The path is a rectangle with one side of length $\ell$ inside, parallel to the axis, and the opposite one outside, where $B \approx 0$. The two short sides are perpendicular to the field. Only the inner side counts:

$$
B\ell = \mu_0(n\ell)I \quad \Rightarrow \quad B = \mu_0nI
$$

The rectangle can go deeper or less deep without changing the result. So the field is the same in the whole interior.

**The toroid**, a solenoid bent into a ring, with $N$ turns. The path is a circle inside, of radius $r$: $B \cdot 2\pi r = \mu_0NI$.

$$
B = \frac{\mu_0NI}{2\pi r}
$$

Outside it is zero, since either no current is enclosed or as much goes in as comes out. For that reason toroids are used where you don't want to disturb the neighbors, and in fusion reactors, to hold a plasma that no wall could touch.

## Worked problems

**Problem 2.** A copper wire with a radius of 2 mm carries 50 A. Find $B$ at 1 mm from the axis, at the surface and at 1 cm.

At the surface: $2 \times 10^{-7} \times \frac{50}{0.002} = 5 \times 10^{-3}$ T. At 1 mm: half, 2.5 mT. At 1 cm: a fifth, 1 mT.

**Problem 3. The coaxial cable.** The central wire carries 3 A and the outer tube returns the same 3 A. Between them, $B = \frac{\mu_0I}{2\pi r}$. Outside, the net current is zero, and $B = 0$. The cable doesn't disturb others or get disturbed, so it can carry delicate signals.

**Problem 4. How many turns?** A toroid with an average radius of 15 cm must give 0.02 T with 8 A. $N = \frac{2\pi rB}{\mu_0I} = \frac{2\pi \times 0.15 \times 0.02}{4\pi \times 10^{-7} \times 8} = 1{,}875$ turns.

**Problem 5. A sheet of current.** A large flat sheet carries $J_s$ amperes for each meter of width. By symmetry, $\vec{B}$ is parallel to the sheet and opposite on both sides. Take a rectangle of length $\ell$ that crosses it: $2B\ell = \mu_0J_s\ell$, $B = \frac{\mu_0J_s}{2}$, at any distance. It is the twin of the charged sheet. A solenoid is like two sheets facing each other, and inside the fields add up: $\mu_0J_s$ with $J_s = nI$.

## Your turn

**What does the circulation of the magnetic field around a closed path depend on?** Only on the net current that passes through the path, whatever the shape of the path is.

**What does a clamp meter show if you close it around both wires of a lamp?** Zero, because the two currents are equal and opposite, and the net current that crosses it is zero.

**How large is the magnetic field on the axis of a thick straight wire?** Zero. A path of radius zero encloses no current, and the field grows from there to the surface.

**When is Ampère's law useful for calculating a field?** When symmetry lets you choose a path where the field is constant and parallel to it, or perpendicular.

**Why is there no magnetic field outside a toroid?** A circle outside encloses either no current or as much going in as coming out, and by symmetry the field must be zero.

## What to take away

The circulation of $\vec{B}$ along a closed path is $\mu_0$ times the current that crosses it, with signs given by the right hand. With symmetry, choose a path that follows the field, and you get it in one line: outside and inside a wire, in a solenoid and in a toroid. Currents outside the path change the field at each point but not the sum. Unlike the electrostatic field, the magnetic one isn't conservative.
