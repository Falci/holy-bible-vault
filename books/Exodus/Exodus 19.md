---
type: chapter
book: Exodus 
book_id: 2 
chapter: 19
verses: 25
---
# Exodus 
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
## Chapter 19
In the third month after the children of [[people/Jacob|Israel]] had gone forth out of the land of Egypt, on that same day they came into the wilderness of Sinai. ^1

When they had departed from Rephidim, and had come to the wilderness of Sinai, they encamped in the wilderness; and there Israel encamped before the mountain. ^2

[[people/Moses|Moses]] went up to [[people/YHVH|God]], and Yahweh called to him out of the mountain, saying, "This is what you shall tell the house of [[people/Jacob|Jacob]], and tell the children of [[people/Jacob|Israel]]: ^3

'You have seen what I did to the Egyptians, and how I bore you on eagles' wings, and brought you to myself. ^4

Now therefore, if you will indeed obey my voice, and keep my covenant, then you shall be my own possession from among all peoples; for all the earth is mine; ^5

and you shall be to me a kingdom of priests, and a holy nation.' These are the words which you shall speak to the children of [[people/Jacob|Israel]]." ^6

[[people/Moses|Moses]] came and called for the elders of the people, and set before them all these words which Yahweh commanded him. ^7

All the people answered together, and said, "All that Yahweh has spoken we will do."  [[people/Moses|Moses]] reported the words of the people to Yahweh. ^8

Yahweh said to [[people/Moses|Moses]], "Behold, I come to you in a thick cloud, that the people may hear when I speak with you, and may also believe you forever."  Moses told the words of the people to Yahweh. ^9

Yahweh said to [[people/Moses|Moses]], "Go to the people, and sanctify them today and tomorrow, and let them wash their garments, ^10

and be ready against the third day; for on the third day Yahweh will come down in the sight of all the people on Mount Sinai. ^11

You shall set bounds to the people round about, saying, 'Be careful that you don't go up onto the mountain, or touch its border. Whoever touches the mountain shall be surely put to death. ^12

No hand shall touch him, but he shall surely be stoned or shot through; whether it is animal or man, he shall not live.' When the trumpet sounds long, they shall come up to the mountain." ^13

[[people/Moses|Moses]] went down from the mountain to the people, and sanctified the people; and they washed their clothes. ^14

He said to the people, "Be ready by the third day. Don't have sexual relations with a woman." ^15

It happened on the third day, when it was morning, that there were thunders and lightnings, and a thick cloud on the mountain, and the sound of an exceedingly loud trumpet; and all the people who were in the camp trembled. ^16

[[people/Moses|Moses]] led the people out of the camp to meet [[people/YHVH|God]]; and they stood at the lower part of the mountain. ^17

Mount Sinai, the whole of it, smoked, because Yahweh descended on it in fire; and its smoke ascended like the smoke of a furnace, and the whole mountain quaked greatly. ^18

When the sound of the trumpet grew louder and louder, [[people/Moses|Moses]] spoke, and [[people/YHVH|God]] answered him by a voice. ^19

Yahweh came down on Mount Sinai, to the top of the mountain. Yahweh called [[people/Moses|Moses]] to the top of the mountain, and Moses went up. ^20

Yahweh said to [[people/Moses|Moses]], "Go down, charge the people, lest they break through to Yahweh to gaze, and many of them perish. ^21

Let the priests also, who come near to Yahweh, sanctify themselves, lest Yahweh break forth on them." ^22

[[people/Moses|Moses]] said to Yahweh, "The people can't come up to Mount Sinai, for you charged us, saying, 'Set bounds around the mountain, and sanctify it.'" ^23

Yahweh said to him, "Go down and you shall bring [[people/Aaron|Aaron]] up with you, but don't let the priests and the people break through to come up to Yahweh, lest he break forth on them." ^24

So [[people/Moses|Moses]] went down to the people, and told them. ^25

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