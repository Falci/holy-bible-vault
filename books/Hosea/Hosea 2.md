---
type: chapter
book: Hosea 
book_id: 28 
chapter: 2
verses: 23
---
# Hosea 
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
## Chapter 2
"Say to your brothers, 'My people!'{'Ammi' in Hebrew} and to your sisters, 'My loved one!'{'Ruhamah' in Hebrew} ^1

Contend with your mother!  Contend, for she is not my wife, neither am I her husband; and let her put away her prostitution from her face, and her adulteries from between her breasts; ^2

Lest I strip her naked, and make her bare as in the day that she was born, and make her like a wilderness, and set her like a dry land, and kill her with thirst. ^3

Indeed, on her children I will have no mercy; for they are children of unfaithfulness; ^4

For their mother has played the prostitute.  She who conceived them has done shamefully; for she said, 'I will go after my lovers, who give me my bread and my water, my wool and my flax, my oil and my drink.' ^5

Therefore, behold, I will hedge up your way with thorns, and I will build a wall against her, that she can't find her way. ^6

She will follow after her lovers, but she won't overtake them; and she will seek them, but won't find them. Then she will say, 'I will go and return to my first husband; for then was it better with me than now.' ^7

For she did not know that I gave her the grain, the new wine, and the oil, and multiplied to her silver and gold, which they used for Baal. ^8

Therefore I will take back my grain in its time, and my new wine in its season, and will pluck away my wool and my flax which should have covered her nakedness. ^9

Now I will uncover her lewdness in the sight of her lovers, and no one will deliver her out of my hand. ^10

I will also cause all her celebrations to cease:  her feasts, her new moons, her Sabbaths, and all her solemn assemblies. ^11

I will lay waste her vines and her fig trees, about which she has said, 'These are my wages that my lovers have given me; and I will make them a forest,' and the animals of the field shall eat them. ^12

I will visit on her the days of the Baals, to which she burned incense, when she decked herself with her earrings and her jewels, and went after her lovers, and forgot me," says Yahweh. ^13

"Therefore, behold, I will allure her, and bring her into the wilderness, and speak tenderly to her. ^14

I will give her vineyards from there, and the valley of Achor for a door of hope; and she will respond there, as in the days of her youth, and as in the day when she came up out of the land of Egypt. ^15

It will be in that day," says Yahweh, "that you will call me 'my husband,' and no longer call me 'my master.' ^16

For I will take away the names of the Baals out of her mouth, and they will no longer be mentioned by name. ^17

In that day I will make a covenant for them with the animals of the field, and with the birds of the sky, and with the creeping things of the ground.  I will break the bow, the sword, and the battle out of the land, and will make them lie down safely. ^18

I will betroth you to me forever.  Yes, I will betroth you to me in righteousness, in justice, in loving kindness, and in compassion. ^19

I will even betroth you to me in faithfulness; and you shall know Yahweh. ^20

It will happen in that day, I will respond," says Yahweh, "I will respond to the heavens, and they will respond to the earth; ^21

and the earth will respond to the grain, and the new wine, and the oil; and they will respond to Jezreel. ^22

I will sow her to me in the earth; and I will have mercy on her who had not obtained mercy; and I will tell those who were not my people, 'You are my people;' and they will say, 'My [[people/YHVH|God]]!'" ^23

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