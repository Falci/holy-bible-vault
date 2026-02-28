---
type: chapter
book: Revelation 
book_id: 66 
chapter: 11
verses: 19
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
## Chapter 11
A reed like a rod was given to me.  Someone said, "Rise, and measure [[people/YHVH|God]]'s temple, and the altar, and those who worship in it. ^1

Leave out the court which is outside of the temple, and don't measure it, for it has been given to the nations. They will tread the holy city under foot for forty-two months. ^2

I will give power to my two witnesses, and they will prophesy one thousand two hundred sixty days, clothed in sackcloth." ^3

These are the two olive trees and the two lampstands, standing before the [[people/YHVH|Lord of the earth]]. ^4

If anyone desires to harm them, fire proceeds out of their mouth and devours their enemies.  If anyone desires to harm them, he must be killed in this way. ^5

These have the power to shut up the sky, that it may not rain during the days of their prophecy.  They have power over the waters, to turn them into blood, and to strike the earth with every plague, as often as they desire. ^6

When they have finished their testimony, the beast that comes up out of the abyss will make war with them, and overcome them, and kill them. ^7

Their dead bodies will be in the street of the great city, which spiritually is called Sodom and Egypt, where also their [[people/YHVH|Lord]] was crucified. ^8

From among the peoples, tribes, languages, and nations people will look at their dead bodies for three and a half days, and will not allow their dead bodies to be laid in a tomb. ^9

Those who dwell on the earth rejoice over them, and they will be glad.  They will give gifts to one another, because these two prophets tormented those who dwell on the earth. ^10

After the three and a half days, the breath of life from [[people/YHVH|God]] entered into them, and they stood on their feet. Great fear fell on those who saw them. ^11

I heard a loud voice from heaven saying to them, "Come up here!" They went up into heaven in the cloud, and their enemies saw them. ^12

In that day there was a great earthquake, and a tenth of the city fell.  Seven thousand people were killed in the earthquake, and the rest were terrified, and gave glory to the [[people/YHVH|God of heaven]]. ^13

The second woe is past.  Behold, the third woe comes quickly. ^14

The seventh angel sounded, and great voices in heaven followed, saying, "The kingdom of the world has become the Kingdom of our [[people/YHVH_2|Lord]], and of his [[people/YHVH|Christ]].  He will reign forever and ever!" ^15

The twenty-four elders, who sit on their thrones before [[people/YHVH_2|God]]'s throne, fell on their faces and worshiped God, ^16

saying:  "We give you thanks, Lord God, the [[people/YHVH|Almighty]], the one who is and who was{TR adds "and who is coming"}; because you have taken your great power, and reigned. ^17

The nations were angry, and your wrath came, as did the time for the dead to be judged, and to give your bondservants the prophets, their reward, as well as to the saints, and those who fear your name, to the small and the great; and to destroy those who destroy the earth." ^18

[[people/YHVH|God]]'s temple that is in heaven was opened, and the ark of the Lord's covenant was seen in his temple.  Lightnings, sounds, thunders, an earthquake, and great hail followed. ^19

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