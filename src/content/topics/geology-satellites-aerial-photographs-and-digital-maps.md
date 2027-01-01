---
title: "Satellites, Aerial Photographs and Digital Maps"
level: 5
subject: geology
unit: "K"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How can you see from 700 kilometers up that a field is thirsty, that a volcano has swelled by three centimeters or that a glacier is leaving? Eyes that see colors you don't, and maps made of layers."
---
In 1858 a photographer known as Nadar went up in a balloon over Paris, with a camera and a darkroom hanging in the basket. The first plates came out black, ruined by the gas from the balloon. In the end he got one, blurry: three houses and some trees. It was the first aerial photograph. Today a satellite takes one of the whole Earth every five days, in thirteen colors, eight of them invisible, and anyone can download it for free. You too, this afternoon.

## Looking from far away: remote sensing

It's getting information without touching, with the light or the waves that things reflect or give off.

- **Passive** sensor: uses sunlight or the object's own heat. It's blind at night or with clouds (except for thermal).
- **Active**: it brings its own light. **Radar** (goes through clouds, and works at night) and **LiDAR** (laser).

**Orbits.** **Geostationary**: 36,000 km, always above the same point: weather. **Polar**: 700–800 km, 100 minutes per turn; the Earth turns underneath, and it sees it all.

![The Earth with a geostationary satellite far away and another in a polar orbit, with the strip of land that it photographs in each pass.](/figures/orbits-swath.svg)

**Four resolutions.** **Spatial**: size of the pixel (Sentinel-2, 10 m; the best commercial ones, 30 cm). **Temporal**: how often. **Spectral**: how many colors. **Radiometric**: how many shades. You can't have the best of all of them at once.

$$
\text{pixel} = \frac{H\,s}{f}
$$

**Problem 1.** A drone at 100 m, with $f = 8.8$ mm and pixels of 2.4 μm: 2.7 cm.

**Problem 2. A classic aerial photo.** $f = 150$ mm at 3,000 m above the ground: scale 1 : 20,000. A bridge of 4.5 mm is 90 m.

## Colors that you don't see

Each thing has its **spectral signature**: how much it reflects of each color.

- **Plants**: little red (chlorophyll eats it) and a **lot of near infrared**. If you could see it, a forest would dazzle you.
- **Water**: hardly anything in the infrared: black.
- **Bare soil**: goes up little by little.

$$
\text{NDVI} = \frac{\text{NIR} - \text{R}}{\text{NIR} + \text{R}}
$$

**Problem 3.** Field A: NIR 0.50 and R 0.05: 0.82. B: 0.30 and 0.12: 0.43. B is ill or thirsty, and the farmer doesn't know yet.

**False color**: infrared is painted red. The bright red is healthy vegetation. **Thermal**: fires, volcanoes, warm water.

## In three dimensions

**Two photos** from two points give relief, like your two eyes. **LiDAR**: it counts how long a laser pulse takes, a million times a second. Some goes between the leaves, and it **takes off the forest**. That's how entire Mayan cities have been found under the jungle, 60,000 buildings in one go.

**Problem 4.** 6.67 μs: 1,000 m. To know it to within 15 cm, it has to measure 1 billionth of a second.

**InSAR**: two radar images of the same place on different days. Comparing the waves you can see movements of **millimeters**. Each colored ring, half a wavelength.

**Problem 5.** A volcano shows 11 rings: $11 \times 2.8 = 31$ cm it has swelled. In La Palma it could be seen days before.

## GPS

(More correctly GNSS: GPS, Galileo, GLONASS, BeiDou.) 24 satellites or more at 20,000 km. Each one shouts what time it is. From the delay you get the distance, and with **four**, your place: three for space and one for the error of your clock. Your phone, 3–5 m. With a base station, 1 cm. That's how we see that the plates move.

An error of 1 microsecond is 300 m. That's why the satellites correct for Einstein: their clocks gain 38 μs a day. Without that, your map would be 11 km out by tomorrow.

## GIS: a map in layers

A **geographic information system** puts layers one on top of another: relief, rivers, rock, houses. Each one with a table behind it.

- **Raster**: a grid of pixels. **Vector**: points, lines, polygons.
- **DEM**: digital elevation model. From it come slope, basins, what floods.

![Several transparent sheets one above another, slope, rock, rain and houses, and at the bottom the risk map that comes from combining them.](/figures/gis-layers.svg)

**It lets you ask questions.** Where is there a slope of over 25°, clay, and houses less than 100 m away? In a second. And it's John Snow's map of cholera again, with electricity.

**What's it used for?** Landslides, fires in real time, deforestation, melting ice, irrigation, archaeology, finding minerals, earthquakes, ambulances, and tracking whales. Tools for you: QGIS, Copernicus Browser, Google Earth.

## Your turn

**What is the difference between a passive and an active sensor?** The passive one uses light from the Sun or heat from the object. The active one sends out its own signal, like radar.

**Why does healthy vegetation stand out in near infrared?** Leaves reflect a great deal of it, while they absorb most of the red light for photosynthesis.

**How many satellites does a GPS receiver need, and why?** At least four: three to fix its position in space and one more to correct the error in its own clock.

**What can LiDAR see that a photo can't?** The shape of the ground under trees, because some of its laser pulses get through between the leaves.

**What is a GIS for?** To combine layers of information about a place and answer questions such as where several conditions are met at once.

## What to take away

Remote sensing looks from far off with light, heat, radar or laser. Each surface has its spectral signature, and with red and infrared you get the NDVI, that tells how healthy the plants are. Two photos or a LiDAR give relief, and radar shows movements of millimeters. GPS finds your place with four satellites. A GIS puts layers one over another to answer questions: risks, resources, changes. Much of the data is free and open to all.
