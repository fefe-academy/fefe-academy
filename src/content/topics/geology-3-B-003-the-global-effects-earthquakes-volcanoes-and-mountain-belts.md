---
title: "The Global Effects: Earthquakes, Volcanoes and Mountain Belts"
level: 3
subject: geology
unit: "B"
order: 3
status: "available"
video: null
duration: null
cover: "Where the plates meet, the ground shakes, the mountains rise and the volcanoes erupt. Here is the global pattern and the numbers behind it."
---
The boundaries you have just met produce three things on a global scale: earthquakes, volcanoes and mountain belts. And they are not three separate subjects. And they are all consequences of the same thing, which is stress accumulating in rock until it fails.

## Earthquakes

And an earthquake is the sudden release of strain energy accumulated in rock, and it happens at a fault, and the fault slips.

And the size of an earthquake is measured on the **moment magnitude scale**, and it is based on the seismic moment, which is the product of the total rupture area, the average slip on the fault, and the rigidity of the rock. And that is better than the Richter scale, developed by Charles Francis Richter in 1935, because the Richter scale saturates above about magnitude 7 and the moment scale does not.

And the important thing about magnitude is that it is logarithmic. And the Gutenberg-Richter law says

$$
\log_{10} N = a - bM
$$

And $N$ is the number of earthquakes in a region and time window above magnitude $M$, and $a$ and $b$ are constants for the region, and $b$ is typically close to 1.

And because $b$ is about 1, one step up in magnitude means about ten times as many earthquakes, and each step up means about 32 times as much energy released, because energy goes as the square of the amplitude and magnitude is logarithmic in amplitude.

And this is why the statistics are so lopsided: there are thousands of small earthquakes, hundreds of moderate ones and a handful of great ones, and the great ones do almost all of the damage.

And about 90 percent of earthquakes happen at plate boundaries, and the remaining 10 percent are on intraplate faults, cracks inside a plate that nothing at the surface points to. And those intraplate events are what have caused some of the deadliest earthquakes in history, because nobody was expecting them.

## Volcanoes

And volcanoes come in two behaviors, and the difference is about viscosity.

And **effusive** eruptions are the quiet ones, and they happen with basaltic magma, and the lava flows out and runs. And the Hawaiian volcanoes are the standard example, and they build shields, which are broad and low.

And **explosive** eruptions are the violent ones, and they happen with silica-rich magma, and the viscosity traps the gas, and the pressure builds until it explodes. And the classic examples are Mount Vesuvius in 79 CE, which destroyed Pompeii and Herculaneum, and Mount Tambora in 1815, whose eruption created the global climate anomaly known as the Year Without a Summer.

And the **volcanic explosivity index**, or VEI, runs from 0 for Hawaiian-type eruptions to 8 for supervolcanic ones. And about 60 historical VEI 8 eruptions have been identified in the geologic record, and only four supervolcanoes are known from the last million years.

And about 90 percent of the world's volcanoes are found along the Ring of Fire, the belt of subduction zones around the Pacific.

## Mountain belts

And the mountain belts are the accumulated product of the same boundaries. And the two great families are the cordilleras of the Americas and the collision belts of the Old World.

And the **Alpine-Himalayan belt** runs from the Atlantic through the Mediterranean, the Middle East and into Asia, and it includes the Alps, the Zagros, the Himalayas and the Tibetan Plateau, and it is the product of the closing of the Tethys Sea.

And the **Pacific belt**, the circum-Pacific orogenic belt, includes the Rockies, the Sierra Nevada, the Andes and the Japanese and Philippine islands.

And both belts are still active, and the Himalaya are still growing at about 5 to 10 millimeters per year, and they are being eroded just as fast on their southern flank by the rivers of the Ganges and the Brahmaputra.

And the Andes are the other great case, and they are unusual because they are a young range, only about 20 to 30 million years old, and they are still rising while the Himalaya are already in the stage of being taken apart.

## Worked calculation: the energy in an earthquake

And here is the calculation that makes the magnitude scale concrete.

And the seismic moment is

$$
M_0 = \mu A \Delta
$$

And where $\mu$ is the rigidity of the rock, $A$ is the rupture area and $\Delta$ is the average slip.

### Worked calculation

And take an earthquake with a rupture area of 300 kilometers by 100 kilometers, which is $3 \times 10^5$ meters by $10^5$ meters, so $A = 3 \times 10^{10}$ square meters.

And take an average slip of 2 meters and a rock rigidity of $3 \times 10^9$ pascals, which is a typical value for crust.

And then

$$
M_0 = 3 \times 10^9 \times 3 \times 10^{10} \times 2 = 1.8 \times 10^{20} \text{ N m}
$$

And the moment magnitude is

$$
M_w = \frac{2}{3}\left(\log_{10} M_0 - 9.1\right)
$$

And $\log_{10}(1.8 \times 10^{20}) = 20.26$, so

$$
M_w = \frac{2}{3}(20.26 - 9.1) = \frac{2}{3}(11.16) \approx 7.4
$$

And that is a major earthquake.

And now compare the energy with a magnitude 6 event. And because energy scales as $10^{1.5M}$, the ratio is $10^{1.5 \times 1.4} = 10^{2.1}$, which is about 126 times as much energy.

And that ratio is the practical reason that building codes are so sensitive to magnitude, and that a magnitude 7.4 does roughly a hundred times the damage of a magnitude 6.

## Your turn

**A: why is the moment magnitude scale preferred over the Richter scale?** Because it is based on the actual seismic moment, so it does not saturate at large magnitudes, where the Richter scale stops discriminating.

**A: what does the Gutenberg-Richter law with $b$ close to 1 mean for earthquake numbers?** That there are about ten times as many earthquakes at each step down in magnitude, so small earthquakes vastly outnumber large ones.

**A: why do the largest earthquakes cause proportionally more damage than the middle ones?** Because energy release goes as $10^{1.5M}$, so one step up in magnitude means about 32 times the energy, and the damage rises faster still.

**A: what distinguishes an effusive eruption from an explosive one?** The silica content and therefore the viscosity of the magma: fluid basalt flows quietly, while viscous silica-rich magma traps gas and explodes.

**A: a rupture area is 200 by 50 kilometers with an average slip of 3 meters and a rigidity of $3 \times 10^9$ pascals. What is the seismic moment?** $3 \times 10^9 \times 10^{11} \times 3 = 9 \times 10^{19}$ N m, which gives a moment magnitude of about 7.2.

## What to take away

Earthquakes, volcanoes and mountain belts are all consequences of stress accumulating at the three kinds of plate boundary. Earthquake size is measured by moment magnitude, which is based on the seismic moment and does not saturate, and the Gutenberg-Richter law says there are about ten times as many earthquakes for each step down in magnitude, with energy going as $10^{1.5M}$, so one step up means roughly 32 times the energy. Effusive basaltic eruptions build broad shields, and explosive silicic eruptions build cones and destroy cities, as Vesuvius and Tambora did. Around 90 percent of the world's volcanoes lie on the Ring of Fire, and the two great mountain belts are the Pacific cordilleras and the Alpine-Himalayan collision belt, both of which are still growing.
