---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 5
verses: 30
---
# Isaiah 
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
## Chapter 5
Let me sing for my well beloved a song of my beloved about his vineyard.  My beloved had a vineyard on a very fruitful hill. ^1

He dug it up, gathered out its stones, planted it with the choicest vine, built a tower in its midst, and also cut out a winepress therein.  He looked for it to yield grapes, but it yielded wild grapes. ^2

"Now, inhabitants of Jerusalem and men of Judah, please judge between me and my vineyard. ^3

What could have been done more to my vineyard, that I have not done in it?  Why, when I looked for it to yield grapes, did it yield wild grapes? ^4

Now I will tell you what I will do to my vineyard. I will take away its hedge, and it will be eaten up. I will break down its wall of it, and it will be trampled down. ^5

I will lay it a wasteland.  It won't be pruned nor hoed, but it will grow briers and thorns.  I will also command the clouds that they rain no rain on it." ^6

For the vineyard of Yahweh of Armies is the house of [[people/Jacob|Israel]], and the men of Judah his pleasant plant:  and he looked for justice, but, behold, oppression; for righteousness, but, behold, a cry of distress. ^7

Woe to those who join house to house, who lay field to field, until there is no room, and you are made to dwell alone in the midst of the land! ^8

In my ears, Yahweh of Armies says:  "Surely many houses will be desolate, even great and beautiful, unoccupied. ^9

For ten acres{literally, ten yokes, or the amount of land that ten yokes of oxen can plow in one day, which is about 10 acres or 4 hectares.} of vineyard shall yield one bath,{1 bath is about 22 litres, 5.8 U. S. gallons, or 4.8 imperial gallons} and a homer{1 homer is about 220 litres or 6 bushels} of seed shall yield an ephah.{1 ephah is about 22 litres or 0.6 bushels or about 2 pecks)--only one tenth of what was sown.}" ^10

Woe to those who rise up early in the morning, that they may follow strong drink; who stay late into the night, until wine inflames them! ^11

The harp, lyre, tambourine, and flute, with wine, are at their feasts; but they don't regard the work of Yahweh, neither have they considered the operation of his hands. ^12

Therefore my people go into captivity for lack of knowledge. Their honorable men are famished, and their multitudes are parched with thirst. ^13

Therefore Sheol{Sheol is the place of the dead.} has enlarged its desire, and opened its mouth without measure; and their glory, their multitude, their pomp, and he who rejoices among them, descend into it. ^14

So man is brought low, mankind is humbled, and the eyes of the arrogant ones are humbled; ^15

but Yahweh of Armies is exalted in justice, and [[people/YHVH|God]] the Holy One is sanctified in righteousness. ^16

Then the lambs will graze as in their pasture, and strangers will eat the ruins of the rich. ^17

Woe to those who draw iniquity with cords of falsehood, and wickedness as with cart rope; ^18

Who say, "Let him make speed, let him hasten his work, that we may see it; and let the counsel of the [[people/YHVH|Holy One of Israel]] draw near and come, that we may know it!" ^19

Woe to those who call evil good, and good evil; who put darkness for light, and light for darkness; who put bitter for sweet, and sweet for bitter! ^20

Woe to those who are wise in their own eyes, and prudent in their own sight! ^21

Woe to those who are mighty to drink wine, and champions at mixing strong drink; ^22

who acquit the guilty for a bribe, but deny justice for the innocent! ^23

Therefore as the tongue of fire devours the stubble, and as the dry grass sinks down in the flame, so their root shall be as rottenness, and their blossom shall go up as dust; because they have rejected the law of Yahweh of Armies, and despised the word of the [[people/YHVH|Holy One of Israel]]. ^24

Therefore Yahweh's anger burns against his people, and he has stretched out his hand against them, and has struck them. The mountains tremble, and their dead bodies are as refuse in the midst of the streets.  For all this, his anger is not turned away, but his hand is still stretched out. ^25

He will lift up a banner to the nations from far, and he will whistle for them from the end of the earth. Behold, they will come speedily and swiftly. ^26

None shall be weary nor stumble among them; none shall slumber nor sleep; neither shall the belt of their waist be untied, nor the latchet of their shoes be broken: ^27

whose arrows are sharp, and all their bows bent.  Their horses' hoofs will be like flint, and their wheels like a whirlwind. ^28

Their roaring will be like a lioness.  They will roar like young lions.  Yes, they shall roar, and seize their prey and carry it off, and there will be no one to deliver. ^29

They will roar against them in that day like the roaring of the sea. If one looks to the land behold, darkness and distress. The light is darkened in its clouds. ^30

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