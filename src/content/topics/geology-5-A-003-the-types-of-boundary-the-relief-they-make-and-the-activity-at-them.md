---
title: "Boundary Types, the Relief They Make, and Their Activity"
level: 5
subject: geology
unit: "A"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Three boundary types, and from each one a predictable relief, a predictable set of earthquakes, and a predictable kind of volcano."
---
What do Earth's active mountain belts, deep ocean trenches, volcanic island arcs, transform valleys and earthquake belts have in common? Every active mountain belt, every deep ocean trench, every volcanic island arc, every transform valley and every earthquake belt on Earth sits on one of three kinds of plate boundary. Each boundary type produces its own relief and its own activity, and the mapping between them is close to deterministic.

This lesson puts the three together in one framework, because at this level the boundary is the organizing principle of the whole of geomorphology and hazard.

## What are the three types and their geometry?

The classification rests on the relative motion of the plates, and the geometry that follows from it is what sets everything else.

A **divergent boundary** has plates moving apart, and it has a **central rift valley** at the spreading axis, flanked by **normal faults** that tilt away from the axis, and the relief is a broad, low, submarine mountain range.

A **convergent boundary** has plates coming together, and it has a **trench** on the subducting side and a **volcanic arc** on the overriding side, and the relief ranges from the deepest point on Earth to the highest mountains on Earth.

A **transform boundary** has plates sliding past each other, and it has a **linear valley** along the fault because the fault zone is crushed and fractured and the streams preferentially cut into it.

## What relief does each boundary type make?

The numbers are worth having.

A mid-ocean ridge stands 2,000 to 3,000 meters above the abyssal plains, and the ridge axis is a rift valley 1 to 2 kilometers deep and 10 to 30 kilometers wide.

A deep ocean trench reaches 10,925 meters at the Mariana Trench, and the typical trench depth is 6,000 to 8,000 meters, and the trench marks the subduction of old, cold, dense oceanic lithosphere.

The volcanic arc on the overriding side stands 1,000 to 4,000 meters, and behind it, in the continental case, the Cordilleran orogen rises to 6,000 to 8,000 meters, and the collision orogen rises to 8,000 to 9,000 meters in the Himalaya.

The transform valley is the smallest of the three in relief terms, because a transform boundary makes almost no relief directly. The San Andreas valley is only a few kilometers wide and about a kilometer deep, and the mountains on either side of it are made by the folding and uplift associated with the restraining bends in the fault.

## What activity happens at each boundary type?

The activity divides into three kinds: earthquakes, volcanoes and deformation.

**Earthquakes** occur at all three boundary types, and the difference is the mechanism. At a divergent boundary the earthquakes are **normal** faults, small, and shallow. At a transform boundary they are **strike-slip**, and they can be large, because a transform fault is a single large fault with no length limit imposed by the lithosphere.

The **volcanoes** are the sharpest discriminator. **Basaltic** volcanism happens at divergent boundaries, and **arc** volcanism happens at convergent boundaries, and the composition difference is not in the source but in the process, because the fluids released from the subducting slab lower the melting point of the mantle wedge and so a larger fraction of it melts.

**Deformation** differs too. Divergent boundaries extend, convergent boundaries shorten, and transform boundaries neither, and the shortening at convergent boundaries is what thickens the crust and builds the orogen.

## How do you calculate a convergent boundary's geometry?

Here is the calculation that ties the boundary geometry to the relief.

### How deep is the slab beneath the volcanic arc?

Take a subduction zone where the oceanic plate descends at 30 degrees. The trench is at 7,000 meters depth, and the volcanic arc is 400 kilometers from the trench.

The depth of the slab beneath the arc is

$$
d = L \sin\theta
$$

Where $L$ is the horizontal distance from the trench to the arc, which is 400 kilometers, and $\theta$ is the dip.

$d = 400 \times \sin 30 = 400 \times 0.5 = 200$ kilometers.

That is the standard result: the slab is at about 100 to 200 kilometers depth beneath the volcanic arc, and that is exactly the depth range in which the mantle wedge partially melts and the arc magma forms, because the slab has released its fluids by then.

The same calculation with a 45 degree dip gives $d = 400 \times 0.707 = 283$ kilometers, which puts the slab deeper beneath the arc, and the melting zone is correspondingly farther back.

### How do you calculate a megathrust's slip rate?

Now the earthquake calculation, which is the one that matters for hazard.

Take a subduction zone where the plate convergence rate is 8 centimeters per year, and the megathrust is 500 kilometers long and dips at 20 degrees.

The **slip rate** on the fault is the convergence rate projected onto the fault plane, and it is reduced by the sine of the dip:

$$
v_{\text{slip}} = v_{\text{conv}} \cos\theta
$$

$v_{\text{slip}} = 8 \times \cos 20 = 8 \times 0.94 = 7.5$ centimeters per year.

The **seismic moment** of a great earthquake on that fault is $M_0 = \mu A \Delta$, where the rupture area is the fault length times the down-dip width.

Take a down-dip width of 150 kilometers, so $A = 500 \times 150 = 75,000$ square kilometers, which is $7.5 \times 10^{10}$ square meters.

Take the maximum plausible slip for a great earthquake as 20 meters, and the rigidity as $3 \times 10^9$ pascals.

$M_0 = 3 \times 10^9 \times 7.5 \times 10^{10} \times 20 = 4.5 \times 10^{21}$ N m.

The moment magnitude is $\frac{2}{3}(\log_{10}(4.5 \times 10^{21}) - 9.1) = \frac{2}{3}(21.65 - 9.1) = \frac{2}{3}(12.55) = 8.37$.

That is a great earthquake, and it is the kind of event that makes mountain belts.

## Your turn

**What kind of fault produces the earthquakes at each boundary type?** Normal faults at divergent boundaries, strike-slip faults at transform boundaries, and reverse or thrust faults at convergent boundaries.

**Why is the transform boundary the one that produces the largest earthquakes on a single fault?** Because a transform fault has no length limit imposed by the lithosphere, unlike a normal fault in the thin oceanic crust or a subduction zone limited by the slab.

**Calculate the depth of the slab beneath the volcanic arc where the arc is 300 kilometers from the trench and the dip is 45 degrees?** $300 \times \sin 45 = 300 \times 0.707 = 212$ kilometers.

**Why is the arc magma more silica-rich than the ridge magma?** Because the fluids released from the subducting slab lower the melting point of the mantle wedge, so a larger fraction of it melts, and partial melting enriches the melt in silica.

**A convergent boundary has a convergence rate of 6 centimeters per year and a dip of 30 degrees. What is the slip rate on the fault?** $6 \times \cos 30 = 6 \times 0.866 = 5.2$ centimeters per year.

## What to take away

Each boundary type has a characteristic geometry, a characteristic relief and a characteristic activity. Divergent boundaries make a rift valley flanked by normal faults and a low submarine ridge; convergent boundaries make a trench on one side and a volcanic arc on the other, and behind the arc either a cordillera or, in a collision, the highest mountains on Earth; transform boundaries make a linear valley along a crushed fault zone. The earthquakes differ by mechanism: normal at divergent, strike-slip at transform, and the great megathrust thrust earthquakes at convergent. The slab sits at 100 to 200 kilometers beneath the volcanic arc, which is where the fluids have lowered the mantle melting point and the arc magma forms. A 500-kilometer megathrust with a 7.5 centimeter per year slip rate carries a seismic moment of $4.5 \times 10^{21}$ N m, a moment magnitude of 8.4.
