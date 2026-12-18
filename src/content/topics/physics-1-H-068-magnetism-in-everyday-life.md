---
title: "Magnetism in Everyday Life"
level: 1
subject: physics
unit: "H"
order: 68
status: "available"
updated: "2026-12-18"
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
years the polarity flips, and the last one was about 780,000 years ago.

**The Earth's magnetic field is tilted.** The magnetic poles are not
the same as the geographic poles. The magnetic north pole is currently
somewhere in the Arctic, and it moves — it wanders, and it has
accelerated in recent decades.

Which is why a compass does not point exactly at true north. The
difference is the **magnetic declination**, and it varies from place to
place and over time.

## How does a compass work?

A compass is a tiny magnet, and it works because of everything in the
last two lessons.

**A magnetic compass consists of a magnetized needle pivoted on a
frictionless bearing.** The needle is a small magnet with its own north
and south poles. The Earth's field exerts a torque on it, and it turns
to align.

Note the detail: it aligns because of the *torque*. The needle does
not simply feel a push north — it feels a turning, because the field
acts on both poles of the needle, and the two forces are in opposite
directions at opposite ends.

**Why the compass points north** is not obvious, and there is a detail
that catches people. The Earth's magnetic **north** pole is actually a
*magnetic south* pole, physically. It is called north because it is the
pole that points towards the geographic north.

The north-seeking pole of the compass is attracted to it.

## How does a fridge magnet work?

**A fridge magnet is a piece of magnetized material with a pattern of
north and south poles printed on it.** That is why it can hold a piece
of paper in the middle of the door rather than only at the edge — the
alternating poles grip the steel across a wide area.

The reason it sticks to the fridge and not the wooden cabinet is
ferromagnetism: the fridge door is steel, and the cabinet is not.

## What are the things you do not think about?

**The card reader.** Every contactless payment card and every travel
ticket has a small coil of wire in it, and the reader sends a magnetic
field through it. The chip in the card responds, and the field it sends
back is what the reader detects. **No contact at all.** That is induction
at work, and it is why you just have to hold the card near the machine.

**The loudspeaker.** A permanent magnet with a gap in it, and a coil
sitting in the gap. The current in the coil changes with the music, and
the coil moves. The coil pushes the cone, and the cone moves the air.
**A microphone is the same thing backwards.**

**The hard drive.** The data is written as magnetized patterns on a
spinning platter, and read back by a head that does the same job as the
read head of a tape deck.

**The magnetic strip on a bank card.** Three tracks of magnetized
particles encoding your account details.

**The induction hob.** A coil under the glass carries a rapidly changing
current, and the changing magnetic field induces a current in the
cooking pot itself. The pot gets hot because the current heats it. The
hob is cool; the pot is hot.

**The brake on a train.** Some high-speed trains use **eddy current
braking**: a magnet moving over a conducting plate induces currents in
the plate, and by Lenz's law those currents oppose the magnet's motion.
No contact, no wear.

**The compass on a phone.** The magnetometer in a phone senses the
Earth's field, which is how it knows which way is up and which way you
are facing. It is the same instrument as a ship's compass.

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

## How is a compass like a camera?

One last one, which is a nice illustration of the physics.

**A compass needle is an electric current in disguise.** The needle's
magnetism comes from the magnetic moments of its own electrons, which
come from their spin.

That is the point where this unit joins the quantum story: a magnetic
field does not need a macroscopic current. It needs **moving charge**, at
some scale. In a wire, that is electrons flowing. In a permanent magnet,
it is the electron spins inside the atoms.

Which is why a magnet works in a vacuum, and why it works with no wire
attached at all.

## Your turn

**A compass near a car.** The car's alternator and battery create a
field, and the steel body is magnetized by it. The local field overwhelms
the Earth's, and the compass points at the car rather than at north.

**A mobile phone's compass.** A magnetometer measures the Earth's
field. The phone also has a speaker with a magnet in it, and charging
adds a current. The compass needs calibrating.

**An induction hob and a pan.** The coil's changing field induces a
current in the base of the pan. The pan heats. The hob does not, because
the glass is not a conductor.

**A contactless card.** The reader's field induces a current in the
card's coil, which powers the chip, and the chip's own field is what the
reader detects.

**Why does a fridge magnet stick to the fridge and not to a wooden cupboard?** The fridge door is steel, and the magnet's field holds on to the iron in it. Wood has almost no iron in it for the field to hold on to, so there is nothing to stick to.

## What to take away

The Earth's field comes from a current in the liquid iron core, and it
tilts and reverses. A compass works because of the torque on a magnetized
needle, and it points at a magnetic south pole that is called north.
The everyday applications — induction hobs, card readers, speakers,
train brakes — are all the same two ideas: a current makes a field, and
a changing field makes a current.
