---
type: chapter
book: Daniel 
book_id: 27 
chapter: 8
verses: 27
---
# Daniel 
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
## Chapter 8
In the third year of the reign of king [[people/Belshazzar|Belshazzar]] a vision appeared to me, even to me, [[people/Daniel_2|Daniel]], after that which appeared to me at the first. ^1

I saw in the vision; now it was so, that when I saw, I was in the citadel of Susa, which is in the province of Elam; and I saw in the vision, and I was by the river Ulai. ^2

Then I lifted up my eyes, and saw, and behold, there stood before the river a ram which had two horns: and the two horns were high; but one was higher than the other, and the higher came up last. ^3

I saw the ram pushing westward, and northward, and southward; and no animals could stand before him, neither was there any who could deliver out of his hand; but he did according to his will, and magnified himself. ^4

As I was considering, behold, a male goat came from the west over the surface of the whole earth, and didn't touch the ground: and the goat had a notable horn between his eyes. ^5

He came to the ram that had the two horns, which I saw standing before the river, and ran on him in the fury of his power. ^6

I saw him come close to the ram, and he was moved with anger against him, and struck the ram, and broke his two horns; and there was no power in the ram to stand before him; but he cast him down to the ground, and trampled on him; and there was none who could deliver the ram out of his hand. ^7

The male goat magnified himself exceedingly:  and when he was strong, the great horn was broken; and instead of it there came up four notable [horns] toward the four winds of the sky. ^8

Out of one of them came forth a little horn, which grew exceeding great, toward the south, and toward the east, and toward the glorious [land]. ^9

It grew great, even to the army of the sky; and some of the army and of the stars it cast down to the ground, and trampled on them. ^10

Yes, it magnified itself, even to the prince of the army; and it took away from him the continual [burnt offering], and the place of his sanctuary was cast down. ^11

The army was given over [to it] together with the continual [burnt offering] through disobedience; and it cast down truth to the ground, and it did [its pleasure] and prospered. ^12

Then I heard a holy one speaking; and another holy one said to that certain one who spoke, How long shall be the vision [concerning] the continual [burnt offering], and the disobedience that makes desolate, to give both the sanctuary and the army to be trodden under foot? ^13

He said to me, To two thousand and three hundred evenings [and] mornings; then shall the sanctuary be cleansed. ^14

It happened, when I, even I [[people/Daniel_2|Daniel]], had seen the vision, that I sought to understand it; and behold, there stood before me as the appearance of a man. ^15

I heard a man's voice between [the banks of] the Ulai, which called, and said, [[people/Gabriel|Gabriel]], make this man to understand the vision. ^16

So he came near where I stood; and when he came, I was frightened, and fell on my face:  but he said to me, Understand, son of man; for the vision belongs to the time of the end. ^17

Now as he was speaking with me, I fell into a deep sleep with my face toward the ground; but he touched me, and set me upright. ^18

He said, Behold, I will make you know what shall be in the latter time of the indignation; for it belongs to the appointed time of the end. ^19

The ram which you saw, that had the two horns, they are the kings of Media and Persia. ^20

The rough male goat is the king of Greece:  and the great horn that is between his eyes is the first king. ^21

As for that which was broken, in the place where four stood up, four kingdoms shall stand up out of the nation, but not with his power. ^22

In the latter time of their kingdom, when the transgressors are come to the full, a king of fierce face, and understanding dark sentences, shall stand up. ^23

His power shall be mighty, but not by his own power; and he shall destroy wonderfully, and shall prosper and do [his pleasure]; and he shall destroy the mighty ones and the holy people. ^24

Through his policy he shall cause craft to prosper in his hand; and he shall magnify himself in his heart, and in [their] security shall he destroy many:  he shall also stand up against the prince of princes; but he shall be broken without hand. ^25

The vision of the evenings and mornings which has been told is true: but seal up the vision; for it belongs to many days [to come]. ^26

I, [[people/Daniel_2|Daniel]], fainted, and was sick certain days; then I rose up, and did the king's business:  and I wondered at the vision, but none understood it. ^27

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