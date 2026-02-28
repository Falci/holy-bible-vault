---
type: chapter
book: Acts 
book_id: 44 
chapter: 2
verses: 47
---
# Acts 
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
## Chapter 2
Now when the day of Pentecost had come, they were all with one accord in one place. ^1

Suddenly there came from the sky a sound like the rushing of a mighty wind, and it filled all the house where they were sitting. ^2

Tongues like fire appeared and were distributed to them, and one sat on each of them. ^3

They were all filled with the Holy Spirit, and began to speak with other languages, as the Spirit gave them the ability to speak. ^4

Now there were dwelling in Jerusalem Jews, devout men, from every nation under the sky. ^5

When this sound was heard, the multitude came together, and were bewildered, because everyone heard them speaking in his own language. ^6

They were all amazed and marveled, saying to one another, "Behold, aren't all these who speak Galileans? ^7

How do we hear, everyone in our own native language? ^8

Parthians, Medes, Elamites, and people from Mesopotamia, Judea, Cappadocia, Pontus, Asia, ^9

Phrygia, Pamphylia, Egypt, the parts of Libya around Cyrene, visitors from Rome, both Jews and proselytes, ^10

Cretans and Arabians:  we hear them speaking in our languages the mighty works of [[people/YHVH|God]]!" ^11

They were all amazed, and were perplexed, saying one to another, "What does this mean?" ^12

Others, mocking, said, "They are filled with new wine." ^13

But [[people/Simon|Peter]], standing up with the eleven, lifted up his voice, and spoke out to them, "You men of Judea, and all you who dwell at Jerusalem, let this be known to you, and listen to my words. ^14

For these aren't drunken, as you suppose, seeing it is only the third hour of the day{about 9:00 AM}. ^15

But this is what has been spoken through the prophet [[people/Joel_11|Joel]]: ^16

'It will be in the last days, says [[people/YHVH|God]], that I will pour out my Spirit on all flesh.  Your sons and your daughters will prophesy.  Your young men will see visions. Your old men will dream dreams. ^17

Yes, and on my servants and on my handmaidens in those days, I will pour out my Spirit, and they will prophesy. ^18

I will show wonders in the sky above, and signs on the earth beneath; blood, and fire, and billows of smoke. ^19

The sun will be turned into darkness, and the moon into blood, before the great and glorious day of the Lord comes. ^20

It will be, that whoever will call on the name of the Lord will be saved.'{Joel 2:28-32} ^21

"Men of Israel, hear these words!  [[people/YHVH|Jesus]] of Nazareth, a man approved by [[people/YHVH|God]] to you by mighty works and wonders and signs which God did by him in the midst of you, even as you yourselves know, ^22

him, being delivered up by the determined counsel and foreknowledge of [[people/YHVH|God]], you have taken by the hand of lawless men, crucified and killed; ^23

whom [[people/YHVH|God]] raised up, having freed him from the agony of death, because it was not possible that he should be held by it. ^24

For [[people/David|David]] says concerning him, 'I saw the Lord always before my face, For he is on my right hand, that I should not be moved. ^25

Therefore my heart was glad, and my tongue rejoiced. Moreover my flesh also will dwell in hope; ^26

because you will not leave my soul in Hades{or, Hell}, neither will you allow your [[people/YHVH|Holy One]] to see decay. ^27

You made known to me the ways of life.  You will make me full of gladness with your presence.'{Psalm 16:8-11} ^28

"Brothers, I may tell you freely of the patriarch [[people/David|David]], that he both died and was buried, and his tomb is with us to this day. ^29

Therefore, being a prophet, and knowing that [[people/YHVH|God]] had sworn with an oath to him that of the fruit of his body, according to the flesh, he would raise up the Christ to sit on his throne, ^30

he foreseeing this spoke about the resurrection of the [[people/YHVH|Christ]], that neither was his soul left in Hades{or, Hell}, nor did his flesh see decay. ^31

This [[people/YHVH|Jesus]] [[people/YHVH|God]] raised up, to which we all are witnesses. ^32

Being therefore exalted by the right hand of [[people/YHVH|God]], and having received from the [[people/YHVH_2|Father]] the promise of the Holy Spirit, he has poured out this, which you now see and hear. ^33

For [[people/David|David]] didn't ascend into the heavens, but he says himself, 'The Lord said to my Lord, "Sit by my right hand, ^34

until I make your enemies a footstool for your feet."'{Psalm 110:1} ^35

"Let all the house of Israel therefore know certainly that [[people/YHVH|God]] has made him both [[people/YHVH|Lord]] and [[people/YHVH|Christ]], this Jesus whom you crucified." ^36

Now when they heard this, they were cut to the heart, and said to [[people/Simon|Peter]] and the rest of the apostles, "Brothers, what shall we do?" ^37

[[people/Simon|Peter]] said to them, "Repent, and be baptized, every one of you, in the name of [[people/YHVH|Jesus Christ]] for the forgiveness of sins, and you will receive the gift of the Holy Spirit. ^38

For to you is the promise, and to your children, and to all who are far off, even as many as the Lord our God will call to himself." ^39

With many other words he testified, and exhorted them, saying, "Save yourselves from this crooked generation!" ^40

Then those who gladly received his word were baptized. There were added that day about three thousand souls. ^41

They continued steadfastly in the apostles' teaching and fellowship, in the breaking of bread, and prayer. ^42

Fear came on every soul, and many wonders and signs were done through the apostles. ^43

All who believed were together, and had all things in common. ^44

They sold their possessions and goods, and distributed them to all, according as anyone had need. ^45

Day by day, continuing steadfastly with one accord in the temple, and breaking bread at home, they took their food with gladness and singleness of heart, ^46

praising [[people/YHVH|God]], and having favor with all the people.  The [[people/YHVH|Lord]] added to the assembly day by day those who were being saved. ^47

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