---
title: "Universal Gravitation and Weight"
level: 3
subject: physics
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The same formula describes a falling apple and the Moon in its orbit. Use it to weigh planets, to find g anywhere and to discover why astronauts float."
---
How much does the Earth weigh? There is no scale for that. And yet we know its mass, about $6 \times 10^{24}$ kg, and also that of the Sun. The method is to look at how strongly each one pulls. In 1798 Henry Cavendish measured the tiny attraction between lead balls in a closed shed, and with that one number the whole solar system could be weighed.

## What does the law say?

Any two masses attract each other with a force proportional to their product and inversely proportional to the square of the distance between their centers:

$$
F = G\frac{m_1 m_2}{r^2}
$$

The constant $G$ is extremely small, so you notice the force only when at least one of the masses is huge.

**Example 1.** Two people of 70 kg are 1 m apart. $F = 6.67 \times 10^{-11} \times \frac{70 \times 70}{1} = 3.3 \times 10^{-7}$ N. The weight of a grain of fine sand is more than that.

### What does the square do?

| Distance | Force |
| --- | --- |
| $r$ | $F$ |
| $2r$ | $F/4$ |
| $3r$ | $F/9$ |
| $r/2$ | $4F$ |

Many problems can be solved with this table alone, without $G$ and without a calculator.

The two forces are equal and opposite. You pull the Earth upward with exactly the same force with which it pulls you down. It doesn't move noticeably because its mass is enormous.

## Where does $g$ come from?

Your weight is the attraction of the planet: $mg = G\frac{Mm}{r^2}$. The mass $m$ cancels:

$$
g = G\frac{M}{r^2}
$$

**Example 2. Weighing the Earth.** With $g = 9.8$ m/s² and $R = 6.37 \times 10^6$ m:

$$
M = \frac{gR^2}{G} = \frac{9.8 \times (6.37 \times 10^6)^2}{6.67 \times 10^{-11}} = 5.96 \times 10^{24} \text{ kg}
$$

That is how Cavendish's experiment weighed the planet.

**Example 3. Another planet.** Mars has a mass of 0.107 times that of the Earth and a radius of 0.532 times. Its gravity is $g_M = 9.8 \times \frac{0.107}{0.532^2} = 3.7$ m/s². You don't need $G$. Comparing with the Earth is faster and has fewer powers of ten.

## What is the difference between mass and weight?

The **mass**, in kilograms, is the amount of matter, and it is the same everywhere. The **weight**, in newtons, is a force, $F_g = mg$, and it depends on where you are.

An astronaut with their suit has a mass of 120 kg. On Earth the weight is 1,176 N. On the Moon, where $g = 1.62$ m/s², it is 194 N. If they push a heavy cart on the Moon, it is just as hard to accelerate as on Earth, because that depends on its mass. Lifting it, however, is six times easier.

## How does gravity change with height?

At a height $h$ the distance to the center is $R + h$:

$$
g_h = g_0\left(\frac{R}{R + h}\right)^2
$$

**Example 4.** The International Space Station orbits at about 400 km. $g = 9.8\left(\frac{6{,}370}{6{,}770}\right)^2 = 8.68$ m/s². That is 89% of the gravity on the ground!

### Then why do astronauts float?

Because they are falling, and so is the station, together, with the same acceleration. In an elevator whose cable has broken you would float too. The station moves sideways at 7.7 km/s, so fast that while it falls the surface of the Earth curves away beneath it, and it never arrives. There is no lack of gravity there. Without gravity, the station would leave in a straight line.

## How does an orbit give you the mass of the planet?

For a circular orbit, gravity is the centripetal force: $G\frac{Mm}{r^2} = m\frac{v^2}{r}$. With $v = \frac{2\pi r}{T}$ you get

$$
M = \frac{4\pi^2 r^3}{G T^2}
$$

**Example 5. Weighing the Sun.** The Earth is $1.50 \times 10^{11}$ m from it and takes a year, $3.16 \times 10^7$ s. $M = \frac{4\pi^2 (1.50 \times 10^{11})^3}{6.67 \times 10^{-11} \times (3.16 \times 10^7)^2} = 2.0 \times 10^{30}$ kg.

## Your turn

**What happens to the force of gravity between two bodies if the distance between them triples?** It becomes nine times smaller, because it depends on the inverse of the square of the distance.

**Who pulls harder, the Earth on you or you on the Earth?** Both forces have the same size and opposite directions. The effect is different because the masses are.

**What changes when you travel to the Moon, your mass or your weight?** Your weight. Your mass is the same, but gravity there is about six times weaker.

**Why do the astronauts float in the space station if there is gravity there?** They and the station fall together around the Earth with the same acceleration, so nothing presses them against the floor.

**Which data do you need to calculate the mass of a planet with a moon?** The radius of the orbit of the moon and its period. The mass of the moon cancels.

## What to take away

Two masses attract each other with $F = Gm_1m_2/r^2$, where the distance goes from center to center. Gravity on a planet is $GM/r^2$, so it depends on the planet and on the height, and never on your mass. Weight is a force and changes with the place. An orbit is a fall that never ends, and its size and period reveal the mass at its center. When you can, compare with a known case.
