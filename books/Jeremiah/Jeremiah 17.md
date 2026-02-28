---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 17
verses: 27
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
## Chapter 17
The sin of Judah is written with a pen of iron, [and] with the point of a diamond:  it is engraved on the tablet of their heart, and on the horns of your altars; ^1

while their children remember their altars and their Asherim by the green trees on the high hills. ^2

My mountain in the field, I will give your substance and all your treasures for a spoil, [and] your high places, because of sin, throughout all your borders. ^3

You, even of yourself, shall discontinue from your heritage that I gave you; and I will cause you to serve your enemies in the land which you don't know:  for you have kindled a fire in my anger which shall burn forever. ^4

Thus says Yahweh:  Cursed is the man who trusts in man, and makes flesh his arm, and whose heart departs from Yahweh. ^5

For he shall be like the heath in the desert, and shall not see when good comes, but shall inhabit the parched places in the wilderness, a salt land and not inhabited. ^6

Blessed is the man who trusts in Yahweh, and whose trust Yahweh is. ^7

For he shall be as a tree planted by the waters, who spreads out its roots by the river, and shall not fear when heat comes, but its leaf shall be green; and shall not be careful in the year of drought, neither shall cease from yielding fruit. ^8

The heart is deceitful above all things, and it is exceedingly corrupt:  who can know it? ^9

I, Yahweh, search the mind, I try the heart, even to give every man according to his ways, according to the fruit of his doings. ^10

As the partridge that sits on [eggs] which she has not laid, so is he who gets riches, and not by right; in the midst of his days they shall leave him, and at his end he shall be a fool. ^11

A glorious throne, [set] on high from the beginning, is the place of our sanctuary. ^12

Yahweh, the hope of Israel, all who forsake you shall be disappointed.  Those who depart from me shall be written in the earth, because they have forsaken Yahweh, the spring of living waters. ^13

Heal me, O Yahweh, and I shall be healed; save me, and I shall be saved:  for you are my praise. ^14

Behold, they tell me, Where is the word of Yahweh? let it come now. ^15

As for me, I have not hurried from being a shepherd after you; neither have I desired the woeful day; you know: that which came out of my lips was before your face. ^16

Don't be a terror to me:  you are my refuge in the day of evil. ^17

Let them be disappointed who persecute me, but let not me be disappointed; let them be dismayed, but don't let me be dismayed; bring on them the day of evil, and destroy them with double destruction. ^18

Thus said Yahweh to me:  Go, and stand in the gate of the children of the people, through which the kings of Judah come in, and by which they go out, and in all the gates of Jerusalem; ^19

and tell them, Hear you the word of Yahweh, you kings of Judah, and all Judah, and all the inhabitants of Jerusalem, that enter in by these gates: ^20

Thus says Yahweh, Take heed to yourselves, and bear no burden on the Sabbath day, nor bring it in by the gates of Jerusalem; ^21

neither carry forth a burden out of your houses on the Sabbath day holy, neither do any work:  but make the Sabbath day, as I commanded your fathers. ^22

But they didn't listen, neither turn their ear, but made their neck stiff, that they might not hear, and might not receive instruction. ^23

It shall happen, if you diligently listen to me, says Yahweh, to bring in no burden through the gates of this city on the Sabbath day, but to make the Sabbath day holy, to do no work therein; ^24

then shall there enter in by the gates of this city kings and princes sitting on the throne of [[people/David|David]], riding in chariots and on horses, they, and their princes, the men of Judah, and the inhabitants of Jerusalem; and this city shall remain forever. ^25

They shall come from the cities of Judah, and from the places round about Jerusalem, and from the land of Benjamin, and from the lowland, and from the hill country, and from the South, bringing burnt offerings, and sacrifices, and meal offerings, and frankincense, and bringing [sacrifices of] thanksgiving, to the house of Yahweh. ^26

But if you will not listen to me to make the Sabbath day holy, and not to bear a burden and enter in at the gates of Jerusalem on the Sabbath day; then will I kindle a fire in the gates of it, and it shall devour the palaces of Jerusalem, and it shall not be quenched. ^27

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