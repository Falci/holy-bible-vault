---
type: chapter
book: Exodus 
book_id: 2 
chapter: 32
verses: 35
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
## Chapter 32
When the people saw that [[people/Moses|Moses]] delayed to come down from the mountain, the people gathered themselves together to [[people/Aaron|Aaron]], and said to him, "Come, make us gods, which shall go before us; for as for this Moses, the man who brought us up out of the land of Egypt, we don't know what has become of him." ^1

[[people/Aaron|Aaron]] said to them, "Take off the golden rings, which are in the ears of your wives, of your sons, and of your daughters, and bring them to me." ^2

All the people took off the golden rings which were in their ears, and brought them to Aaron. ^3

He received what they handed him, and fashioned it with an engraving tool, and made it a molten calf; and they said, "These are your gods, Israel, which brought you up out of the land of Egypt." ^4

When [[people/Aaron|Aaron]] saw this, he built an altar before it; and Aaron made a proclamation, and said, "Tomorrow shall be a feast to Yahweh." ^5

They rose up early on the next day, and offered burnt offerings, and brought peace offerings; and the people sat down to eat and to drink, and rose up to play. ^6

Yahweh spoke to [[people/Moses|Moses]], "Go, get down; for your people, who you brought up out of the land of Egypt, have corrupted themselves! ^7

They have turned aside quickly out of the way which I commanded them. They have made themselves a molten calf, and have worshiped it, and have sacrificed to it, and said, 'These are your gods, Israel, which brought you up out of the land of Egypt.'" ^8

Yahweh said to [[people/Moses|Moses]], "I have seen these people, and behold, they are a stiff-necked people. ^9

Now therefore leave me alone, that my wrath may burn hot against them, and that I may consume them; and I will make of you a great nation." ^10

[[people/Moses|Moses]] begged Yahweh his God, and said, "Yahweh, why does your wrath burn hot against your people, that you have brought forth out of the land of Egypt with great power and with a mighty hand? ^11

Why should the Egyptians speak, saying, 'He brought them forth for evil, to kill them in the mountains, and to consume them from the surface of the earth?'  Turn from your fierce wrath, and repent of this evil against your people. ^12

Remember [[people/Abram|Abraham]], [[people/Isaac|Isaac]], and Israel, your servants, to whom you swore by your own self, and said to them, 'I will multiply your seed as the stars of the sky, and all this land that I have spoken of I will give to your seed, and they shall inherit it forever.'" ^13

Yahweh repented of the evil which he said he would do to his people. ^14

[[people/Moses|Moses]] turned, and went down from the mountain, with the two tablets of the testimony in his hand; tablets that were written on both their sides; on the one side and on the other they were written. ^15

The tablets were the work of [[people/YHVH|God]], and the writing was the writing of God, engraved on the tables. ^16

When [[people/Joshua|Joshua]] heard the noise of the people as they shouted, he said to [[people/Moses|Moses]], "There is the noise of war in the camp." ^17

He said, "It isn't the voice of those who shout for victory, neither is it the voice of those who cry for being overcome; but the noise of those who sing that I hear." ^18

It happened, as soon as he came near to the camp, that he saw the calf and the dancing:  and [[people/Moses|Moses]]' anger grew hot, and he threw the tablets out of his hands, and broke them beneath the mountain. ^19

He took the calf which they had made, and burnt it with fire, ground it to powder, and scattered it on the water, and made the children of [[people/Jacob|Israel]] drink of it. ^20

[[people/Moses|Moses]] said to [[people/Aaron|Aaron]], "What did these people do to you, that you have brought a great sin on them?" ^21

[[people/Aaron|Aaron]] said, "Don't let the anger of my lord grow hot. You know the people, that they are set on evil. ^22

For they said to me, 'Make us gods, which shall go before us; for as for this [[people/Moses|Moses]], the man who brought us up out of the land of Egypt, we don't know what has become of him.' ^23

I said to them, 'Whoever has any gold, let them take it off:' so they gave it to me; and I threw it into the fire, and out came this calf." ^24

When [[people/Moses|Moses]] saw that the people had broken loose, (for [[people/Aaron|Aaron]] had let them loose for a derision among their enemies), ^25

then [[people/Moses|Moses]] stood in the gate of the camp, and said, "Whoever is on Yahweh's side, come to me!"  All the sons of [[people/Levi|Levi]] gathered themselves together to him. ^26

He said to them, "Thus says Yahweh, the God of Israel, 'Every man put his sword on his thigh, and go back and forth from gate to gate throughout the camp, and every man kill his brother, and every man his companion, and every man his neighbor.'" ^27

The sons of [[people/Levi|Levi]] did according to the word of [[people/Moses|Moses]]: and there fell of the people that day about three thousand men. ^28

[[people/Moses|Moses]] said, "Consecrate yourselves today to Yahweh, yes, every man against his son, and against his brother; that he may bestow on you a blessing this day." ^29

It happened on the next day, that [[people/Moses|Moses]] said to the people, "You have sinned a great sin.  Now I will go up to Yahweh. Perhaps I shall make atonement for your sin." ^30

[[people/Moses|Moses]] returned to Yahweh, and said, "Oh, this people have sinned a great sin, and have made themselves gods of gold. ^31

Yet now, if you will, forgive their sin--and if not, please blot me out of your book which you have written." ^32

Yahweh said to [[people/Moses|Moses]], "Whoever has sinned against me, him will I blot out of my book. ^33

Now go, lead the people to the place of which I have spoken to you.  Behold, my angel shall go before you. Nevertheless in the day when I punish, I will punish them for their sin." ^34

Yahweh struck the people, because they made the calf, which [[people/Aaron|Aaron]] made. ^35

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