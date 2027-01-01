---
title: "Humidity and the Dew Point"
level: 5
subject: geology
unit: "H"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Horace-Bénédict de Saussure measured the air's moisture with a human hair. Why a cold bottle sweats, how high the clouds are, and why dry air in winter makes your nose bleed."
---
Horace-Bénédict de Saussure from Geneva wanted to know how moist the air is on a mountain. There wasn't any instrument for it. Then he noticed something that anyone with long hair knows: when it's humid, hair gets longer and frizzy. So he boiled one in soda to get the grease out, tied it to a little lever with a pointer, and in 1783 he published his hygrometer. A hair grows by 2.5% between bone-dry and dripping wet. Weather stations used bundles of hair until well into the twentieth century. But what does the pointer show? It isn't how much water's in the air. It's how full the air is.

## How much water can air hold?

Water vapor is a gas like any other, with a pressure of its own: the **vapor pressure** $e$. At every temperature, there's an upper limit, the saturation vapor pressure:

| T (°C) | 0 | 10 | 20 | 30 | 40 |
| --- | --- | --- | --- | --- | --- |
| e_s (hPa) | 6.1 | 12.3 | 23.4 | 42.4 | 73.8 |

**It roughly doubles every 10 degrees.** That's the most important line on this page: warm air can carry far more water.

![The saturation curve rising ever more steeply with temperature. From one point, one arrow goes left to the dew point and one goes up to the saturation value.](/figures/saturation-curve.svg)

## Relative humidity

**Example 1.** At 30 °C, $e = 17$ hPa: $RH = \frac{17}{42.4} = 40\%$. In the evening, it cools down to 20 °C. The water's still the same, but now $\frac{17}{23.4} = 73\%$. So the humidity has gone up without a drop being added.

## The dew point

Keep cooling, and at some point it's full: 100%. That's the **dew point** $T_d$. Below it, water comes out: on the grass, on your glasses, on a cold bottle.

**Example 2.** $e = 17$: $x = 0.444$, and $T_d = \frac{105.4}{7.056} = 14.9$ °C. So if the bottle from the refrigerator is at 6 °C, it gets wet. If the night gets colder than 15 °C, there'll be dew.

**The dew point tells you how it feels.** Below 10 °C: pleasantly dry. Around 16: you notice it. Over 21: muggy. Over 26: almost unbearable, since sweat no longer evaporates. That's why weather people prefer it to relative humidity.

## How many grams is that?

**Example 3. Winter in the living room.** Outside, it's −5 °C with 90% ($e = 3.8$ hPa). You air the room, and it's heated to 21 °C. Now $RH = \frac{3.8}{24.9} = 15\%$. That's drier than the Sahara. So your nose bleeds and the piano goes out of tune. In a room of 50 m³, to get to 45%, you need $e = 11.2$: $\Delta\rho = \frac{216.7\cdot 7.4}{294} = 5.5$ g/m³, so 270 g of water. A glass.

## How high are the clouds?

When air rises, it cools by about 10 °C per km, and its dew point falls by about 2. So they get closer by 8 degrees per km:

![A bubble of air rises from a meadow. Two lines, temperature and dew point, meet at 1,500 meters, and that's where the flat bottom of the cloud is.](/figures/cloud-base.svg)

**Example 4.** 27 °C and a dew point of 15 °C: $125\cdot 12 = 1{,}500$ m. That's why all fair-weather clouds on the same afternoon have a flat bottom at the same height. It's the line where the air gets full.

Clouds need something to form on, by the way: **condensation nuclei**, such as salt, dust and smoke. In perfectly clean air, you could go up to 400% without a drop.

## Four kinds of fog

- **Radiation fog**: on a clear, calm night, the ground cools down. In valleys, in the fall.
- **Advection fog**: warm, humid air drifts over cold water, as in San Francisco in the summer.
- **Steam fog**: cold air over a warm lake.
- **Upslope fog**: air is pushed up a mountain. From below, it's a cloud.

**Example 5. Will there be fog tonight?** In the evening: 12 °C and 80%. $e = 0.8\cdot 14.0 = 11.2$, so $T_d = 8.6$ °C. The forecast says that it'll go down to 5 °C, clear and calm. Yes. When it cools to 5 °C ($e_s = 8.7$), $\frac{216.7\cdot 2.5}{278} = 1.9$ g per m³ come out. In 100 m of fog above one hectare, that's two tonnes of water, floating.

## Measuring with two thermometers

Wrap one in a wet cloth and swing both around. The wet one gets colder, because evaporating takes heat. The drier the air, the larger the difference. If both show the same, the air's full.

If the wet one shows over **35 °C**, no human can survive that for long, even in the shade with a fan. Sweat can't cool you anymore. That limit has been reached briefly along the Persian Gulf and in Pakistan. So heat is measured with a wet cloth today.

## Your turn

**What's relative humidity?** How much vapor there is, as a percentage of what the air can hold at that temperature.

**What's the dew point?** The temperature at which the air would be full and water would come out.

**Why does relative humidity rise at night?** The air cools down, so it can hold less, but the water's still the same.

**Why is heated air in winter so dry?** Cold air has little vapor, and when it's warmed up, it could hold far more.

**Why do fair-weather clouds have a flat bottom?** At that height, rising air has cooled down to its dew point.

## What to take away

The amount of vapor that air can hold roughly doubles every 10 °C. Relative humidity is the share of that, so it changes with the temperature even if the water stays the same. The dew point only depends on the vapor, and it tells you how muggy it feels. At the dew point, dew, fog and clouds form, and the cloud base is about 125 m times (T − T_d).
