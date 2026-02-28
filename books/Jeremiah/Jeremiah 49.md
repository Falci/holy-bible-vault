---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 49
verses: 39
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
## Chapter 49
Of the children of [[people/Ben-ammi|Ammon]].  Thus says Yahweh:  Has Israel no sons? has he no heir? why then does Malcam possess Gad, and his people well in the cities of it? ^1

Therefore, behold, the days come, says Yahweh, that I will cause an alarm of war to be heard against Rabbah of the children of [[people/Ben-ammi|Ammon]]; and it shall become a desolate heap, and her daughters shall be burned with fire:  then shall Israel possess those who did possess him, says Yahweh. ^2

Wail, Heshbon, for Ai is laid waste; cry, you daughters of Rabbah, gird you with sackcloth:  lament, and run back and forth among the fences; for Malcam shall go into captivity, his priests and his princes together. ^3

Why glory you in the valleys, your flowing valley, backsliding daughter? who trusted in her treasures, [saying], Who shall come to me? ^4

Behold, I will bring a fear on you, says the Lord, Yahweh of Armies, from all who are round about you; and you shall be driven out every man right forth, and there shall be none to gather together the fugitives. ^5

But afterward I will bring back the captivity of the children of [[people/Ben-ammi|Ammon]], says Yahweh. ^6

Of Edom.  Thus says Yahweh of Armies:  Is wisdom no more in Teman? is counsel perished from the prudent? is their wisdom vanished? ^7

Flee you, turn back, dwell in the depths, inhabitants of Dedan; for I will bring the calamity of [[people/Esau|Esau]] on him, the time that I shall visit him. ^8

If grape gatherers came to you, would they not leave some gleaning grapes? if thieves by night, wouldn't they destroy until they had enough? ^9

But I have made [[people/Esau|Esau]] bare, I have uncovered his secret places, and he shall not be able to hide himself:  his seed is destroyed, and his brothers, and his neighbors; and he is no more. ^10

Leave your fatherless children, I will preserve them alive; and let your widows trust in me. ^11

For thus says Yahweh:  Behold, they to whom it didn't pertain to drink of the cup shall certainly drink; and are you he who shall altogether go unpunished? you shall not go unpunished, but you shall surely drink. ^12

For I have sworn by myself, says Yahweh, that Bozrah shall become an astonishment, a reproach, a waste, and a curse; and all the cities of it shall be perpetual wastes. ^13

I have heard news from Yahweh, and an ambassador is sent among the nations, [saying], Gather yourselves together, and come against her, and rise up to the battle. ^14

For, behold, I have made you small among the nations, and despised among men. ^15

As for your terror, the pride of your heart has deceived you, O you who dwell in the clefts of the rock, who hold the height of the hill:  though you should make your nest as high as the eagle, I will bring you down from there, says Yahweh. ^16

Edom shall become an astonishment:  everyone who passes by it shall be astonished, and shall hiss at all the plagues of it. ^17

As in the overthrow of Sodom and Gomorrah and the neighbor cities of it, says Yahweh, no man shall dwell there, neither shall any son of man sojourn therein. ^18

Behold, he shall come up like a lion from the pride of the Jordan against the strong habitation:  for I will suddenly make them run away from it; and whoever is chosen, him will I appoint over it: for who is like me? and who will appoint me a time? and who is the shepherd who will stand before me? ^19

Therefore hear the counsel of Yahweh, that he has taken against Edom; and his purposes, that he has purposed against the inhabitants of Teman:  Surely they shall drag them away, [even] the little ones of the flock; surely he shall make their habitation desolate over them. ^20

The earth trembles at the noise of their fall; there is a cry, the noise which is heard in the Red Sea{or, Sea of Reeds}. ^21

Behold, he shall come up and fly as the eagle, and spread out his wings against Bozrah:  and the heart of the mighty men of Edom at that day shall be as the heart of a woman in her pangs. ^22

Of Damascus.  Hamath is confounded, and Arpad; for they have heard evil news, they are melted away:  there is sorrow on the sea; it can't be quiet. ^23

Damascus has grown feeble, she turns herself to flee, and trembling has seized on her:  anguish and sorrows have taken hold of her, as of a woman in travail. ^24

How is the city of praise not forsaken, the city of my joy? ^25

Therefore her young men shall fall in her streets, and all the men of war shall be brought to silence in that day, says Yahweh of Armies. ^26

I will kindle a fire in the wall of Damascus, and it shall devour the palaces of Ben Hadad. ^27

Of Kedar, and of the kingdoms of Hazor, which [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon struck.  Thus says Yahweh:  Arise you, go up to Kedar, and destroy the children of the east. ^28

Their tents and their flocks shall they take; they shall carry away for themselves their curtains, and all their vessels, and their camels; and they shall cry to them, Terror on every side! ^29

Flee you, wander far off, dwell in the depths, you inhabitants of Hazor, says Yahweh; for [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon has taken counsel against you, and has conceived a purpose against you. ^30

Arise, go up to a nation that is at ease, that dwells without care, says Yahweh; that have neither gates nor bars, that dwell alone. ^31

Their camels shall be a booty, and the multitude of their livestock a spoil:  and I will scatter to all winds those who have the corners [of their hair] cut off; and I will bring their calamity from every side of them, says Yahweh. ^32

Hazor shall be a dwelling place of jackals, a desolation forever: no man shall dwell there, neither shall any son of man sojourn therein. ^33

The word of Yahweh that came to [[people/Jeremiah_6|Jeremiah]] the prophet concerning Elam, in the beginning of the reign of [[people/Mattaniah|Zedekiah]] king of Judah, saying, ^34

Thus says Yahweh of Armies:  Behold, I will break the bow of Elam, the chief of their might. ^35

On Elam will I bring the four winds from the four quarters of the sky, and will scatter them toward all those winds; and there shall be no nation where the outcasts of Elam shall not come. ^36

I will cause Elam to be dismayed before their enemies, and before those who seek their life; and I will bring evil on them, even my fierce anger, says Yahweh; and I will send the sword after them, until I have consumed them; ^37

and I will set my throne in Elam, and will destroy from there king and princes, says Yahweh. ^38

But it shall happen in the latter days, that I will bring back the captivity of Elam, says Yahweh. ^39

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