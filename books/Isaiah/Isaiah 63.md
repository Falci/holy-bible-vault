---
type: chapter
book: Isaiah 
book_id: 23 
chapter: 63
verses: 19
---
# Isaiah 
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
## Chapter 63
Who is this who comes from Edom, with dyed garments from Bozrah? this who is glorious in his clothing, marching in the greatness of his strength?  I who speak in righteousness, mighty to save. ^1

Why are you red in your clothing, and your garments like him who treads in the wine vat? ^2

I have trodden the winepress alone; and of the peoples there was no man with me:  yes, I trod them in my anger, and trampled them in my wrath; and their lifeblood is sprinkled on my garments, and I have stained all my clothing. ^3

For the day of vengeance was in my heart, and the year of my redeemed is come. ^4

I looked, and there was none to help; and I wondered that there was none to uphold:  therefore my own arm brought salvation to me; and my wrath, it upheld me. ^5

I trod down the peoples in my anger, and made them drunk in my wrath, and I poured out their lifeblood on the earth. ^6

I will make mention of the loving kindnesses of Yahweh, [and] the praises of Yahweh, according to all that Yahweh has bestowed on us, and the great goodness toward the house of [[people/Jacob|Israel]], which he has bestowed on them according to his mercies, and according to the multitude of his loving kindnesses. ^7

For he said, Surely, they are my people, children who will not deal falsely:  so he was their [[people/YHVH|Savior]]. ^8

In all their affliction he was afflicted, and the angel of his presence saved them:  in his love and in his pity he redeemed them; and he bore them, and carried them all the days of old. ^9

But they rebelled, and grieved his holy Spirit: therefore he was turned to be their enemy, [and] himself fought against them. ^10

Then he remembered the days of old, [[people/Moses|Moses]] [and] his people, [saying], Where is he who brought them up out of the sea with the shepherds of his flock? where is he who put his holy Spirit in the midst of them? ^11

who caused his glorious arm to go at the right hand of [[people/Moses|Moses]]? who divided the waters before them, to make himself an everlasting name? ^12

who led them through the depths, as a horse in the wilderness, so that they didn't stumble? ^13

As the livestock that go down into the valley, the Spirit of Yahweh caused them to rest; so did you lead your people, to make yourself a glorious name. ^14

Look down from heaven, and see from the habitation of your holiness and of your glory:  where are your zeal and your mighty acts? the yearning of your heart and your compassion is restrained toward me. ^15

For you are our [[people/YHVH|Father]], though [[people/Abram|Abraham]] doesn't know us, and [[people/Jacob|Israel]] does not acknowledge us:  you, Yahweh, are our Father; our [[people/YHVH|Redeemer]] from everlasting is your name. ^16

O Yahweh, why do you make us to err from your ways, and harden our heart from your fear?  Return for your servants' sake, the tribes of your inheritance. ^17

Your holy people possessed [it] but a little while: our adversaries have trodden down your sanctuary. ^18

We are become as they over whom you never bear rule, as those who were not called by your name. ^19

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