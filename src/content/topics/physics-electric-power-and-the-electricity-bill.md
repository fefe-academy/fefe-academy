---
title: "Electric Power and the Electricity Bill"
level: 2
subject: physics
unit: "E"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "What costs more, a hair dryer for ten minutes or a lamp all night? Learn to read a label and a bill, and to work out the price of anything you plug in."
---
Your hair dryer says 2,000 W and your LED lamp says 8 W. Everybody knows that the dryer "uses more". But the dryer runs for five minutes and the lamp for five hours. At the end of the month, which of them has cost more? You can't tell from the watts alone, and the electric company knows it.

## What is electric power?

**Power** is how much energy a device uses each second. Its unit is the **watt**: $1 \text{ W} = 1 \text{ J/s}$. A 2,000 W dryer turns 2,000 joules of electrical energy into heat and wind every second.

In a circuit, each coulomb carries an energy that is given by the voltage, and the current tells you how many coulombs pass in a second. Multiply, and you have the joules per second:

$$
P = V\,I
$$

**Example.** What current does a 2,000 W hair dryer take at 230 V? And its resistance?

1. $I = \frac{P}{V} = \frac{2{,}000}{230} = 8.7$ A.
2. $R = \frac{V}{I} = \frac{230}{8.7} = 26\ \Omega$.

With Ohm's law you can write the power in two more ways. Replace $V$ by $I\,R$ and you get $P = I^2 R$. Replace $I$ by $\frac{V}{R}$ and you get $P = \frac{V^2}{R}$.

## What happens with the wrong voltage?

A dryer bought in North America says "120 V, 1,500 W". Its resistance is $\frac{120^2}{1{,}500} = 9.6\ \Omega$. Plug it into 230 V, and it would take $\frac{230^2}{9.6} = 5{,}500$ W. Nearly twice the voltage gives almost four times the power, because of the square. It would last a few seconds and end in smoke. Chargers, on the other hand, usually say "100–240 V" and work everywhere.

## What are you really paying for?

Not power. You pay for **energy**, which is power times time:

$$
E = P\,t
$$

In joules the numbers are huge, so the electric company uses a bigger unit, the **kilowatt-hour** (kWh). It's the energy used by a 1,000 W device in one hour:

$$
1 \text{ kWh} = 1{,}000 \text{ W} \times 3{,}600 \text{ s} = 3{,}600{,}000 \text{ J}
$$

Don't be fooled by the name. It's kilowatts **times** hours and not "per hour".

**Example.** Let's settle the contest, at \$0.20 per kilowatt-hour.

- Dryer: 2 kW for 5 min a day. In 30 days: $2 \times \frac{5}{60} \times 30 = 5$ kWh, which costs \$1.00.
- Lamp: 0.008 kW for 5 h a day. In 30 days: $0.008 \times 5 \times 30 = 1.2$ kWh, which costs \$0.24.

The dryer wins, but what about the router, 10 W, that nobody ever switches off? $0.010 \times 24 \times 30 = 7.2$ kWh. It costs more than the dryer. Small things that never rest add up.

## Where does the energy go in a wire?

A current always heats what it goes through. This is the **Joule effect**, and the heat is

$$
Q = I^2 R\,t
$$

In a toaster, a kettle or an iron, that's what you want. In a cable it's a loss. Look at the square again: double the current and the cable heats four times as much. That's why a cable that is fine for a lamp can start a fire with a heater.

## Which appliances use the most?

| Appliance | Typical power (W) |
| --- | --- |
| LED lamp | 5 to 15 |
| laptop | 30 to 60 |
| television | 80 to 150 |
| microwave | 800 to 1,200 |
| washing machine, heating the water | about 2,000 |
| electric heater, oven, kettle | 1,500 to 2,500 |

Anything that **heats** uses a lot. Anything that lights, computes or moves uses little. To spend less, wash at a lower temperature, cover the pots, and don't worry so much about the phone charger.

## How do you choose between the three formulas?

They always give the same answer, so pick the one that uses what you know.

- You know the voltage and the current: $P = V\,I$.
- The parts are in **series**, with the same current: $P = I^2 R$. The largest resistor gives off the most heat.
- The parts are in **parallel**, with the same voltage: $P = \frac{V^2}{R}$. The **smallest** resistor gives off the most heat.

**Example.** Two resistors of 10 Ω and 20 Ω are in parallel on 20 V. The first uses $\frac{400}{10} = 40$ W and the second $\frac{400}{20} = 20$ W. In series, on the same source, the current is $\frac{20}{30} = 0.67$ A, and they use 4.4 W and 8.9 W. The order has turned around.

## Your turn

**What does "60 W" mean on a device?** It uses 60 joules of energy each second.

**What current does a 460 W device take at 230 V?** $\frac{460}{230} = 2$ A.

**How many kilowatt-hours does a 500 W device use in 4 hours?** $0.5 \times 4 = 2$ kWh.

**Is the kilowatt-hour a unit of power?** No, of energy. It's a power multiplied by a time.

**A cable carries three times the current. How much more heat does it give off?** Nine times as much, because of the square.

## What to take away

Power is the energy used each second: $P = V\,I$, in watts. What you pay for is the energy, power times time, in kilowatt-hours: kilowatts times hours. A current heats its path with $I^2 R$, which is good in a toaster and bad in a cable. Devices that heat use the most, and small ones that never stop also add up.
