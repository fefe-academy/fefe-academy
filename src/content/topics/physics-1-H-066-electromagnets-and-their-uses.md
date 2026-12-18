---
title: "Electromagnets and Their Uses"
level: 1
subject: physics
unit: "H"
order: 66
status: "available"
updated: "2026-12-10"
video: null
duration: null
cover: "A magnet you can switch on and off, and the machine that turns a crane into a pair of tongs."
---
A crane at a scrap yard lifts a car engine with a magnet. Nothing is
burning, nothing is moving mechanically. And when the operator wants to
drop it, the magnet simply stops being a magnet.

This lesson is about the electromagnet, and the machines built on it.

## How it works

**An electromagnet is a coil of wire around a soft iron core, carrying
a current.**

And here is the reason the core matters so much.

The current in the coil makes a magnetic field — the right-hand grip
rule, circles round each turn of wire. Those circles stack up along the
coil, and inside it they all point the same way, so the coil produces a
field like a bar magnet.

**But the iron core concentrates it.** The iron's magnetic domains line
up with the field and add their own contribution. The result is far
stronger than the bare coil.

And the word that matters here is **soft**. Soft iron is *soft* magnetic:
it magnetizes easily and it **loses its magnetism as soon as the current
stops**. That is exactly what you want in an electromagnet — the magnet
must disappear when you switch off.

## Why they are better than permanent magnets

And here is the comparison that decides it.

**A permanent magnet has a fixed field.** It is always on. It can never
be switched off.

**An electromagnet's strength depends on the current.** More current,
stronger magnet. And zero current, no magnet.

**An electromagnet can have its poles reversed.** Reverse the current and
the north and south swap over, which is how a crane can hold a load on
one side and release it on the other.

**And an electromagnet can be moved and shaped.** You can put the pole
where you want it — through a pipe, around a core, at the end of a
fork.

## The uses

And the uses are everywhere, because the property — *on when you want it
on* — is so useful.

**Scrap-yard cranes.** The magnet can be moved over a load, switched on,
and lifted. And it is switched off to drop it. No need to line up a
mechanical grab.

**Electromagnetic locks.** A door frame with a coil in it. The current
holds a metal plate in the frame. Remove the power and the door is free.
Fire safety: the lock releases if the power fails.

**Relays.** A small current through a coil pulls a lever that switches a
much larger current elsewhere. This is how a thermostat or a doorbell
controls a circuit it could never carry itself.

**Circuit breakers and RCDs.** A current surge causes a small solenoid to
trip a switch.

**Electric motors.** A current in a coil in a magnetic field produces a
turning force. Every electric motor is an electromagnet pushing against
a permanent magnet, or against another electromagnet.

**Speakers and microphones.** A coil in a magnetic field moves when the
current changes — producing sound. And in a microphone, the coil moves
when the sound does, inducing a current. **The same mechanism, run
backwards.**

**MRI scanners.** A very strong electromagnet makes the hydrogen nuclei in
your body line up, and a radio pulse knocks them out of alignment. As
they settle back, they emit a signal that becomes the image.

**Maglev trains.** Electromagnets in the train and in the track. The
train is pulled towards a rail, or pushed away from it, and it never
touches the track — so there is no friction and no wear.

**The electric bell and the telephone.** Both work by an electromagnet
pulling a striker against a gong.

## The relay, in detail

And the relay deserves its own moment, because it is the idea that made
electronics possible.

**A relay is an electrically operated switch.** A small current through
its coil magnetizes an armature. The armature moves and closes a
completely separate contact — one that can be on a different circuit, at
a different voltage, carrying a much larger current.

So a five-volt control signal can switch a 240-volt heating element.

That means the logic of a circuit never has to carry the power. The
signal wires stay small, cheap and low-voltage, while the power circuit
does the work.

**And relay after relay is how a computer works.** Each one is a single
bit. A processor is millions of transistors and relays, switching each
other on and off, and that is arithmetic.

## How strong the field is

And the field of a coil can be worked out, and it depends on the current
and on how tightly the turns are packed:


$$
B = \mu_0 n I
$$


And $n$ is the turns per meter, and $\mu_0$ is $1.26 \times 10^{-6}$ T·A⁻¹.
And that is the field of the bare coil, and the core multiplies it.

*Step one, find the question:* the field inside a relay coil of 400 turns on a 0.20 m core at 2.0 A.

*Step two, the givens:* $N = 400$, $L = 0.20$ m, $I = 2.0$ A, and $\mu_0 = 1.26 \times 10^{-6}$ T·A⁻¹.

*Step three, the equation:* $n = N / L$, then $B = \mu_0 n I$.

*Step four, the arithmetic:* $n = 400 / 0.20 = 2000$ per meter, and $B = (1.26 \times 10^{-6})(2000)(2.0) = 5.0 \times 10^{-3}$ T.

*Step five, the check:* the Earth's field is about $5 \times 10^{-5}$ T, so this coil is a hundred times stronger, and at 4.0 A it gives 0.010 T, exactly double.

## Where the formula stops working

And the equation says the field grows without limit as the current grows,
and the iron core is the reason it does not. And once every domain in the
core is lined up, more current adds almost nothing to the field. And the
extra current turns into heat instead, so a big electromagnet is limited by
its cooling.

## The things to be careful of

And there are a few practical points.

**The coil heats up.** Current through a resistance produces heat, and a
solenoid is a resistance. So electromagnets need cooling, and there is
a limit to how much current they can carry.

**They need a current to hold.** A permanent magnet holds with no power.
An electromagnet holding a load uses electricity the whole time.

**And they can be demagnetized or damaged.** A strong field, or a
reversed field applied too quickly, can reduce the magnetism of a magnet
— which is why loudspeaker magnets are designed to withstand it.

## Your turn

**What is an electromagnet, and what is it made of?** A coil of wire around a soft iron core, carrying a current. And the current makes the core magnetic, and the core makes the field far stronger than the bare coil would.

**Why does the core matter so much?** Because soft iron is easily magnetized and just as easily demagnetized. And so the field is strong while the current flows and gone the moment it stops.

**Why are electromagnets better than permanent magnets?** Because they switch on when you want them on and off when you want them off, and you can make them stronger by turning the current up. And a permanent magnet cannot do either.

**What is a relay, and how does it let a small current control a large one?** An electrically operated switch. And a small current through its coil moves the contacts, so a tiny current can control a much larger one, and that is the idea that made electronics possible.

**What are the practical points to be careful of?** That the coil heats up, because the current through it stays high. And relays are rated for much more than the control current, and they need a small voltage to work at all.

## What to take away

A coil of wire round a soft iron core makes an electromagnet, and the
core is what concentrates the field. Because its strength follows the
current, it can be switched on and off, reversed and moved — and that is
why it beats a permanent magnet for anything that needs controlling.
