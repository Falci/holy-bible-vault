---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 9
verses: 26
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
## Chapter 9
Oh that my head were waters, and my eyes a spring of tears, that I might weep day and night for the slain of the daughter of my people! ^1

Oh that I had in the wilderness a lodging place of wayfaring men; that I might leave my people, and go from them! for they are all adulterers, an assembly of treacherous men. ^2

They bend their tongue, [as it were] their bow, for falsehood; and they are grown strong in the land, but not for truth: for they proceed from evil to evil, and they don't know me, says Yahweh. ^3

Take you heed everyone of his neighbor, and don't you trust in any brother; for every brother will utterly supplant, and every neighbor will go about with slanders. ^4

They will deceive everyone his neighbor, and will not speak the truth:  they have taught their tongue to speak lies; they weary themselves to commit iniquity. ^5

Your habitation is in the midst of deceit; through deceit they refuse to know me, says Yahweh. ^6

Therefore thus says Yahweh of Armies, Behold, I will melt them, and try them; for how [else] should I do, because of the daughter of my people? ^7

Their tongue is a deadly arrow; it speaks deceit: one speaks peaceably to his neighbor with his mouth, but in his heart he lays wait for him. ^8

Shall I not visit them for these things? says Yahweh; shall not my soul be avenged on such a nation as this? ^9

For the mountains will I take up a weeping and wailing, and for the pastures of the wilderness a lamentation, because they are burned up, so that none passes through; neither can men hear the voice of the livestock; both the birds of the sky and the animals are fled, they are gone. ^10

I will make Jerusalem heaps, a dwelling place of jackals; and I will make the cities of Judah a desolation, without inhabitant. ^11

Who is the wise man, that may understand this? and [who is] he to whom the mouth of Yahweh has spoken, that he may declare it? why is the land perished and burned up like a wilderness, so that none passes through? ^12

Yahweh says, Because they have forsaken my law which I set before them, and have not obeyed my voice, neither walked therein, ^13

but have walked after the stubbornness of their own heart, and after the Baals, which their fathers taught them; ^14

therefore thus says Yahweh of Armies, the [[people/YHVH|God of Israel]], Behold, I will feed them, even this people, with wormwood, and give them water of gall to drink. ^15

I will scatter them also among the nations, whom neither they nor their fathers have known; and I will send the sword after them, until I have consumed them. ^16

Thus says Yahweh of Armies, Consider you, and call for the mourning women, that they may come; and send for the skillful women, that they may come: ^17

and let them make haste, and take up a wailing for us, that our eyes may run down with tears, and our eyelids gush out with waters. ^18

For a voice of wailing is heard out of Zion, How are we ruined! we are greatly confounded, because we have forsaken the land, because they have cast down our dwellings. ^19

Yet hear the word of Yahweh, you women, and let your ear receive the word of his mouth; and teach your daughters wailing, and everyone her neighbor lamentation. ^20

For death is come up into our windows, it is entered into our palaces; to cut off the children from outside, [and] the young men from the streets. ^21

Speak, Thus says Yahweh, The dead bodies of men shall fall as dung on the open field, and as the handful after the harvester; and none shall gather [them]. ^22

Thus says Yahweh, Don't let the wise man glory in his wisdom, neither let the mighty man glory in his might, don't let the rich man glory in his riches; ^23

but let him who glories glory in this, that he has understanding, and knows me, that I am Yahweh who exercises loving kindness, justice, and righteousness, in the earth: for in these things I delight, says Yahweh. ^24

Behold, the days come, says Yahweh, that I will punish all those who are circumcised in [their] uncircumcision: ^25

Egypt, and Judah, and Edom, and the children of [[people/Ben-ammi|Ammon]], and Moab, and all that have the corners [of their hair] cut off, who dwell in the wilderness; for all the nations are uncircumcised, and all the house of Israel are uncircumcised in heart. ^26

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