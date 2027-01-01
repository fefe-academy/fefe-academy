---
title: "Latitude, Longitude and Time Zones"
level: 2
subject: maths
unit: "J"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two angles are enough to find any place on Earth. Learn how they work, how far apart places are, and what time it is on the other side."
---
You call a friend in Sydney at three in the afternoon to wish them a happy birthday. A very sleepy voice says: "Do you know what time it is?" No, you don't. And their birthday was yesterday, by the way. To avoid that, you need to know two things about a ball with a radius of 6,371 km that's spinning around in front of a lamp.

## Two angles

On a flat map, you give two distances. On a ball, you give two **angles**, measured at the center of Earth.

- **Latitude** says how far north or south you are: from 0° at the **equator** to 90° at the poles. All the places with the same latitude make a circle, a **parallel**.
- **Longitude** says how far east or west you are, from 0° to 180°. The zero line goes through Greenwich in London. All the places with the same longitude make half a circle from pole to pole, a **meridian**.

![Earth as a ball with the equator, a parallel at 40 degrees north and the meridian of Greenwich. Two angles at the center mark the latitude and the longitude of a point.](/figures/globeangles.svg)

Madrid lies at 40.4° N, 3.7° W. New York's at 40.7° N, 74.0° W, and Sydney at 33.9° S, 151.2° E. Latitude always comes first.

Madrid and New York have nearly the same latitude. Still, New York's winters are a lot colder. Latitude tells you how high the sun climbs, but not which way the wind blows.

## North and south: always the same

Along a meridian, you walk on a **great circle**, a circle with the full radius of Earth. Its length is $2\pi \cdot 6371 \approx 40{,}030$ km. So one degree is

$$
\frac{40{,}030}{360} \approx 111 \text{ km}
$$

**Example 1.** Two cities are on the same meridian, at 52° N and 38° N. Distance: $14 \cdot 111.2 \approx 1557$ km. If one's in the north and the other in the south, add: from 15° N to 25° S it's 40°, 4,448 km.

One **minute** of latitude, a sixtieth of a degree, is 1.853 km. That's where the nautical mile comes from, which sailors and pilots still use today.

## East and west: it depends

The parallels get smaller toward the poles. At the latitude $\varphi$, the radius of the circle is $R \cos\varphi$, as you can see from the right triangle inside Earth. At 60°, it's exactly half.

**Example 2.** At 60° N, one degree of longitude's only $\frac{111.2}{2} = 55.6$ km. You can check the half without any cosine: a right triangle with an angle of 60° is half of an equilateral triangle.

At the pole, you can walk through all the 360 degrees in two seconds, by turning around once.

## The shortest way

**Example 3.** Two places lie at 60° N, one at 0° and one at 180°, exactly on opposite sides. Along the parallel, the way's half of a circle: $\pi \cdot 3185.5 \approx 10{,}008$ km. Over the pole, it's $30° + 30° = 60°$ on a great circle: $60 \cdot 111.2 = 6672$ km. That's 3,300 km shorter. On a flat map, this route looks like a crazy detour. That's why planes from Europe to California fly over Greenland.

## What time is it?

Earth turns 360° in 24 hours, so **15° in one hour**. It turns toward the east, which means that places in the east see the sun first. Going east, it's later, and going west, it's earlier.

**Example 4.** The sun's at its highest in a place at 0°. What time is it by the sun at 45° E and at 75° W? $45 \div 15 = 3$ hours later: 15:00. And $75 \div 15 = 5$ hours earlier: 7:00.

In everyday life, nobody wants to change their watch every few kilometers. So there are **time zones**, about 15° wide, with borders that follow countries. They're given as UTC plus or minus something.

![A strip of the world from 120 degrees west to 150 degrees east with clocks. In January at noon UTC, it is 4 in the morning in Los Angeles, 7 in New York, 13 in Berlin and 23 in Sydney.](/figures/timezones.svg)

**Example 5.** New York's UTC−5 in winter, Madrid's UTC+1 and Tokyo's UTC+9. When it's 20:00 in Madrid, it's 19:00 UTC, so it's 14:00 in New York. In Tokyo, it's 28:00, which is 4:00 the **next day**. Always go through UTC, and you can't get lost.

**Example 6.** A plane leaves Madrid at 11:00 and lands in New York at 13:30 local time. How long was the flight? 13:30 in New York is 18:30 UTC, and 11:00 in Madrid is 10:00 UTC. So it took 8.5 hours, and not 2.5.

## The line where the day changes

If you go 180° east, it's 12 hours later, and if you go 180° west, it's 12 hours earlier. But that's the same place! So at around 180°, in the middle of the Pacific, there's the **date line**. Cross it toward the west, and you lose a day. Cross it toward the east, and you get the same day twice. In Jules Verne's novel, that's how Phileas Fogg wins his bet. He's traveled east around the world, and he's counted one sunrise too many.

## Your turn

**Which two angles fix a place on Earth?** Latitude, north or south of the equator, and longitude, east or west of Greenwich.

**How far is one degree of latitude?** About 111 km, everywhere on Earth.

**How many degrees does Earth turn in one hour?** 15°, because 360 divided by 24 is 15.

**It's 9:00 in London (UTC). What time is it at UTC−6?** 3:00 in the morning.

**Why's one degree of longitude shorter in the north?** The circles of latitude get smaller toward the poles, but they're all divided into 360 degrees.

## What to take away

Latitude north or south, longitude east or west, both as angles at Earth's center. One degree along a meridian is 111 km, and the shortest way is a great circle. Earth turns 15° an hour: east is later, west is earlier, and UTC keeps you out of trouble.
