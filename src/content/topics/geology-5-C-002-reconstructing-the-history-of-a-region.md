---
title: "Reconstructing the History of a Region"
level: 5
subject: geology
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Putting a region back together is a detective story with a fixed method. Here is the sequence, and the reasoning that goes with each step."
---
Reconstructing the history of a region is the synthesis that geology exists to do, and it has a fixed method that has not changed much in a century.

And the method is not "interpret the rocks". And it is: establish the stratigraphic framework, establish the structure, establish the age, and then explain it all with a mechanism.

## Step one: the stratigraphic framework

And the first job is to work out what is there. And that means going to the map, and identifying the units, and working out their order, and working out their distribution.

And the key output is a **correlation table**, in which every unit in the area is listed against every other unit, and every intersection is marked with the relation that holds there: the unit above is younger, the unit below is older, the two are equivalent, or the two are in unconformable contact.

And that table is the skeleton of the reconstruction, and it is built entirely from the principles, and it requires no ages at all.

And then the **stratigraphic column**, a standard diagram showing the units in order with their thicknesses and their fossil content, is drawn for the area, and it is the object on which the rest of the work is done.

## Step two: the structure

And the second job is the geometry.

And the **map pattern** is examined first, because the pattern of the outcrops is the most reliable evidence of the structure there is. And a sequence that repeats across a belt of parallel ridges and valleys is a fold, and a sequence that widens in one direction is a fault, and a sequence that has a consistent strike and dip over a wide area is a homocline.

And then the **cross-sections** are constructed, and the structures are projected into them, and the three-dimensional geometry is assembled.

And the key is the **structural depth**, or the level at which the units become flat or inverted, and it is where the deformation dies out, and it is the single most useful number in a structural interpretation.

## Step three: the age

And only now do the absolute dates come in, and their role is to constrain.

And there are three things the dates can do. And they can **anchor** the sequence, by dating a volcanic unit at a specific level and so fixing the age of everything below it.

And they can **test** the structural interpretation, because a structure that requires 50 million years of deformation between two dated units when the rocks are only 10 million years old is wrong.

And the **magnetic polarity** deserves a mention here, because it is a very powerful correlation tool in the younger record.

## Step four: the mechanism

And the last step is the hardest, and it is where the reconstruction becomes a scientific argument rather than a description.

And the question is: **what process produced this?** And the answer has to be consistent with the timing, the structure and the geochemistry all at once.

And the competing hypotheses for a particular belt of metamorphic rock might be: a collision between two continents, a hot spot passing, or a large intrusion.

And there are two errors to avoid. And the first is **uniqueness**, and the mistake of believing that one interpretation has been found when the evidence does not discriminate between two.

## Worked calculation: the construction of a balanced section

And here is the calculation that is at the heart of the structural reconstruction.

### Worked calculation

And take a fold with a wavelength of 8,000 meters and an amplitude of 2,000 meters, and the beds are of constant thickness.

And the **structural depth** of a fold, in the simplest sinusoidal case, is related to the wavelength by an empirical relationship, and the rule of thumb that structural planners use is

$$
D \approx \frac{\lambda}{4\pi} \quad \text{to} \quad \frac{\lambda}{2\pi}
$$

And for a wavelength of 8,000 meters, that gives a structural depth between $8000/12.57 = 637$ meters and $8000/6.28 = 1274$ meters.

And that is the scale over which the deformation dies out, and it is the depth below which the beds are effectively undeformed.

### Worked calculation: the thickness of a folded bed

And now the check that a real cross-section demands.

And take a bed of true thickness $t$ folded into a fold with a wavelength $\lambda$ and an amplitude $A$, and the beds are parallel.

And the relationship between the true thickness, the bed length and the fold amplitude is

$$
L = \lambda \frac{\arcsin(A/R)}{\pi} \times 2
$$

And that is getting complicated, so the practical method is the one that field geologists actually use, which is the **outcrop width** method.

And the formula for the outcrop width of a bed on a dip slope is

$$
W = \frac{t}{\sin(\beta)}
$$

And where $t$ is the true thickness and $\beta$ is the angle between the bed and the slope.

And the practical value of the formula is that it is easy to apply in reverse. And you measure the outcrop width $W$ on the map, and you know the dip of the bed and the dip of the slope, and you solve for the thickness.

And take a bed 30 meters thick, dipping at 20 degrees, on a slope of 10 degrees. And the angle between the bed and the slope is 10 degrees, and so $W = 30/\sin 10 = 30/0.174 = 173$ meters.

And take the same bed where the slope is 35 degrees and the bed dips at 20 degrees, so the angle between them is 15 degrees, and $W = 30/0.259 = 116$ meters.

And that is the practical trap. And the same bed outcrops at 173 meters on one slope and 116 on another, and if you assumed the outcrop width was constant you would get the thickness wrong by 50 percent, and that is exactly the error that a geological map is designed to avoid, because the map shows the outcrop width changing.

## Your turn

**What goes into a correlation table?** Every unit in the area listed against every other unit, with each intersection marked by the relative age relation, and it is built entirely from the principles without any ages.

**Why is the map pattern the most reliable evidence of structure?** Because the outcrop pattern is a direct projection of the three-dimensional structure onto the horizontal surface, and a repeating parallel pattern cannot be produced by any other geometry.

**What is the structural depth, and why is it useful?** The level below which the deformation dies out, and it sets the scale of the tectonic structure and the limit of how far the folding can be traced.

**A bed of true thickness 40 meters has an outcrop width of 200 meters on a slope. What is the true thickness if the angle between the bed and the slope is 12 degrees?** $t = W \sin\beta = 200 \times 0.208 = 41.6$ meters.

**Name the two errors in the final interpretive step?** Uniqueness, the mistake of believing one interpretation has been found when the evidence does not discriminate, and causal overreach, the mistake of asserting a mechanism that is consistent but not actually supported.

## What to take away

Reconstructing a region follows a fixed sequence: establish the stratigraphic framework with a correlation table and a stratigraphic column, establish the structure from the map pattern and the cross-sections, bring in the ages to anchor and to test, and then supply a mechanism that fits the timing, the geometry and the chemistry at once. The correlation table is built from the principles alone and needs no dates. The map pattern is the most reliable structural evidence there is, and the structural depth sets the scale of the whole structure. The outcrop width formula $W = t/\sin\beta$ is the field check on the geometry, and the same bed can outcrop at 173 meters on one slope and 116 on another. And the two errors to avoid are uniqueness and causal overreach.
