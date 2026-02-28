---
type: chapter
book: Ezekiel 
book_id: 26 
chapter: 25
verses: 17
---
# Ezekiel 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 25
The word of Yahweh came to me, saying, ^1

[[people/Ezekiel|Son of man]], set your face toward the children of [[people/Ben-ammi|Ammon]], and prophesy against them: ^2

and tell the children of [[people/Ben-ammi|Ammon]], Hear the word of the Lord Yahweh:  Thus says the Lord Yahweh, Because you said, Aha, against my sanctuary, when it was profaned; and against the land of Israel, when it was made desolate; and against the house of [[people/Judah|Judah]], when they went into captivity: ^3

therefore, behold, I will deliver you to the children of the east for a possession, and they shall set their encampments in you, and make their dwellings in you; they shall eat your fruit, and they shall drink your milk. ^4

I will make Rabbah a stable for camels, and the children of [[people/Ben-ammi|Ammon]] a resting place for flocks:  and you shall know that I am Yahweh. ^5

For thus says the Lord Yahweh:  Because you have clapped your hands, and stamped with the feet, and rejoiced with all the despite of your soul against the land of Israel; ^6

therefore, behold, I have stretched out my hand on you, and will deliver you for a spoil to the nations; and I will cut you off from the peoples, and I will cause you to perish out of the countries:  I will destroy you; and you shall know that I am Yahweh. ^7

Thus says the Lord Yahweh:  Because Moab and Seir say, Behold, the house of [[people/Judah|Judah]] is like all the nations; ^8

therefore, behold, I will open the side of Moab from the cities, from his cities which are on his frontiers, the glory of the country, Beth Jeshimoth, Baal Meon, and Kiriathaim, ^9

to the children of the east, [to go] against the children of [[people/Ben-ammi|Ammon]]; and I will give them for a possession, that the children of Ammon may not be remembered among the nations. ^10

and I will execute judgments on Moab; and they shall know that I am Yahweh. ^11

Thus says the Lord Yahweh:  Because Edom has dealt against the house of [[people/Judah|Judah]] by taking vengeance, and has greatly offended, and revenged himself on them; ^12

therefore thus says the Lord Yahweh, I will stretch out my hand on Edom, and will cut off man and animal from it; and I will make it desolate from Teman; even to Dedan shall they fall by the sword. ^13

I will lay my vengeance on Edom by the hand of my people Israel; and they shall do in Edom according to my anger and according to my wrath; and they shall know my vengeance, says the Lord Yahweh. ^14

Thus says the Lord Yahweh:  Because the Philistines have dealt by revenge, and have taken vengeance with despite of soul to destroy with perpetual enmity; ^15

therefore thus says the Lord Yahweh, Behold, I will stretch out my hand on the Philistines, and I will cut off the Cherethites, and destroy the remnant of the sea coast. ^16

I will execute great vengeance on them with wrathful rebukes; and they shall know that I am Yahweh, when I shall lay my vengeance on them. ^17

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```