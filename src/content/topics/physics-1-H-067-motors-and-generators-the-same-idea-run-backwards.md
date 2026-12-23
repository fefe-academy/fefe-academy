---
title: "Motors and Generators: The Same Idea, Run Backwards"
level: 1
subject: physics
unit: "H"
order: 67
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Motors and generators: the same idea, run backwards."
---
Are motors and generators two different machines? Turn a coil in a magnetic field and you get electricity; push current through a coil in a magnetic field and it turns. They are not two machines. It is one machine, used in opposite directions.

This lesson is about both, and about what happens when you change your
mind halfway through.

## How does a motor work?

A motor is the more immediately useful of the two.

**A current-carrying conductor in a magnetic field experiences a force.**
That force is called the **motor effect**, and it is what makes every
electric motor turn.

The force is at right angles to both the current and the field. 
**Fleming's left-hand rule** gives the direction: point the first finger
along the field, the second along the current, and the thumb gives the
direction of the force.

A single wire in a field gets pushed sideways. Put it in a coil, and
the two sides of the coil get pushed in opposite directions — which
produces a **turning force** rather than a sideways one.

That is a motor. In a real one, the **coil is the armature**, turning
between the poles of a permanent magnet or an electromagnet.

## How does a generator work?

The generator is the same thing run backwards.

**A coil turning in a magnetic field has a changing magnetic flux through
it, and by Faraday's law that induces a current.**

Turn it faster and the induced current is bigger. That is a generator,
and it is how nearly all the world's electricity is made.

Here is the symmetry that ties it together:

**Every motor has a generator inside it, and every generator has a motor
inside it.**

Turn the shaft of a motor by hand and it becomes a generator — that is
exactly how regenerative braking works in a car and in an elevator. The
motor, driven backwards, generates a current that opposes the motion and
slows the vehicle down, putting the energy back into the battery.

The reason the two are interchangeable is deeper than convenience.
**The motor effect and electromagnetic induction are two sides of the
same law.**

- A current in a field produces a force.
- A force moving a conductor produces a current.

Neither is more fundamental. They are the same relationship between
charge, motion and field, read in opposite directions.

## What is the difference between AC and DC?

**A simple generator produces alternating current.** The coil passes the
magnet, the flux reverses, and the current reverses with it. That is
what happens in the generators of a power station, and in most bicycle
dynamos too.

**A DC motor needs some help.** With a steady current, a coil in a field
only turns until it faces across the field, and there it stops. The
current has to be reversed every half turn to keep the push going the
same way around.

Many motors run straight from AC, including most of the ones in
factories and washing machines. When one kind of current has to be
turned into the other, the bridge between them is one of these:

**A commutator**, in a DC motor or an old DC generator. It is a split
ring that swaps the connections to the coil every half turn. In a motor
that keeps the turning force going the same way around, and in a
generator it makes the output DC.

**Rectifiers**, in everything modern. They turn AC into DC with
electronics, which is why you can now use a generator's output directly
in electronics.

**Inverters** do the reverse, turning DC into AC. Every modern
electric car and every solar inverter has one.

## How efficient are motors and generators?

There is one number worth knowing, because it explains why the
answer to "which is better" is not simple.

**Electric motors are typically 90% efficient.** A good modern motor
converts nine tenths of the electrical energy into mechanical energy, and
the remaining tenth becomes heat in the windings and bearings.

**Generators are also typically 90% efficient**, and the giant ones in
power stations do even better, with the losses in the windings, the
bearings and the iron core.

Neither has the advantage on efficiency. What decides it is the
application.

**A generator is better where the motion already exists.** A bicycle
dynamo, a wind turbine, a hydroelectric turbine — all of them have
something turning already, and the generator takes its energy from that
motion.

**A motor is better where you need the motion.** Electric motors are
so efficient that electrifying transport saves a great deal of energy: an electric car needs far less of it than a combustion one, because the combustion engine throws away most of its energy as heat.

## Which is better for a given application?

**Electric motors:** in everything from a toothbrush head to a train.
In a car, for the traction motors, the windows, the wipers, the seats,
the fans.

**Generators:** in every power station, in bicycle dynamos, in
wind turbines, in the alternator of every car, and in a hand crank.

**Both together:** regenerative braking, in cars, in elevators, in
cranes, and in roller coasters.

## How hard is the wire pushed?

The motor effect has a size, and it is worth writing down.

$$
F = BIL
$$

$B$ is the field in tesla, with $I$ the current in amps and $L$ the
length of wire inside the field.

*Step one, find the question:* the force on one side of a motor coil, in
newtons.

*Step two, the givens:* the field is 0.30 T, the current is 2.0 A, and the
wire in the field is 0.15 m long.

*Step three, the equation:* $F = BIL$.

*Step four, the arithmetic:* $F = 0.30 \times 2.0 \times 0.15 = 0.090$ N.

*Step five, the check:* 0.090 N is the weight of about 9 grams, roughly
a large coin, and that is the right size for one wire in a small motor.
Tesla times amps times meters is newtons.

## What is the current that fights back?

A running motor is also a generator, and the voltage it makes points
against the supply. A 12-volt motor with a 2.0-ohm winding would take
$12/2.0 = 6.0$ A with its shaft held still, and once it spins fast enough to
make 9.0 V back it takes $(12 - 9.0)/2.0 = 1.5$ A. That is why a motor
takes its largest current at the moment it starts, and why a stalled motor
gets hot.

## Your turn

**What is a motor, and which way does the energy flow through it?** A machine that turns electrical energy into mechanical energy. It works from the force between a current-carrying conductor and a magnetic field.

**What is a generator, and what has to happen for it to work?** The same thing run backwards. A coil turned in a magnetic field pushes charge along the wire, and that is where the electricity comes from.

**What is the practical difference between AC and DC here?** A DC motor
uses a commutator to keep the turning force going the same way around,
and an AC generator produces alternating current naturally, without any
commutator at all. Big power stations make AC, and many small motors run
on DC.

**Why is the answer to which is better not simple?** Because the efficiencies differ and so do the applications. A motor is very efficient and a generator is very efficient, but they are efficient at opposite things, and the right choice depends entirely on what you are doing.

**Where do you meet each of them?** Electric motors in everything from a toothbrush head to a train, and generators in every power station and in the dynamo of a bicycle. They are the same machine.

## What to take away

A current in a field produces a force, and a changing field produces a
current — the same law, read both ways. A motor and a generator are one
machine used in opposite directions, and each contains the other. Power
stations make AC, batteries and many small motors work with DC, and the
bridge between the two is a commutator, a rectifier or an inverter.
