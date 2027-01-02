<div align="center">

# Visit Pakistan

A small tourism website about Pakistan, from the northern mountains to the Makran coast.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://github.com/the-arhamm/pakistan-tourism-website)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://github.com/the-arhamm/pakistan-tourism-website)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://github.com/the-arhamm/pakistan-tourism-website)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-2E7D32?style=flat-square&logo=githubpages&logoColor=white)](https://the-arhamm.github.io/pakistan-tourism-website/)

**[Open the live demo](https://the-arhamm.github.io/pakistan-tourism-website/)**

</div>

It covers eight places. Hunza, Skardu, Swat, Naran and Kaghan, Fairy Meadows, Murree, Chitral and Gwadar. Each place has a short description, its region and the best time to visit. There is also a simple three day trip plan for Hunza.

## Features

- Favorite places with a heart button on each card, saved in the browser, plus a Favorites only filter that works with search, season and region filters

- Hero section with a real Hunza Valley photo, and a real photo on every destination card. Photos are from Wikimedia Commons, see Photo credits below.
- Destination cards for eight places, including Chitral in the Hindu Kush and Gwadar on the coast.
- Search box that filters the cards by place name or region as you type.
- Season filter buttons. All seasons, Summer, Winter and Spring. They work together with the search box.
- Best time to visit filter. Pick a month and only the places whose best time includes that month stay on the page. It works together with search, season, region, favorites and sorting, and Clear filters resets it to Any month.
- Region filter buttons. All regions, Gilgit-Baltistan, Khyber Pakhtunkhwa, Punjab and Balochistan. They work together with the search box and the season filter.
- Sort control for the destination cards. Default, Name A-Z, Name Z-A and Region A-Z. It works together with the search box, the season and region filters and the Favorites only filter, and Clear filters resets it to Default.
- Best this month button that sets the best time filter to the current month in one click. It works together with search and the other filters, and Clear filters resets it to Any month.
- Surprise me button that picks a random place from the cards currently shown, so it respects the search and filters, scrolls to it and highlights it briefly.
- Copy favorites list button that copies your favorite places, with regions, as plain text. It stays disabled until you save a favorite.
- Back to top button that appears after scrolling.
- Three day Hunza trip plan.
- Trip budget estimator. Choose a destination, days and people to see a rough total in PKR, based on a per person per day cost for that kind of destination. It is clearly marked as a rough estimate and does not include travel to the destination.
- Travel tips section.
- Packing checklist for a northern trip, with tick boxes saved in the browser, a packed count and a reset button.
- Contact form with JavaScript validation and a success message.
- Dark mode toggle. The choice is remembered for the next visit.
- Responsive layout with a mobile menu.

## How to run

Download or clone this repository, then open `index.html` in any browser.

That is all. There is no build step and nothing to install. The site works offline because the photos are stored in the `images/` folder and it uses no external fonts or libraries.

## Tech used

- HTML
- CSS, with variables for light and dark mode
- Vanilla JavaScript

## Photo credits

Destination photos come from Wikimedia Commons and keep their own licenses. The MIT license in this repository covers the code only, not the photos. Photos were resized for the web.

- Hunza: [A view of Hunza Valley](https://commons.wikimedia.org/wiki/File:A_view_of_Hunza_Valley.jpg) by Tahsin Shah, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- Skardu: [Lower Kachura Lake (Shangrila Lake), Skardu](https://commons.wikimedia.org/wiki/File:Lower_Kachura_Lake_(Shangrila_Lake),_Skardu.jpg) by Fassifarooq, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- Swat: [Mountains in Swat Valley](https://commons.wikimedia.org/wiki/File:Mountains_in_Swat_Valley.jpg) by Ali Zeshan Iqbal, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- Naran: [Lake SaifulMalook](https://commons.wikimedia.org/wiki/File:Lake_SaifulMalook.jpeg) by Muzaffar Bukhari, [Free Art License](http://artlibre.org/licence/lal/en)
- Fairy Meadows: [Fairy Meadows GB Pakistan](https://commons.wikimedia.org/wiki/File:Fairy_Meadows_GB_Pakistan.jpg) by Usmanbukhari3362, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- Murree: [Murree](https://commons.wikimedia.org/wiki/File:Murree_.jpg) by Chuadharyfahad, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- Chitral: [City of Chitral](https://commons.wikimedia.org/wiki/File:City_of_Chitral.jpg) by Shah Tahsin Anwar, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- Gwadar: [Gawadar City 2](https://commons.wikimedia.org/wiki/File:Gawadar_City_2.jpg), Wikimedia Commons contributor, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)

## Credit

Inspired by open source tourism website projects. The code and content in this repository were written from scratch.

## Author

Arham Naeem, Faisalabad, Pakistan
LinkedIn: https://www.linkedin.com/in/arhammdev
