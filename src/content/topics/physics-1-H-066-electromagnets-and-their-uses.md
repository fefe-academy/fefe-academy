---
title: "Electromagnets and Their Uses"
level: 1
subject: physics
unit: "H"
order: 67
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A magnet you can switch on and off, and the machines that are built around it."
---
How does a crane at a scrap yard lift a car engine with a magnet and then drop it? Nothing is burning, nothing is moving mechanically. When the operator wants to drop it, the magnet simply stops being a magnet.

This lesson is about the electromagnet, and the machines built on it.

## How does an electromagnet work?

**An electromagnet is a coil of wire around a soft iron core, carrying
a current.**

Here is the reason the core matters so much.

The current in the coil makes a magnetic field — the right-hand grip
rule, circles around each turn of wire. Those circles stack up along the
coil, and inside it they all point the same way, so the coil produces a
field like a bar magnet.

**The iron core concentrates it.** The iron's magnetic domains line
up with the field and add their own contribution. The result is far
stronger than the bare coil.

The word that matters here is **soft**. Soft iron is *soft* magnetic:
it magnetizes easily and it **loses its magnetism as soon as the current
stops**. That is exactly what you want in an electromagnet — the magnet
must disappear when you switch off.

## Why are electromagnets better than permanent magnets?

**A permanent magnet has a fixed field.** It is always on. It can never
be switched off.

**An electromagnet's strength depends on the current.** More current,
stronger magnet. Zero current, no magnet.

**An electromagnet can have its poles reversed.** Reverse the current
and the north and south swap over. A scrap-yard crane uses that to let
go cleanly: a brief reverse current wipes out the magnetism left in the
iron, so the last pieces of scrap fall off.

**An electromagnet can be moved and shaped.** You can put the pole
where you want it — through a pipe, around a core, at the end of a
fork.

## What are electromagnets used for?

The uses are everywhere, because the property — *on when you want it
on* — is so useful.

**Scrap-yard cranes.** The magnet can be moved over a load, switched on,
and lifted. It is switched off to drop it. No need to line up a
mechanical grab.

**Electromagnetic locks.** A door frame with a coil in it. The current
holds a metal plate in the frame. Remove the power and the door is free.
Fire safety: the lock releases if the power fails.

**Relays.** A small current through a coil pulls a lever that switches a
much larger current elsewhere. This is how a thermostat switches a
heater, and how the key of a car switches the starter motor.

**Circuit breakers and RCDs.** A current surge causes a small solenoid to
trip a switch.

**Electric motors.** A current in a coil in a magnetic field produces a
turning force. Almost every electric motor is an electromagnet pushing
against a permanent magnet, or against another electromagnet.

**Speakers and microphones.** A coil in a magnetic field moves when the
current changes — producing sound. In a microphone, the coil moves
when the sound does, inducing a current. **The same mechanism, run
backwards.**

**MRI scanners.** A very strong electromagnet makes the hydrogen nuclei in
your body line up, and a radio pulse knocks them out of alignment. As
they settle back, they emit a signal that becomes the image.

**Maglev trains.** Electromagnets in the train and in the track. The
train is pulled toward a rail, or pushed away from it, and it never
touches the track — so there is no friction and no wear.

**The electric bell and the old telephone.** In a bell, an electromagnet
pulls a striker against a gong. The movement breaks the circuit, the
striker springs back, and it all starts again. In the earpiece of an old
telephone, an electromagnet moved a thin metal disk, and the disk moved
the air.

## How does a relay work in detail?

The relay deserves its own moment, because it is the idea that let one
circuit control another.

**A relay is an electrically operated switch.** A small current through
its coil magnetizes an armature. The armature moves and closes a
completely separate contact — one that can be on a different circuit, at
a different voltage, carrying a much larger current.

A five-volt control signal can switch a 240-volt heating element.

That means the logic of a circuit never has to carry the power. The
signal wires stay small, cheap and low-voltage, while the power circuit
does the work.

**Some of the first computers were built out of relays.** Each relay was
either open or closed, which is a single bit, and chains of them
switched each other on and off to do arithmetic. A modern processor does
the same job with billions of transistors, which have no moving parts.

## How strong is the field?

The field of a coil can be worked out, and it depends on the current
and on how tightly the turns are packed:

$$
B = \mu_0 n I
$$

$n$ is the turns per meter, and $\mu_0$ is $1.26 \times 10^{-6}$ T·m/A.
That is the field of the bare coil, and the core multiplies it.

*Step one, find the question:* the field inside a relay coil of 400 turns on a 0.20 m core at 2.0 A.

*Step two, the givens:* $N = 400$, $L = 0.20$ m, $I = 2.0$ A, and
$\mu_0 = 1.26 \times 10^{-6}$ T·m/A.

*Step three, the equation:* $n = N / L$, then $B = \mu_0 n I$.

*Step four, the arithmetic:* $n = 400 / 0.20 = 2000$ per meter, and $B = (1.26 \times 10^{-6})(2000)(2.0) = 5.0 \times 10^{-3}$ T.

*Step five, the check:* the Earth's field is about $5 \times 10^{-5}$ T, so this coil is a hundred times stronger, and at 4.0 A it gives 0.010 T, exactly double.

## Where does the formula stop working?

The equation says the field grows without limit as the current grows,
and the iron core is the reason it does not. Once every domain in the
core is lined up, more current adds almost nothing to the field. The
extra current turns into heat instead, so a big electromagnet is limited by
its cooling.

## What are the things to be careful of?

There are a few practical points.

**The coil heats up.** Current through a resistance produces heat, and a
solenoid is a resistance. Electromagnets need cooling, and there is
a limit to how much current they can carry.

**They need a current to hold.** A permanent magnet holds with no power.
An electromagnet holding a load uses electricity the whole time.

**They let go if the power fails.** Anything hanging from an
electromagnet falls the moment the current stops, so a crane that uses
one needs a backup supply or a clear space underneath.

## Your turn

**What is an electromagnet, and what is it made of?** A coil of wire around a soft iron core, carrying a current. The current makes the core magnetic, and the core makes the field far stronger than the bare coil would.

**Why does the core matter so much?** Because soft iron is easily magnetized and just as easily demagnetized. The field is strong while the current flows and gone the moment it stops.

**Why are electromagnets better than permanent magnets?** Because they switch on when you want them on and off when you want them off, and you can make them stronger by turning the current up. A permanent magnet cannot do either.

**What is a relay, and how does it let a small current control a large
one?** An electrically operated switch. A small current through its coil
moves the contacts, so a tiny current can switch a much larger one in a
completely separate circuit.

**What are the practical points to be careful of?** The coil heats up,
because a current flows through its resistance the whole time it is on,
so big electromagnets need cooling. The magnet also needs power to keep
holding, and it drops its load if the power fails.

## What to take away

A coil of wire around a soft iron core makes an electromagnet, and the
core is what concentrates the field. Because its strength follows the
current, it can be switched on and off, reversed and moved — and that is
why it beats a permanent magnet for anything that needs controlling.
