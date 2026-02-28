---
type: chapter
book: Luke 
book_id: 42 
chapter: 21
verses: 38
---
# Luke 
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
## Chapter 21
He looked up, and saw the rich people who were putting their gifts into the treasury. ^1

He saw a certain poor widow casting in two small brass coins.{literally, "two lepta."  2 lepta was about 1% of a day's wages for an agricultural laborer.} ^2

He said, "Truly I tell you, this poor widow put in more than all of them, ^3

for all these put in gifts for God from their abundance, but she, out of her poverty, put in all that she had to live on." ^4

As some were talking about the temple and how it was decorated with beautiful stones and gifts, he said, ^5

"As for these things which you see, the days will come, in which there will not be left here one stone on another that will not be thrown down." ^6

They asked him, "[[people/YHVH|Teacher]], so when will these things be? What is the sign that these things are about to happen?" ^7

He said, "Watch out that you don't get led astray, for many will come in my name, saying, 'I am he{or, I AM},' and, 'The time is at hand.' Therefore don't follow them. ^8

When you hear of wars and disturbances, don't be terrified, for these things must happen first, but the end won't come immediately." ^9

Then he said to them, "Nation will rise against nation, and kingdom against kingdom. ^10

There will be great earthquakes, famines, and plagues in various places.  There will be terrors and great signs from heaven. ^11

But before all these things, they will lay their hands on you and will persecute you, delivering you up to synagogues and prisons, bringing you before kings and governors for my name's sake. ^12

It will turn out as a testimony for you. ^13

Settle it therefore in your hearts not to meditate beforehand how to answer, ^14

for I will give you a mouth and wisdom which all your adversaries will not be able to withstand or to contradict. ^15

You will be handed over even by parents, brothers, relatives, and friends.  They will cause some of you to be put to death. ^16

You will be hated by all men for my name's sake. ^17

And not a hair of your head will perish. ^18

"By your endurance you will win your lives. ^19

"But when you see Jerusalem surrounded by armies, then know that its desolation is at hand. ^20

Then let those who are in Judea flee to the mountains. Let those who are in the midst of her depart. Let those who are in the country not enter therein. ^21

For these are days of vengeance, that all things which are written may be fulfilled. ^22

Woe to those who are pregnant and to those who nurse infants in those days!  For there will be great distress in the land, and wrath to this people. ^23

They will fall by the edge of the sword, and will be led captive into all the nations.  Jerusalem will be trampled down by the Gentiles, until the times of the Gentiles are fulfilled. ^24

There will be signs in the sun, moon, and stars; and on the earth anxiety of nations, in perplexity for the roaring of the sea and the waves; ^25

men fainting for fear, and for expectation of the things which are coming on the world:  for the powers of the heavens will be shaken. ^26

Then they will see the [[people/YHVH|Son of Man]] coming in a cloud with power and great glory. ^27

But when these things begin to happen, look up, and lift up your heads, because your redemption is near." ^28

He told them a parable.  "See the fig tree, and all the trees. ^29

When they are already budding, you see it and know by your own selves that the summer is already near. ^30

Even so you also, when you see these things happening, know that the Kingdom of [[people/YHVH|God]] is near. ^31

Most certainly I tell you, this generation will not pass away until all things are accomplished. ^32

Heaven and earth will pass away, but my words will by no means pass away. ^33

"So be careful, or your hearts will be loaded down with carousing, drunkenness, and cares of this life, and that day will come on you suddenly. ^34

For it will come like a snare on all those who dwell on the surface of all the earth. ^35

Therefore be watchful all the time, praying that you may be counted worthy to escape all these things that will happen, and to stand before the [[people/YHVH|Son of Man]]." ^36

Every day Jesus was teaching in the temple, and every night he would go out and spend the night on the mountain that is called Olivet. ^37

All the people came early in the morning to him in the temple to hear him. ^38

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