---
type: chapter
book: Nehemiah 
book_id: 16 
chapter: 9
verses: 38
---
# Nehemiah 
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
Now in the twenty-fourth day of this month the children of [[people/Jacob|Israel]] were assembled with fasting, and with sackcloth, and earth on them. ^1

The seed of [[people/Jacob|Israel]] separated themselves from all foreigners, and stood and confessed their sins, and the iniquities of their fathers. ^2

They stood up in their place, and read in the book of the law of Yahweh their God a fourth part of the day; and [another] fourth part they confessed, and worshiped Yahweh their God. ^3

Then stood up on the stairs of the Levites, [[people/Jeshua_7|Jeshua]], and [[people/Bani_7|Bani]], [[people/Kadmiel_2|Kadmiel]], [[people/Shebaniah_2|Shebaniah]], [[people/Bunni|Bunni]], [[people/Sherebiah_2|Sherebiah]], [[people/Bani_8|Bani]], [and] [[people/Chenani|Chenani]], and cried with a loud voice to Yahweh their God. ^4

Then the Levites, [[people/Jeshua_7|Jeshua]], and [[people/Kadmiel_2|Kadmiel]], [[people/Bani_7|Bani]], [[people/Hashabneiah_2|Hashabneiah]], [[people/Sherebiah_2|Sherebiah]], [[people/Hodiah_2|Hodiah]], [[people/Shebaniah_2|Shebaniah]], [and] [[people/Pethahiah_3|Pethahiah]], said, Stand up and bless Yahweh your God from everlasting to everlasting; and blessed be your glorious name, which is exalted above all blessing and praise. ^5

You are Yahweh, even you alone; you have made heaven, the heaven of heavens, with all their army, the earth and all things that are thereon, the seas and all that is in them, and you preserve them all; and the army of heaven worships you. ^6

You are Yahweh the God, who did choose [[people/Abram|Abram]], and brought him forth out of Ur of the Chaldees, and gave him the name of [[people/Abram|Abraham]], ^7

and found his heart faithful before you, and made a covenant with him to give the land of the Canaanite, the Hittite, the Amorite, and the Perizzite, and the Jebusite, and the Girgashite, to give it to his seed, and have performed your words; for you are righteous. ^8

You saw the affliction of our fathers in Egypt, and heard their cry by the Red Sea{or, Sea of Reeds}, ^9

and shown signs and wonders on [[people/Pharaoh_4|Pharaoh]], and on all his servants, and on all the people of his land; for you knew that they dealt proudly against them, and did get you a name, as it is this day. ^10

You divided the sea before them, so that they went through the midst of the sea on the dry land; and their pursuers you did cast into the depths, as a stone into the mighty waters. ^11

Moreover in a pillar of cloud you led them by day; and in a pillar of fire by night, to give them light in the way in which they should go. ^12

You came down also on Mount Sinai, and spoke with them from heaven, and gave them right ordinances and true laws, good statutes and commandments, ^13

and made known to them your holy Sabbath, and commanded them commandments, and statutes, and a law, by [[people/Moses|Moses]] your servant, ^14

and gave them bread from the sky for their hunger, and brought forth water for them out of the rock for their thirst, and commanded those who they should go in to possess the land which you had sworn to give them. ^15

But they and our fathers dealt proudly and hardened their neck, and didn't listen to your commandments, ^16

and refused to obey, neither were mindful of your wonders that you did among them, but hardened their neck, and in their rebellion appointed a captain to return to their bondage. But you are a [[people/YHVH|God]] ready to pardon, gracious and merciful, slow to anger, and abundant in loving kindness, and didn't forsake them. ^17

Yes, when they had made them a molten calf, and said, This is your God who brought you up out of Egypt, and had committed awful blasphemies; ^18

yet you in your manifold mercies didn't forsake them in the wilderness:  the pillar of cloud didn't depart from over them by day, to lead them in the way; neither the pillar of fire by night, to show them light, and the way in which they should go. ^19

You gave also your good Spirit to instruct them, and didn't withhold your manna from their mouth, and gave them water for their thirst. ^20

Yes, forty years did you sustain them in the wilderness, [and] they lacked nothing; their clothes didn't grow old, and their feet didn't swell. ^21

Moreover you gave them kingdoms and peoples, which you did allot after their portions:  so they possessed the land of [[people/Sihon|Sihon]], even the land of the king of Heshbon, and the land of [[people/Og|Og]] king of Bashan. ^22

Their children also multiplied you as the stars of the sky, and brought them into the land concerning which you did say to their fathers, that they should go in to possess it. ^23

So the children went in and possessed the land, and you subdued before them the inhabitants of the land, the Canaanites, and gave them into their hands, with their kings, and the peoples of the land, that they might do with them as they would. ^24

They took fortified cities, and a fat land, and possessed houses full of all good things, cisterns hewn out, vineyards, and olive groves, and fruit trees in abundance: so they ate, and were filled, and became fat, and delighted themselves in your great goodness. ^25

Nevertheless they were disobedient, and rebelled against you, and cast your law behind their back, and killed your prophets that testified against them to turn them again to you, and they committed awful blasphemies. ^26

Therefore you delivered them into the hand of their adversaries, who distressed them:  and in the time of their trouble, when they cried to you, you heard from heaven; and according to your manifold mercies you gave them saviors who saved them out of the hand of their adversaries. ^27

But after they had rest, they did evil again before you; therefore left you them in the hand of their enemies, so that they had the dominion over them:  yet when they returned, and cried to you, you heard from heaven; and many times did you deliver them according to your mercies, ^28

and testified against them, that you might bring them again to your law.  Yet they dealt proudly, and didn't listen to your commandments, but sinned against your ordinances, (which if a man do, he shall live in them), and withdrew the shoulder, and hardened their neck, and would not hear. ^29

Yet many years did you bear with them, and testified against them by your Spirit through your prophets: yet would they not give ear:  therefore gave you them into the hand of the peoples of the lands. ^30

Nevertheless in your manifold mercies you did not make a full end of them, nor forsake them; for you are a gracious and merciful [[people/YHVH|God]]. ^31

Now therefore, our [[people/YHVH|God]], the great, the mighty, and the awesome God, who keep covenant and loving kindness, don't let all the travail seem little before you, that has come on us, on our kings, on our princes, and on our priests, and on our prophets, and on our fathers, and on all your people, since the time of the kings of Assyria to this day. ^32

However you are just in all that is come on us; for you have dealt truly, but we have done wickedly; ^33

neither have our kings, our princes, our priests, nor our fathers, kept your law, nor listened to your commandments and your testimonies with which you did testify against them. ^34

For they have not served you in their kingdom, and in your great goodness that you gave them, and in the large and fat land which you gave before them, neither turned they from their wicked works. ^35

Behold, we are servants this day, and as for the land that you gave to our fathers to eat the fruit of it and the good of it, behold, we are servants in it. ^36

It yields much increase to the kings whom you have set over us because of our sins:  also they have power over our bodies, and over our livestock, at their pleasure, and we are in great distress. ^37

Yet for all this we make a sure covenant, and write it; and our princes, our Levites, [and] our priests, seal to it. ^38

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