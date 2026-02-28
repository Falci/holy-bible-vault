---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 36
verses: 32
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
## Chapter 36
It happened in the fourth year of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah, that this word came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, saying, ^1

Take a scroll of a book, and write therein all the words that I have spoken to you against Israel, and against Judah, and against all the nations, from the day I spoke to you, from the days of [[people/Josiah|Josiah]], even to this day. ^2

It may be that the house of [[people/Judah|Judah]] will hear all the evil which I purpose to do to them; that they may return every man from his evil way; that I may forgive their iniquity and their sin. ^3

Then [[people/Jeremiah_6|Jeremiah]] called [[people/Baruch_4|Baruch]] the son of [[people/Neriah|Neriah]]; and Baruch wrote from the mouth of Jeremiah all the words of Yahweh, which he had spoken to him, on a scroll of a book. ^4

[[people/Jeremiah_6|Jeremiah]] commanded [[people/Baruch_4|Baruch]], saying, I am shut up; I can't go into the house of Yahweh: ^5

therefore go you, and read in the scroll, which you have written from my mouth, the words of Yahweh in the ears of the people in Yahweh's house on the fast day; and also you shall read them in the ears of all Judah who come out of their cities. ^6

It may be they will present their supplication before Yahweh, and will return everyone from his evil way; for great is the anger and the wrath that Yahweh has pronounced against this people. ^7

[[people/Baruch_4|Baruch]] the son of [[people/Neriah|Neriah]] did according to all that [[people/Jeremiah_6|Jeremiah]] the prophet commanded him, reading in the book the words of Yahweh in Yahweh's house. ^8

Now it happened in the fifth year of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah, in the ninth month, that all the people in Jerusalem, and all the people who came from the cities of Judah to Jerusalem, proclaimed a fast before Yahweh. ^9

Then read [[people/Baruch_4|Baruch]] in the book the words of [[people/Jeremiah_6|Jeremiah]] in the house of Yahweh, in the chamber of [[people/Gemariah|Gemariah]] the son of [[people/Shaphan_2|Shaphan]], the scribe, in the upper court, at the entry of the new gate of Yahweh's house, in the ears of all the people. ^10

When [[people/Micaiah_6|Micaiah]] the son of [[people/Gemariah|Gemariah]], the son of [[people/Shaphan_2|Shaphan]], had heard out of the book all the words of Yahweh, ^11

he went down into the king's house, into the scribe's chamber: and behold, all the princes were sitting there, [to wit], [[people/Elishama_6|Elishama]] the scribe, and [[people/Delaiah_5|Delaiah]] the son of [[people/Shemaiah_21|Shemaiah]], and [[people/Elnathan|Elnathan]] the son of [[people/Achbor_2|Achbor]], and [[people/Gemariah|Gemariah]] the son of [[people/Shaphan_2|Shaphan]], and [[people/Zedekiah_5|Zedekiah]] the son of [[people/Hananiah_10|Hananiah]], and all the princes. ^12

Then [[people/Micaiah_6|Micaiah]] declared to them all the words that he had heard, when [[people/Baruch_4|Baruch]] read the book in the ears of the people. ^13

Therefore all the princes sent [[people/Jehudi|Jehudi]] the son of [[people/Nethaniah_4|Nethaniah]], the son of [[people/Shelemiah_5|Shelemiah]], the son of [[people/Cushi|Cushi]], to [[people/Baruch_4|Baruch]], saying, Take in your hand the scroll in which you have read in the ears of the people, and come.  So Baruch the son of [[people/Neriah|Neriah]] took the scroll in his hand, and came to them. ^14

They said to him, Sit down now, and read it in our ears. So [[people/Baruch_4|Baruch]] read it in their ears. ^15

Now it happened, when they had heard all the words, they turned in fear one toward another, and said to [[people/Baruch_4|Baruch]], We will surely tell the king of all these words. ^16

They asked [[people/Baruch_4|Baruch]], saying, Tell us now, How did you write all these words at his mouth? ^17

Then [[people/Baruch_4|Baruch]] answered them, He pronounced all these words to me with his mouth, and I wrote them with ink in the book. ^18

Then said the princes to [[people/Baruch_4|Baruch]], Go, hide you, you and [[people/Jeremiah_6|Jeremiah]]; and let no man know where you are. ^19

They went in to the king into the court; but they had laid up the scroll in the chamber of [[people/Elishama_6|Elishama]] the scribe; and they told all the words in the ears of the king. ^20

So the king sent [[people/Jehudi|Jehudi]] to get the scroll; and he took it out of the chamber of [[people/Elishama_6|Elishama]] the scribe.  Jehudi read it in the ears of the king, and in the ears of all the princes who stood beside the king. ^21

Now the king was sitting in the winter house in the ninth month: and [there was a fire in] the brazier burning before him. ^22

It happened, when [[people/Jehudi|Jehudi]] had read three or four leaves, that [the king] cut it with the penknife, and cast it into the fire that was in the brazier, until all the scroll was consumed in the fire that was in the brazier. ^23

They were not afraid, nor tore their garments, neither the king, nor any of his servants who heard all these words. ^24

Moreover [[people/Elnathan|Elnathan]] and [[people/Delaiah_5|Delaiah]] and [[people/Gemariah|Gemariah]] had made intercession to the king that he would not burn the scroll; but he would not hear them. ^25

The king commanded [[people/Jerahmeel_3|Jerahmeel]] the king's son, and [[people/Seraiah_9|Seraiah]] the son of [[people/Azriel_3|Azriel]], and [[people/Shelemiah_6|Shelemiah]] the son of [[people/Abdeel|Abdeel]], to take [[people/Baruch_4|Baruch]] the scribe and [[people/Jeremiah_6|Jeremiah]] the prophet; but Yahweh hid them. ^26

Then the word of Yahweh came to [[people/Jeremiah_6|Jeremiah]], after that the king had burned the scroll, and the words which [[people/Baruch_4|Baruch]] wrote at the mouth of Jeremiah, saying, ^27

Take again another scroll, and write in it all the former words that were in the first scroll, which [[people/Eliakim_2|Jehoiakim]] the king of Judah has burned. ^28

Concerning [[people/Eliakim_2|Jehoiakim]] king of Judah you shall say, Thus says Yahweh:  You have burned this scroll, saying, Why have you written therein, saying, The king of Babylon shall certainly come and destroy this land, and shall cause to cease from there man and animal? ^29

Therefore thus says Yahweh concerning [[people/Eliakim_2|Jehoiakim]] king of Judah:  He shall have none to sit on the throne of [[people/David|David]]; and his dead body shall be cast out in the day to the heat, and in the night to the frost. ^30

I will punish him and his seed and his servants for their iniquity; and I will bring on them, and on the inhabitants of Jerusalem, and on the men of Judah, all the evil that I have pronounced against them, but they didn't listen. ^31

Then took [[people/Jeremiah_6|Jeremiah]] another scroll, and gave it to [[people/Baruch_4|Baruch]] the scribe, the son of [[people/Neriah|Neriah]], who wrote therein from the mouth of Jeremiah all the words of the book which [[people/Eliakim_2|Jehoiakim]] king of Judah had burned in the fire; and there were added besides to them many like words. ^32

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