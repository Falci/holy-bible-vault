---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 12
verses: 29
---
# Hebrews 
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
## Chapter 12
Therefore let us also, seeing we are surrounded by so great a cloud of witnesses, lay aside every weight and the sin which so easily entangles us, and let us run with patience the race that is set before us, ^1

looking to [[people/YHVH|Jesus]], the author and perfecter of faith, who for the joy that was set before him endured the cross, despising its shame, and has sat down at the right hand of the throne of [[people/YHVH_2|God]]. ^2

For consider him who has endured such contradiction of sinners against himself, that you don't grow weary, fainting in your souls. ^3

You have not yet resisted to blood, striving against sin; ^4

and you have forgotten the exhortation which reasons with you as with children, "My son, don't take lightly the chastening of the Lord, nor faint when you are reproved by him; ^5

For whom the Lord loves, he chastens, and scourges every son whom he receives."{Proverbs 3:11-12} ^6

It is for discipline that you endure.  [[people/YHVH|God]] deals with you as with children, for what son is there whom his father doesn't discipline? ^7

But if you are without discipline, of which all have been made partakers, then are you illegitimate, and not children. ^8

Furthermore, we had the fathers of our flesh to chasten us, and we paid them respect.  Shall we not much rather be in subjection to the [[people/YHVH_2|Father]] of spirits, and live? ^9

For they indeed, for a few days, punished us as seemed good to them; but he for our profit, that we may be partakers of his holiness. ^10

All chastening seems for the present to be not joyous but grievous; yet afterward it yields the peaceful fruit of righteousness to those who have been exercised thereby. ^11

Therefore, lift up the hands that hang down and the feeble knees,{Isaiah 35:3} ^12

and make straight paths for your feet,{Proverbs 4:26} so that which is lame may not be dislocated, but rather be healed. ^13

Follow after peace with all men, and the sanctification without which no man will see the [[people/YHVH|Lord]], ^14

looking carefully lest there be any man who falls short of the grace of [[people/YHVH|God]]; lest any root of bitterness springing up trouble you, and many be defiled by it; ^15

lest there be any sexually immoral person, or profane person, like [[people/Esau|Esau]], who sold his birthright for one meal. ^16

For you know that even when he afterward desired to inherit the blessing, he was rejected, for he found no place for a change of mind though he sought it diligently with tears. ^17

For you have not come to a mountain that might be touched, and that burned with fire, and to blackness, darkness, storm, ^18

the sound of a trumpet, and the voice of words; which those who heard it begged that not one more word should be spoken to them, ^19

for they could not stand that which was commanded, "If even an animal touches the mountain, it shall be stoned{TR adds "or shot with an arrow" [see Exodus 19:12-13]};"{Exodus 19:12-13} ^20

and so fearful was the appearance, that [[people/Moses|Moses]] said, "I am terrified and trembling."{Deuteronomy 9:19} ^21

But you have come to Mount Zion, and to the city of the living God, the heavenly Jerusalem, and to innumerable multitudes of angels, ^22

to the general assembly and assembly of the firstborn who are enrolled in heaven, to [[people/YHVH|God]] [[people/YHVH|the Judge]] of all, to the spirits of just men made perfect, ^23

to [[people/YHVH|Jesus]], the mediator of a new covenant,{Jeremiah 31:31} and to the blood of sprinkling that speaks better than that of [[people/Abel|Abel]]. ^24

See that you don't refuse him who speaks.  For if they didn't escape when they refused him who warned on the Earth, how much more will we not escape who turn away from him who warns from heaven, ^25

whose voice shook the earth then, but now he has promised, saying, "Yet once more I will shake not only the earth, but also the heavens."{Haggai 2:6} ^26

This phrase, "Yet once more," signifies the removing of those things that are shaken, as of things that have been made, that those things which are not shaken may remain. ^27

Therefore, receiving a Kingdom that can't be shaken, let us have grace, through which we serve [[people/YHVH|God]] acceptably, with reverence and awe, ^28

for our [[people/YHVH|God]] is a consuming fire.{Deuteronomy 4:24} ^29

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