---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 3
verses: 25
---
# Jeremiah 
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
## Chapter 3
They say, If a man put away his wife, and she go from him, and become another man's, will he return to her again? Won't that land be greatly polluted?  But you have played the prostitute with many lovers; yet return again to me, says Yahweh. ^1

Lift up your eyes to the bare heights, and see; where have you not been lain with?  By the ways have you sat for them, as an Arabian in the wilderness; and you have polluted the land with your prostitution and with your wickedness. ^2

Therefore the showers have been withheld, and there has been no latter rain; yet you have a prostitute's forehead, you refused to be ashamed. ^3

Will you not from this time cry to me, My Father, you are the guide of my youth? ^4

Will he retain [his anger] forever? will he keep it to the end? Behold, you have spoken and have done evil things, and have had your way. ^5

Moreover Yahweh said to me in the days of [[people/Josiah|Josiah]] the king, Have you seen that which backsliding Israel has done? she is gone up on every high mountain and under every green tree, and there has played the prostitute. ^6

I said after she had done all these things, She will return to me; but she didn't return:  and her treacherous sister Judah saw it. ^7

I saw, when, for this very cause that backsliding Israel had committed adultery, I had put her away and given her a bill of divorce, yet treacherous Judah, her sister, didn't fear; but she also went and played the prostitute. ^8

It happened through the lightness of her prostitution, that the land was polluted, and she committed adultery with stones and with stocks. ^9

Yet for all this her treacherous sister Judah has not returned to me with her whole heart, but only in pretense, says Yahweh. ^10

Yahweh said to me, Backsliding Israel has shown herself more righteous than treacherous Judah. ^11

Go, and proclaim these words toward the north, and say, Return, you backsliding Israel, says Yahweh; I will not look in anger on you; for I am merciful, says Yahweh, I will not keep [anger] forever. ^12

Only acknowledge your iniquity, that you have transgressed against Yahweh your God, and have scattered your ways to the strangers under every green tree, and you have not obeyed my voice, says Yahweh. ^13

Return, backsliding children, says Yahweh; for I am a husband to you: and I will take you one of a city, and two of a family, and I will bring you to Zion: ^14

and I will give you shepherds according to my heart, who shall feed you with knowledge and understanding. ^15

It shall come to pass, when you are multiplied and increased in the land, in those days, says Yahweh, they shall say no more, The ark of the covenant of Yahweh; neither shall it come to mind; neither shall they remember it; neither shall they miss it; neither shall it be made any more. ^16

At that time they shall call Jerusalem the throne of Yahweh; and all the nations shall be gathered to it, to the name of Yahweh, to Jerusalem:  neither shall they walk any more after the stubbornness of their evil heart. ^17

In those days the house of [[people/Judah|Judah]] shall walk with the house of [[people/Jacob|Israel]], and they shall come together out of the land of the north to the land that I gave for an inheritance to your fathers. ^18

But I said, How I will put you among the children, and give you a pleasant land, a goodly heritage of the armies of the nations! and I said, You shall call me My [[people/YHVH|Father]], and shall not turn away from following me. ^19

Surely as a wife treacherously departs from her husband, so have you dealt treacherously with me, house of [[people/Jacob|Israel]], says Yahweh. ^20

A voice is heard on the bare heights, the weeping [and] the petitions of the children of [[people/Jacob|Israel]]; because they have perverted their way, they have forgotten Yahweh their God. ^21

Return, you backsliding children, I will heal your backsliding. Behold, we are come to you; for you are Yahweh our God. ^22

Truly in vain is [the help that is looked for] from the hills, the tumult on the mountains:  truly in Yahweh our God is the salvation of Israel. ^23

But the shameful thing has devoured the labor of our fathers from our youth, their flocks and their herds, their sons and their daughters. ^24

Let us lie down in our shame, and let our confusion cover us; for we have sinned against Yahweh our God, we and our fathers, from our youth even to this day; and we have not obeyed the voice of Yahweh our God. ^25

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