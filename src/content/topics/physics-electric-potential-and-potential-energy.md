---
title: "Electric Potential and Potential Energy"
level: 5
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A volt is a joule per coulomb. Add potentials without vectors, find how much energy a charge gains, and see why the field points downhill."
---
A bird sits on a cable at 100,000 volts and sings. If you touched it from the ground, you would die. The voltage of the cable is the same for both. What counts isn't the potential but the **difference** of potential between two points, just as standing on a high mountain isn't dangerous but falling from it is. In this lesson we give each point in space an electric height.

## What is electric potential energy?

The electric force is conservative, so there is an energy. For two charges:

$$
U = k\frac{q_1q_2}{r}
$$

Here $r$ isn't squared, and the charges carry their **signs**. With equal signs $U > 0$: they repel, and if you let them go they fly apart. With opposite signs $U < 0$: they are bound.

For several charges, add **each pair once**.

## What is the potential?

The energy per unit of charge, in **volts** (1 V = 1 J/C):

$$
V = \frac{U}{q} = k\frac{Q}{r}
$$

A scalar with sign: positive near positive charges and negative near negative ones. For several, add the numbers.

**Problem 1.** $Q_1 = +6$ nC at (0, 0) and $Q_2 = -8$ nC at (8, 0) cm. Find the potential at $P(0, 6)$ cm and at $M(4, 0)$ cm.

$V_P = 9 \times 10^9\left(\frac{6 \times 10^{-9}}{0.06} - \frac{8 \times 10^{-9}}{0.10}\right) = 900 - 720 = 180$ V.

$V_M = 9 \times 10^9\left(\frac{6 \times 10^{-9}}{0.04} - \frac{8 \times 10^{-9}}{0.04}\right) = 1{,}350 - 1{,}800 = -450$ V.

## What work do you need?

When a charge $q$ goes from $A$ to $B$, the field does the work

$$
W_{A \to B} = q(V_A - V_B)
$$

If it is positive, the field moves the charge by itself. If it is negative, somebody has to push it.

**Problem 2.** A charge of $+3$ nC goes from $P$ to $M$. $W = 3 \times 10^{-9}(180 - (-450)) = 1.89 \times 10^{-6}$ J. Positive, so it goes by itself, toward the negative charge.

**Positive** charges fall toward **lower** potential, and **negative** ones toward **higher** potential. Both lose potential energy.

### What is an electron volt?

The energy that an electron gains when it crosses 1 volt: $1 \text{ eV} = 1.6 \times 10^{-19}$ J. It is the natural unit for atoms.

**Problem 3.** With what speed does an electron arrive that starts from rest and crosses 2,000 V? $\frac{1}{2}mv^2 = e\,\Delta V$: $v = \sqrt{\frac{2 \times 1.6 \times 10^{-19} \times 2{,}000}{9.1 \times 10^{-31}}} = 2.65 \times 10^7$ m/s, 9% of the speed of light.

## How are field and potential related?

The field points toward where the potential goes down fastest:

$$
E_x = -\frac{dV}{dx}
$$

In a **uniform** field, between two parallel plates, $|\Delta V| = E\,d$. That is why the field is also measured in V/m.

**Equipotential surfaces** are perpendicular to the field. Around a point charge they are spheres. Between plates, parallel planes. The closer together they are, the stronger the field. The surface of a conductor in equilibrium is an equipotential, so the bird, with both feet on the same cable, has no difference of potential between them.

![On the left, circles around a positive charge crossed by straight field lines. On the right, two charged plates, with parallel field lines and equipotential lines perpendicular to them.](/figures/equipotentials.svg)

**Problem 4.** Can the field be zero where the potential isn't, or the other way around? Halfway between two charges $+q$, $E = 0$ and $V = \frac{2kq}{r} \neq 0$. Halfway between $+q$ and $-q$, $V = 0$ and $E \neq 0$. $E$ is the slope and $V$ is the height.

**Problem 5. The energy of a system.** How much work does it take to build a triangle with sides of 10 cm and charges of $+1$, $+2$ and $-3\ \mu$C? Three pairs:

$$
U = \frac{9 \times 10^9 \times 10^{-12}}{0.1}(1 \times 2 - 1 \times 3 - 2 \times 3) = 0.09 \times (-7) = -0.63 \text{ J}
$$

Negative: the system forms by itself, and you would need 0.63 J to take it apart.

**Problem 6. How close do they get?** A proton is fired at $2 \times 10^6$ m/s toward a gold nucleus ($Z = 79$) at rest. At the closest point, all the kinetic energy is potential: $\frac{1}{2}mv^2 = \frac{k \cdot 79e^2}{r}$. $r = \frac{2 \times 9 \times 10^9 \times 79 \times (1.6 \times 10^{-19})^2}{1.67 \times 10^{-27} \times 4 \times 10^{12}} = 5.5 \times 10^{-12}$ m. With experiments like this, Rutherford measured how small the nucleus is.

## Your turn

**What does a potential of 12 V at a point mean?** That each coulomb placed there would have 12 J of potential energy, with the zero at infinity.

**Which way does an electron released from rest move, toward higher or lower potential?** Toward higher potential, because its charge is negative and that lowers its potential energy.

**Why does a bird on a high-voltage cable suffer no harm?** Both feet are at practically the same potential, so there is no difference to push a current through its body.

**How do you calculate the potential created by several charges?** Add the numbers $kQ/r$ of each one with its sign. There are no components.

**Halfway between $+q$ and $-q$, what are the potential and the field?** The potential is zero, because the two contributions cancel. The field isn't, since both point toward the negative charge.

## What to take away

The potential is energy per unit of charge, and for a point charge it is $kQ/r$ with its sign. Add several as numbers. The work of the field from $A$ to $B$ is $q(V_A - V_B)$. Positive charges fall toward low potential and negative ones toward high. The field is the slope of the potential, points downhill and is perpendicular to the equipotentials. For the energy of a system, count each pair once.
