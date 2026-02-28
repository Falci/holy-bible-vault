---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 25
verses: 38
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
## Chapter 25
The word that came to [[people/Jeremiah_6|Jeremiah]] concerning all the people of Judah, in the fourth year of [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah (the same was the first year of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon), ^1

which [[people/Jeremiah_6|Jeremiah]] the prophet spoke to all the people of Judah, and to all the inhabitants of Jerusalem, saying: ^2

From the thirteenth year of [[people/Josiah|Josiah]] the son of [[people/Amon_2|Amon]], king of Judah, even to this day, these twenty-three years, the word of Yahweh has come to me, and I have spoken to you, rising up early and speaking; but you have not listened. ^3

Yahweh has sent to you all his servants the prophets, rising up early and sending them, (but you have not listened, nor inclined your ear to hear), ^4

saying, Return you now everyone from his evil way, and from the evil of your doings, and dwell in the land that Yahweh has given to you and to your fathers, from of old and even forevermore; ^5

and don't go after other gods to serve them or worship them, and don't provoke me to anger with the work of your hands; and I will do you no harm. ^6

Yet you have not listened to me, says Yahweh; that you may provoke me to anger with the work of your hands to your own hurt. ^7

Therefore thus says Yahweh of Armies:  Because you have not heard my words, ^8

behold, I will send and take all the families of the north, says Yahweh, and [I will send] to [[people/Nebuchadnezzar|Nebuchadnezzar]] the king of Babylon, my servant, and will bring them against this land, and against the inhabitants of it, and against all these nations round about; and I will utterly destroy them, and make them an astonishment, and a hissing, and perpetual desolations. ^9

Moreover I will take from them the voice of mirth and the voice of gladness, the voice of the bridegroom and the voice of the bride, the sound of the millstones, and the light of the lamp. ^10

This whole land shall be a desolation, and an astonishment; and these nations shall serve the king of Babylon seventy years. ^11

It shall happen, when seventy years are accomplished, that I will punish the king of Babylon, and that nation, says Yahweh, for their iniquity, and the land of the Chaldeans; and I will make it desolate forever. ^12

I will bring on that land all my words which I have pronounced against it, even all that is written in this book, which [[people/Jeremiah_6|Jeremiah]] has prophesied against all the nations. ^13

For many nations and great kings shall make bondservants of them, even of them; and I will recompense them according to their deeds, and according to the work of their hands. ^14

For thus says Yahweh, the God of Israel, to me:  take this cup of the wine of wrath at my hand, and cause all the nations, to whom I send you, to drink it. ^15

They shall drink, and reel back and forth, and be mad, because of the sword that I will send among them. ^16

Then took I the cup at Yahweh's hand, and made all the nations to drink, to whom Yahweh had sent me: ^17

[to wit], Jerusalem, and the cities of Judah, and the kings of it, and the princes of it, to make them a desolation, an astonishment, a hissing, and a curse, as it is this day; ^18

[[people/Pharaoh_8|Pharaoh]] king of Egypt, and his servants, and his princes, and all his people; ^19

and all the mixed people, and all the kings of the land of the Uz, and all the kings of the Philistines, and Ashkelon, and Gaza, and Ekron, and the remnant of Ashdod; ^20

Edom, and Moab, and the children of [[people/Ben-ammi|Ammon]]; ^21

and all the kings of Tyre, and all the kings of Sidon, and the kings of the isle which is beyond the sea; ^22

Dedan, and Tema, and Buz, and all who have the corners [of their hair] cut off; ^23

and all the kings of Arabia, and all the kings of the mixed people who dwell in the wilderness; ^24

and all the kings of Zimri, and all the kings of Elam, and all the kings of the Medes; ^25

and all the kings of the north, far and near, one with another; and all the kingdoms of the world, which are on the surface of the earth:  and the king of Sheshach shall drink after them. ^26

You shall tell them, Thus says Yahweh of Armies, the [[people/YHVH|God of Israel]]:  Drink you, and be drunken, and spew, and fall, and rise no more, because of the sword which I will send among you. ^27

It shall be, if they refuse to take the cup at your hand to drink, then shall you tell them, Thus says Yahweh of Armies:  You shall surely drink. ^28

For, behold, I begin to work evil at the city which is called by my name; and should you be utterly unpunished? You shall not be unpunished; for I will call for a sword on all the inhabitants of the earth, says Yahweh of Armies. ^29

Therefore prophesy you against them all these words, and tell them, Yahweh will roar from on high, and utter his voice from his holy habitation; he will mightily roar against his fold; he will give a shout, as those who tread [the grapes], against all the inhabitants of the earth. ^30

A noise shall come even to the end of the earth; for Yahweh has a controversy with the nations; he will enter into judgment with all flesh:  as for the wicked, he will give them to the sword, says Yahweh. ^31

Thus says Yahweh of Armies, Behold, evil shall go forth from nation to nation, and a great storm shall be raised up from the uttermost parts of the earth. ^32

The slain of Yahweh shall be at that day from one end of the earth even to the other end of the earth: they shall not be lamented, neither gathered, nor buried; they shall be dung on the surface of the ground. ^33

Wail, you shepherds, and cry; and wallow [in ashes], you principal of the flock; for the days of your slaughter and of your dispersions are fully come, and you shall fall like a goodly vessel. ^34

The shepherds shall have no way to flee, nor the principal of the flock to escape. ^35

A voice of the cry of the shepherds, and the wailing of the principal of the flock! for Yahweh lays waste their pasture. ^36

The peaceable folds are brought to silence because of the fierce anger of Yahweh. ^37

He has left his covert, as the lion; for their land is become an astonishment because of the fierceness of the oppressing [sword], and because of his fierce anger. ^38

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