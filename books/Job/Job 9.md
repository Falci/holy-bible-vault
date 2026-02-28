---
type: chapter
book: Job 
book_id: 18 
chapter: 9
verses: 35
---
# Job 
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
Then [[people/Job|Job]] answered, ^1

"Truly I know that it is so, but how can man be just with [[people/YHVH|God]]? ^2

If he is pleased to contend with him, he can't answer him one time in a thousand. ^3

God who is wise in heart, and mighty in strength: who has hardened himself against him, and prospered? ^4

He removes the mountains, and they don't know it, when he overturns them in his anger. ^5

He shakes the earth out of its place.  Its pillars tremble. ^6

He commands the sun, and it doesn't rise, and seals up the stars. ^7

He alone stretches out the heavens, and treads on the waves of the sea. ^8

He makes the Bear, Orion, and the Pleiades, and the chambers of the south. ^9

He does great things past finding out; yes, marvelous things without number. ^10

Behold, he goes by me, and I don't see him.  He passes on also, but I don't perceive him. ^11

Behold, he snatches away.  Who can hinder him?  Who will ask him, 'What are you doing?' ^12

"[[people/YHVH|God]] will not withdraw his anger.  The helpers of Rahab stoop under him. ^13

How much less shall I answer him, And choose my words to argue with him? ^14

Though I were righteous, yet I wouldn't answer him. I would make supplication to my judge. ^15

If I had called, and he had answered me, yet I wouldn't believe that he listened to my voice. ^16

For he breaks me with a storm, and multiplies my wounds without cause. ^17

He will not allow me to catch my breath, but fills me with bitterness. ^18

If it is a matter of strength, behold, he is mighty! If of justice, 'Who,' says he, 'will summon me?' ^19

Though I am righteous, my own mouth shall condemn me. Though I am blameless, it shall prove me perverse. ^20

I am blameless.  I don't regard myself.  I despise my life. ^21

"It is all the same.  Therefore I say he destroys the blameless and the wicked. ^22

If the scourge kills suddenly, he will mock at the trial of the innocent. ^23

The earth is given into the hand of the wicked. He covers the faces of the judges of it.  If not he, then who is it? ^24

"Now my days are swifter than a runner.  They flee away, they see no good, ^25

They have passed away as the swift ships, as the eagle that swoops on the prey. ^26

If I say, 'I will forget my complaint, I will put off my sad face, and cheer up;' ^27

I am afraid of all my sorrows, I know that you will not hold me innocent. ^28

I shall be condemned.  Why then do I labor in vain? ^29

If I wash myself with snow, and cleanse my hands with lye, ^30

yet you will plunge me in the ditch.  My own clothes shall abhor me. ^31

For he is not a man, as I am, that I should answer him, that we should come together in judgment. ^32

There is no umpire between us, that might lay his hand on us both. ^33

Let him take his rod away from me.  Let his terror not make me afraid; ^34

then I would speak, and not fear him, for I am not so in myself. ^35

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