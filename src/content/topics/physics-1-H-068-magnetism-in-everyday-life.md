---
title: "Magnetism in Everyday Life"
level: 1
subject: physics
unit: "H"
order: 69
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "The compass, the fridge magnet, the card reader, the speaker, and the Earth itself."
---
Where does magnetism turn up in ordinary life? In the Earth's magnetic field, a fridge magnet, the chip on your credit card, the magnet in a loudspeaker, and the brake on a train.

This lesson is the last of the magnetism unit, and it is about where all
of this turns up in ordinary life.

## What is the Earth's magnetic field?

First, the biggest magnet of all — and it is not a magnet in the
ordinary sense at all.

**The Earth is not permanently magnetized like a bar magnet.** It behaves
more like a giant solenoid, and the source is inside it: the outer core
is liquid iron, and its movement — convection, driven by the heat from
the core — generates a current. **A current makes a magnetic field.**

That is why the Earth's field reverses. Every few hundred thousand
years the polarity flips, and the last flip was about 780,000 years ago.

**The Earth's magnetic field is tilted.** The magnetic poles are not
the same as the geographic poles. The magnetic north pole is in
the Arctic, and it wanders, at present from Canada toward Siberia. It sped up to about 50 km a year in the 2000s, and since about 2020 it has slowed to about 35 km a year.

That is why a compass does not point exactly at true north. The
difference is the **magnetic declination**, and it varies from place to
place and over time.

## How does a compass work?

A compass is a tiny magnet, and it works because of everything in the
last two lessons.

**A magnetic compass consists of a magnetized needle pivoted so that it
turns almost without friction.** The needle is a small magnet with its
own north and south poles. The Earth's field exerts a torque on it, and
it turns to align.

Note the detail: it aligns because of the *torque*. The needle does
not simply feel a push north — it feels a turning, because the field
acts on both poles of the needle, and the two forces are in opposite
directions at opposite ends.

**Why the compass points north** is not obvious, and there is a detail
that trips people up. The Earth's magnetic **north** pole is actually a
*magnetic south* pole, physically. It is called north because it is the
pole that points toward the geographic north.

The north-seeking pole of the compass is attracted to it.

## How does a fridge magnet work?

**A flexible fridge magnet is magnetized in narrow stripes, with north
and south poles side by side.** That pushes most of the field out of one
face, so the magnet grips well when it lies flat against steel and
hardly at all a few millimeters away. That is why a thin one holds up a
postcard and lets go of a thick stack of paper.

The reason it sticks to the fridge and not the wooden cabinet is
ferromagnetism: the fridge door is steel, and the cabinet is not.

## What are the things you do not think about?

**The card reader.** Every contactless payment card and many travel
cards have a small coil of wire inside, and the reader sends a rapidly
changing magnetic field through it. The chip in the card responds, and
the field it sends back is what the reader detects. **No contact at
all.** That is induction at work, and it is why you just have to hold
the card near the machine.

**The loudspeaker.** A permanent magnet with a gap in it, and a coil
sitting in the gap. The current in the coil changes with the music, and
the coil moves. The coil pushes the cone, and the cone moves the air.
**A microphone is the same thing backwards.**

**The hard drive.** The data is written as magnetized patterns on a
spinning platter, and read back by a head that does the same job as the
read head of a tape deck.

**The magnetic strip on a bank card.** Three tracks of magnetized
particles encoding your account details.

**The induction cooktop.** A coil under the glass carries a rapidly
changing current, and the changing magnetic field induces a current in
the cooking pot itself. The pot gets hot because the current heats it.
The cooktop is cool; the pot is hot.

**The brake on a train.** Some high-speed trains use **eddy current
braking**: a magnet moving over a conducting plate induces currents in
the plate, and by Lenz's law those currents oppose the magnet's motion.
No contact, no wear.

**The compass on a phone.** A sensor chip called a magnetometer measures
the Earth's field, and that is how the phone knows which way you are
facing. Which way is up comes from a different sensor, the
accelerometer. The magnetometer does the same job as a ship's compass,
with no needle at all.

**RFID tags.** The tag in a product label has a coil in it, and the
reader's field induces a current in it. That current powers the chip,
and the chip's response is picked up as a change in the field.

## What is the law behind all of it?

Every one of those devices runs on the same equation, and it says that
the voltage induced in a coil is the number of turns times how fast the
flux through each turn is changing:

$$
\mathcal{E} = N \frac{\Delta \Phi}{\Delta t}
$$

*Step one, find the question:* the voltage induced in a card's coil as the reader's field switches on.

*Step two, the givens:* 100 turns, a flux change of $2.0 \times 10^{-4}$ Wb per turn, and 0.010 s to do it in.

*Step three, the equation:* $\mathcal{E} = N \Delta \Phi / \Delta t$.

*Step four, the arithmetic:* $\mathcal{E} = (100)(2.0 \times 10^{-4}) / 0.010 = 2.0$ V.

*Step five, the check:* a card's chip runs on a couple of volts, so 2.0 V is the right order, and the same change over 0.020 s gives 1.0 V, because the equation depends on the rate.

## What can the law not tell you?

The equation gives a voltage and not a current, and the current depends
on the resistance of the coil it is driving. It says nothing about
direction, which is Lenz's law: the induced current opposes the change that
made it. That opposition is why the train brake works.

## Where does a compass needle get its magnetism?

One last question, and the answer goes all the way down to the
electrons.

**No current flows through a compass needle.** Its magnetism comes from
the magnetic moments of its own electrons, and in iron most of that
comes from a property of the electron called spin.

That is the point where this unit joins the quantum story: a magnetic
field does not need a wire. In a coil, the field comes from electrons
flowing. In a permanent magnet, it comes from the spins of the electrons
inside the atoms, lined up with each other.

That is why a magnet works in a vacuum, with no wire attached at
all.

## Your turn

**Why does a compass point the wrong way near a car?** Because the steel
body is slightly magnetized, and the currents in the wiring make fields
of their own. Close up, those local fields are stronger than the
Earth's, so the needle follows the car rather than north.

**Why does a phone's compass need calibrating?** Because the phone has
magnetic fields of its own, from the magnet in its speaker and the
currents in its circuits. The phone has to learn how large they are and
take them away from the reading before it can find north.

**Why does an induction cooktop heat the pan and not itself?** The
coil's changing field induces a current in the base of the pan. The pan
heats. The cooktop does not, because the glass is not a conductor.

**How does a contactless card work with no battery in it?** The reader's
changing field induces a current in the card's coil, and that current
powers the chip. The chip answers by changing the field slightly, and
the reader detects the change.

**Why does a fridge magnet stick to the fridge and not to a wooden cupboard?** The fridge door is steel, and the magnet's field holds on to the iron in it. Wood has almost no iron in it for the field to hold on to, so there is nothing to stick to.

## What to take away

The Earth's field comes from a current in the liquid iron core, and it
tilts and reverses. A compass works because of the torque on a
magnetized needle, and it points at a magnetic south pole that is called
north. The everyday applications — induction cooktops, card readers,
speakers, train brakes — are all the same two ideas: a current makes a
field, and a changing field makes a current.
