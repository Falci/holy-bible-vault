---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 29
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
## Chapter 29
Now these are the words of the letter that [[people/Jeremiah_6|Jeremiah]] the prophet sent from Jerusalem to the residue of the elders of the captivity, and to the priests, and to the prophets, and to all the people, whom [[people/Nebuchadnezzar|Nebuchadnezzar]] had carried away captive from Jerusalem to Babylon, ^1

(after that [[people/Jehoiachin|Jeconiah]] the king, and the queen mother, and the eunuchs, [and] the princes of Judah and Jerusalem, and the craftsmen, and the smiths, were departed from Jerusalem), ^2

by the hand of [[people/Elasah_2|Elasah]] the son of [[people/Shaphan_2|Shaphan]], and [[people/Gemariah|Gemariah]] the son of [[people/Hilkiah_3|Hilkiah]], (whom [[people/Mattaniah|Zedekiah]] king of Judah sent to Babylon to [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon), saying, ^3

Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]], to all the captivity, whom I have caused to be carried away captive from Jerusalem to Babylon: ^4

Build you houses, and dwell in them; and plant gardens, and eat the fruit of them. ^5

Take wives, and father sons and daughters; and take wives for your sons, and give your daughters to husbands, that they may bear sons and daughters; and multiply you there, and don't be diminished. ^6

Seek the peace of the city where I have caused you to be carried away captive, and pray to Yahweh for it; for in the peace of it shall you have peace. ^7

For thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Don't let your prophets who are in the midst of you, and your diviners, deceive you; neither listen you to your dreams which you cause to be dreamed. ^8

For they prophesy falsely to you in my name:  I have not sent them, says Yahweh. ^9

For thus says Yahweh, After seventy years are accomplished for Babylon, I will visit you, and perform my good word toward you, in causing you to return to this place. ^10

For I know the thoughts that I think toward you, says Yahweh, thoughts of peace, and not of evil, to give you hope in your latter end. ^11

You shall call on me, and you shall go and pray to me, and I will listen to you. ^12

You shall seek me, and find me, when you shall search for me with all your heart. ^13

I will be found by you, says Yahweh, and I will turn again your captivity, and I will gather you from all the nations, and from all the places where I have driven you, says Yahweh; and I will bring you again to the place from where I caused you to be carried away captive. ^14

Because you have said, Yahweh has raised us up prophets in Babylon; ^15

thus says Yahweh concerning the king who sits on the throne of [[people/David|David]], and concerning all the people who dwell in this city, your brothers who haven't gone forth with you into captivity; ^16

thus says Yahweh of Armies; Behold, I will send on them the sword, the famine, and the pestilence, and will make them like vile figs, that can't be eaten, they are so bad. ^17

I will pursue after them with the sword, with the famine, and with the pestilence, and will deliver them to be tossed back and forth among all the kingdoms of the earth, to be an object of horror, and an astonishment, and a hissing, and a reproach, among all the nations where I have driven them; ^18

because they have not listened to my words, says Yahweh, with which I sent to them my servants the prophets, rising up early and sending them; but you would not hear, says Yahweh. ^19

Hear you therefore the word of Yahweh, all you of the captivity, whom I have sent away from Jerusalem to Babylon. ^20

Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]], concerning [[people/Ahab_2|Ahab]] the son of [[people/Kolaiah_2|Kolaiah]], and concerning [[people/Zedekiah_4|Zedekiah]] the son of [[people/Maaseiah_6|Maaseiah]], who prophesy a lie to you in my name:  Behold, I will deliver them into the hand of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon; and he shall kill them before your eyes; ^21

and of them shall be taken up a curse by all the captives of Judah who are in Babylon, saying, Yahweh make you like [[people/Zedekiah_4|Zedekiah]] and like [[people/Ahab_2|Ahab]], whom the king of Babylon roasted in the fire; ^22

because they have worked folly in Israel, and have committed adultery with their neighbors' wives, and have spoken words in my name falsely, which I didn't command them; and I am he who knows, and am witness, says Yahweh. ^23

Concerning [[people/Shemaiah_21|Shemaiah]] the Nehelamite you shall speak, saying, ^24

Thus speaks Yahweh of Armies, the [[people/YHVH|God of Israel]], saying, Because you have sent letters in your own name to all the people who are at Jerusalem, and to [[people/Zephaniah_2|Zephaniah]] the son of [[people/Maaseiah_14|Maaseiah]], the priest, and to all the priests, saying, ^25

Yahweh has made you priest in the place of [[people/Jehoiada_3|Jehoiada]] the priest, that there may be officers in the house of Yahweh, for every man who is mad, and makes himself a prophet, that you should put him in the stocks and in shackles. ^26

Now therefore, why have you not rebuked [[people/Jeremiah_6|Jeremiah]] of Anathoth, who makes himself a prophet to you, ^27

because he has sent to us in Babylon, saying, [The captivity] is long:  build you houses, and dwell in them; and plant gardens, and eat the fruit of them? ^28

[[people/Zephaniah_2|Zephaniah]] the priest read this letter in the ears of [[people/Jeremiah_6|Jeremiah]] the prophet. ^29

Then came the word of Yahweh to [[people/Jeremiah_6|Jeremiah]], saying, ^30

Send to all them of the captivity, saying, Thus says Yahweh concerning [[people/Shemaiah_21|Shemaiah]] the Nehelamite:  Because Shemaiah has prophesied to you, and I didn't send him, and he has caused you to trust in a lie; ^31

therefore thus says Yahweh, Behold, I will punish [[people/Shemaiah_21|Shemaiah]] the Nehelamite, and his seed; he shall not have a man to dwell among this people, neither shall he see the good that I will do to my people, says Yahweh, because he has spoken rebellion against Yahweh. ^32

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