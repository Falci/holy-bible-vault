---
type: chapter
book: Matthew 
book_id: 40 
chapter: 24
verses: 51
---
# Matthew 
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
## Chapter 24
[[people/YHVH|Jesus]] went out from the temple, and was going on his way. His disciples came to him to show him the buildings of the temple. ^1

But he answered them, "Don't you see all of these things? Most certainly I tell you, there will not be left here one stone on another, that will not be thrown down." ^2

As he sat on the Mount of Olives, the disciples came to him privately, saying, "Tell us, when will these things be? What is the sign of your coming, and of the end of the age?" ^3

[[people/YHVH|Jesus]] answered them, "Be careful that no one leads you astray. ^4

For many will come in my name, saying, 'I am the [[people/YHVH|Christ]],' and will lead many astray. ^5

You will hear of wars and rumors of wars.  See that you aren't troubled, for all this must happen, but the end is not yet. ^6

For nation will rise against nation, and kingdom against kingdom; and there will be famines, plagues, and earthquakes in various places. ^7

But all these things are the beginning of birth pains. ^8

Then they will deliver you up to oppression, and will kill you. You will be hated by all of the nations for my name's sake. ^9

Then many will stumble, and will deliver up one another, and will hate one another. ^10

Many false prophets will arise, and will lead many astray. ^11

Because iniquity will be multiplied, the love of many will grow cold. ^12

But he who endures to the end, the same will be saved. ^13

This Good News of the Kingdom will be preached in the whole world for a testimony to all the nations, and then the end will come. ^14

"When, therefore, you see the abomination of desolation,{[[people/Daniel_2|Daniel]] 9:27; 11:31; 12:11} which was spoken of through Daniel the prophet, standing in the holy place (let the reader understand), ^15

then let those who are in Judea flee to the mountains. ^16

Let him who is on the housetop not go down to take out things that are in his house. ^17

Let him who is in the field not return back to get his clothes. ^18

But woe to those who are with child and to nursing mothers in those days! ^19

Pray that your flight will not be in the winter, nor on a Sabbath, ^20

for then there will be great oppression, such as has not been from the beginning of the world until now, no, nor ever will be. ^21

Unless those days had been shortened, no flesh would have been saved. But for the sake of the chosen ones, those days will be shortened. ^22

"Then if any man tells you, 'Behold, here is the [[people/YHVH|Christ]],' or, 'There,' don't believe it. ^23

For there will arise false christs, and false prophets, and they will show great signs and wonders, so as to lead astray, if possible, even the chosen ones. ^24

"Behold, I have told you beforehand. ^25

If therefore they tell you, 'Behold, he is in the wilderness,' don't go out; 'Behold, he is in the inner chambers,' don't believe it. ^26

For as the lightning flashes from the east, and is seen even to the west, so will be the coming of the [[people/YHVH|Son of Man]]. ^27

For wherever the carcass is, there is where the vultures{or, eagles} gather together. ^28

But immediately after the oppression of those days, the sun will be darkened, the moon will not give its light, the stars will fall from the sky, and the powers of the heavens will be shaken;{Isaiah 13:10; 34:4} ^29

and then the sign of the [[people/YHVH|Son of Man]] will appear in the sky. Then all the tribes of the earth will mourn, and they will see the Son of Man coming on the clouds of the sky with power and great glory. ^30

He will send out his angels with a great sound of a trumpet, and they will gather together his chosen ones from the four winds, from one end of the sky to the other. ^31

"Now from the fig tree learn this parable.  When its branch has now become tender, and puts forth its leaves, you know that the summer is near. ^32

Even so you also, when you see all these things, know that it is near, even at the doors. ^33

Most certainly I tell you, this generation{The word for "generation" (genea) can also be translated as "race."} will not pass away, until all these things are accomplished. ^34

Heaven and earth will pass away, but my words will not pass away. ^35

But no one knows of that day and hour, not even the angels of heaven, but my [[people/YHVH_2|Father]] only. ^36

"As the days of [[people/Noah|Noah]] were, so will be the coming of the [[people/YHVH|Son of Man]]. ^37

For as in those days which were before the flood they were eating and drinking, marrying and giving in marriage, until the day that [[people/Noah|Noah]] entered into the ark, ^38

and they didn't know until the flood came, and took them all away, so will be the coming of the [[people/YHVH|Son of Man]]. ^39

Then two men will be in the field:  one will be taken and one will be left; ^40

two women grinding at the mill, one will be taken and one will be left. ^41

Watch therefore, for you don't know in what hour your [[people/YHVH|Lord]] comes. ^42

But know this, that if the master of the house had known in what watch of the night the thief was coming, he would have watched, and would not have allowed his house to be broken into. ^43

Therefore also be ready, for in an hour that you don't expect, the [[people/YHVH|Son of Man]] will come. ^44

"Who then is the faithful and wise servant, whom his lord has set over his household, to give them their food in due season? ^45

Blessed is that servant whom his lord finds doing so when he comes. ^46

Most certainly I tell you that he will set him over all that he has. ^47

But if that evil servant should say in his heart, 'My lord is delaying his coming,' ^48

and begins to beat his fellow servants, and eat and drink with the drunkards, ^49

the lord of that servant will come in a day when he doesn't expect it, and in an hour when he doesn't know it, ^50

and will cut him in pieces, and appoint his portion with the hypocrites.  There is where the weeping and grinding of teeth will be. ^51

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