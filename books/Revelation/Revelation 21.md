---
type: chapter
book: Revelation 
book_id: 66 
chapter: 21
verses: 27
---
# Revelation 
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
I saw a new heaven and a new earth:  for the first heaven and the first earth have passed away, and the sea is no more. ^1

I saw the holy city, New Jerusalem, coming down out of heaven from [[people/YHVH|God]], made ready like a bride adorned for her husband. ^2

I heard a loud voice out of heaven saying, "Behold, [[people/YHVH|God]]'s dwelling is with people, and he will dwell with them, and they will be his people, and God himself will be with them as their God. ^3

He will wipe away from them every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more.  The first things have passed away." ^4

He who sits on the throne said, "Behold, I am making all things new." He said, "Write, for these words of God are faithful and true." ^5

He said to me, "It is done!  I am the Alpha and the Omega, the Beginning and the End.  I will give freely to him who is thirsty from the spring of the water of life. ^6

He who overcomes, I will give him these things. I will be his [[people/YHVH|God]], and he will be my son. ^7

But for the cowardly, unbelieving, sinners, abominable, murderers, sexually immoral, sorcerers,{The word for "sorcerers" here also includes users of potions and drugs.} idolaters, and all liars, their part is in the lake that burns with fire and sulfur, which is the second death." ^8

One of the seven angels who had the seven bowls, who were loaded with the seven last plagues came, and he spoke with me, saying, "Come here.  I will show you the wife, the [[people/YHVH|Lamb]]'s bride." ^9

He carried me away in the Spirit to a great and high mountain, and showed me the holy city, Jerusalem, coming down out of heaven from [[people/YHVH|God]], ^10

having the glory of [[people/YHVH|God]].  Her light was like a most precious stone, as if it was a jasper stone, clear as crystal; ^11

having a great and high wall; having twelve gates, and at the gates twelve angels; and names written on them, which are the names of the twelve tribes of the children of [[people/Jacob|Israel]]. ^12

On the east were three gates; and on the north three gates; and on the south three gates; and on the west three gates. ^13

The wall of the city had twelve foundations, and on them twelve names of the twelve Apostles of the [[people/YHVH|Lamb]]. ^14

He who spoke with me had for a measure, a golden reed, to measure the city, its gates, and its walls. ^15

The city lies foursquare, and its length is as great as its breadth. He measured the city with the reed, Twelve thousand twelve stadia{12,012 stadia = or 2,221 kilometers or 1,380 miles. TR reads 12,000 stadia instead of 12,012 stadia.}. Its length, breadth, and height are equal. ^16

Its wall is one hundred forty-four cubits,{144 cubits is about 65.8 meters or 216 feet} by the measure of a man, that is, of an angel. ^17

The construction of its wall was jasper.  The city was pure gold, like pure glass. ^18

The foundations of the city's wall were adorned with all kinds of precious stones.  The first foundation was jasper; the second, sapphire{or, lapis lazuli}; the third, chalcedony; the fourth, emerald; ^19

the fifth, sardonyx; the sixth, sardius; the seventh, chrysolite; the eighth, beryl; the ninth, topaz; the tenth, chrysoprasus; the eleventh, jacinth; and the twelfth, amethyst. ^20

The twelve gates were twelve pearls.  Each one of the gates was made of one pearl.  The street of the city was pure gold, like transparent glass. ^21

I saw no temple in it, for the Lord God, the [[people/YHVH|Almighty]], and the [[people/YHVH|Lamb]], are its temple. ^22

The city has no need for the sun, neither of the moon, to shine, for the very glory of [[people/YHVH|God]] illuminated it, and its lamp is the [[people/YHVH|Lamb]]. ^23

The nations will walk in its light.  The kings of the earth bring the glory and honor of the nations into it. ^24

Its gates will in no way be shut by day (for there will be no night there), ^25

and they shall bring the glory and the honor of the nations into it so that they may enter. ^26

There will in no way enter into it anything profane, or one who causes an abomination or a lie, but only those who are written in the [[people/YHVH|Lamb]]'s book of life. ^27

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