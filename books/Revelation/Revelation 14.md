---
type: chapter
book: Revelation 
book_id: 66 
chapter: 14
verses: 20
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
## Chapter 14
I saw, and behold, the [[people/YHVH|Lamb]] standing on Mount Zion, and with him a number, one hundred forty-four thousand, having his name, and the name of his [[people/YHVH_2|Father]], written on their foreheads. ^1

I heard a sound from heaven, like the sound of many waters, and like the sound of a great thunder.  The sound which I heard was like that of harpists playing on their harps. ^2

They sing a new song before the throne, and before the four living creatures and the elders.  No one could learn the song except the one hundred forty-four thousand, those who had been redeemed out of the earth. ^3

These are those who were not defiled with women, for they are virgins.  These are those who follow the [[people/YHVH|Lamb]] wherever he goes. These were redeemed by Jesus from among men, the first fruits to [[people/YHVH_2|God]] and to the Lamb. ^4

In their mouth was found no lie, for they are blameless.{TR adds "before the throne of God"} ^5

I saw an angel flying in mid heaven, having an eternal Good News to proclaim to those who dwell on the earth, and to every nation, tribe, language, and people. ^6

He said with a loud voice, "Fear the Lord, and give him glory; for the hour of his judgment has come.  Worship him who made the heaven, the earth, the sea, and the springs of waters!" ^7

Another, a second angel, followed, saying, "Babylon the great has fallen, which has made all the nations to drink of the wine of the wrath of her sexual immorality." ^8

Another angel, a third, followed them, saying with a great voice, "If anyone worships the beast and his image, and receives a mark on his forehead, or on his hand, ^9

he also will drink of the wine of the wrath of [[people/YHVH|God]], which is prepared unmixed in the cup of his anger. He will be tormented with fire and sulfur in the presence of the holy angels, and in the presence of the [[people/YHVH|Lamb]]. ^10

The smoke of their torment goes up forever and ever. They have no rest day and night, those who worship the beast and his image, and whoever receives the mark of his name. ^11

Here is the patience of the saints, those who keep the commandments of [[people/YHVH|God]], and the faith of [[people/YHVH|Jesus]]." ^12

I heard the voice from heaven saying, "Write, 'Blessed are the dead who die in the Lord from now on.'"  "Yes," says the Spirit, "that they may rest from their labors; for their works follow with them." ^13

I looked, and behold, a white cloud; and on the cloud one sitting like a son of man,{Daniel 7:13} having on his head a golden crown, and in his hand a sharp sickle. ^14

Another angel came out from the temple, crying with a loud voice to him who sat on the cloud, "Send forth your sickle, and reap; for the hour to reap has come; for the harvest of the earth is ripe!" ^15

He who sat on the cloud thrust his sickle on the earth, and the earth was reaped. ^16

Another angel came out from the temple which is in heaven. He also had a sharp sickle. ^17

Another angel came out from the altar, he who has power over fire, and he called with a great voice to him who had the sharp sickle, saying, "Send forth your sharp sickle, and gather the clusters of the vine of the earth, for the earth's grapes are fully ripe!" ^18

The angel thrust his sickle into the earth, and gathered the vintage of the earth, and threw it into the great winepress of the wrath of [[people/YHVH|God]]. ^19

The winepress was trodden outside of the city, and blood came out from the winepress, even to the bridles of the horses, as far as one thousand six hundred stadia.{1600 stadia = 296 kilometers or 184 miles} ^20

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