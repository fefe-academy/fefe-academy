---
title: "The Water Budget of a River Basin"
level: 5
subject: geology
unit: "H"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In 2022, Lake Mead fell so low that sunken boats came back into view, even one from World War II. A river basin is a bank account, and you can find out who's overdrawn it."
---
In the summer of 2022, Lake Mead, the largest reservoir in the U.S., was lower than it'd been since it was first being filled in the 1930s. On the red rock, there was a white ring 50 m high, like the one in a bathtub. Out of the mud came motorboats, bottles, and a Higgins boat of the kind that carried soldiers ashore in World War II. Forty million people drink from that river, and it waters vegetables for the whole country. What had gone wrong? Drought, yes. But also arithmetic. In 1922, seven states had divided up the Colorado, based on a few unusually wet years. They'd handed out more water than the river has.

## The equation

What comes in either goes out or stays there. It doesn't get simpler than that.

![A river basin with mountains all around: rain and snow come in, and evaporation, the river and groundwater take it away; a dashed line marks the divide.](/figures/basin-budget.svg)

Everything's in millimeters over the area. 1 mm on 1 km² is 1,000 m³.

**Example 1.** A basin of 2,400 km² gets 780 mm of rain a year. The river carries 22 m³/s on average. $Q = \frac{22\cdot 31{,}536}{2400} = 289$ mm. Over many years, ΔS is zero, so $E = 491$ mm. **Runoff coefficient**: $\frac{289}{780} = 37\%$.

## How much rain fell, anyway?

Rain gauges stand at a few points. To get the average for an area, each one counts as much as the area that's closest to it: **Thiessen polygons**.

![A basin with four rain gauges. Lines halfway between them divide it into four areas.](/figures/thiessen.svg)

**Example 2.** Areas and values: 30 km² with 900 mm, 50 with 700, 20 with 1,200. Mean: $\frac{27{,}000+35{,}000+24{,}000}{100} = 860$ mm. Simply averaged, you'd get 933.

## How much does the sun take?

If there's enough water, it depends on the energy. To evaporate 1 kg (1 mm on 1 m²), you need 2.45 MJ:

**Example 3.** On a summer day, 15 MJ/m² are available. That's enough for 6.1 mm. On a lake of 600 km², that's 3.7 million m³ a day, or 42 m³/s. Lake Mead loses nearly a tenth of its inflow that way.

Month by month, with rain P, potential evaporation PET and soil that can store 100 mm:

| mm | Jan | Apr | Jul | Oct |
| --- | --- | --- | --- | --- |
| P | 90 | 60 | 15 | 80 |
| PET | 15 | 60 | 160 | 50 |
| Soil at the end | 100 | 100 | 0 | 30 |
| Actual E | 15 | 60 | 35 | 50 |
| Surplus | 75 | 0 | 0 | 0 |

In winter, the soil is full, and everything that's left over flows away. In summer, plants live on what was saved. In the fall, the soil fills up first. That's why it can rain a lot in October, and the river hardly rises.

![Rain and potential evaporation over the twelve months, with areas shaded for surplus, soil water used, deficit and soil filling up again.](/figures/soil-year.svg)

## When it doesn't rain: the river keeps going

In a dry August, the river lives on groundwater: **baseflow**. It gets less day by day, following an exponential function:

**Example 4.** On July 1: 12 m³/s, and on July 21: 8 m³/s. $k = \frac{\ln 1.5}{20} = 0.0203$ per day. On September 1 (62 days), there are 3.4 m³/s left. How much is still in the ground then? $\frac{Q}{k} = \frac{3.4\cdot 86{,}400}{0.0203} = 14.5$ million m³.

## Who's allowed how much?

**Example 5. The Colorado in round numbers.** In 1922, people assumed 20 km³ a year. In the 20th century, it was 18 on average, and since 2000, 15. Handed out: 18.5 (plus 1.8 to Mexico). Plus evaporation from the reservoirs: 2. Even with the century's average: $18-18.5-1.8-2 = -4.3$ km³. For decades, it only worked because not everybody took their share. With 15, the account's overdrawn, and Lake Mead and Lake Powell (together over 60 km³ when full) were the savings.

Where does the water go? About **three quarters** goes to fields, above all for alfalfa, which is cattle feed. Cities get a fifth or less. Las Vegas cleans and returns nearly everything that goes down an indoor drain. So you could tear out every lawn, and it wouldn't be enough. The answer lies in the fields.

**Example 6.** 400,000 hectares of alfalfa need 1,500 mm a year: 6 km³. Drip irrigation and switching half of it to crops that need 600 mm save: $200{,}000\cdot 10^4\cdot 0.9 = 1.8$ km³. That's six times as much as Las Vegas uses.

## Your turn

**What does the water budget say?** Rain equals runoff plus evaporation plus the change in storage.

**Over how long can you take ΔS as zero?** Over many years, if nothing's being used up.

**Why doesn't the river rise much after the first rain in the fall?** The dry soil fills up first.

**Where does a river's water come from in a dry summer?** From groundwater (baseflow), and sometimes from snow or ice.

**Why was the Colorado overdrawn?** More water had been handed out than it has in an average year.

## What to take away

In a river basin, rain = runoff + evaporation + change in storage, all in mm over the area. The mean discharge in m³/s times 31,536, divided by the area in km², gives you the runoff in mm. In winter there's a surplus, and in summer the soil gives back what it stored. Without rain, the river falls exponentially. If you take out more than comes in, you're living on savings.
