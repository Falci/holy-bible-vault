---
type: chapter
book: 2 Peter 
book_id: 61 
chapter: 2
verses: 22
---
# 2 Peter 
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
But false prophets also arose among the people, as false teachers will also be among you, who will secretly bring in destructive heresies, denying even the [[people/YHVH|Master]] who bought them, bringing on themselves swift destruction. ^1

Many will follow their immoral{TR reads "destructive" instead of "immoral"} ways, and as a result, the way of the truth will be maligned. ^2

In covetousness they will exploit you with deceptive words: whose sentence now from of old doesn't linger, and their destruction will not slumber. ^3

For if [[people/YHVH|God]] didn't spare angels when they sinned, but cast them down to Tartarus{Tartarus is another name for Hell}, and committed them to pits of darkness, to be reserved for judgment; ^4

and didn't spare the ancient world, but preserved [[people/Noah|Noah]] with seven others, a preacher of righteousness, when he brought a flood on the world of the ungodly; ^5

and turning the cities of Sodom and Gomorrah into ashes, condemned them to destruction, having made them an example to those who would live ungodly; ^6

and delivered righteous [[people/Lot|Lot]], who was very distressed by the lustful life of the wicked ^7

(for that righteous man dwelling among them, was tormented in his righteous soul from day to day with seeing and hearing lawless deeds): ^8

the [[people/YHVH|Lord]] knows how to deliver the godly out of temptation and to keep the unrighteous under punishment for the day of judgment; ^9

but chiefly those who walk after the flesh in the lust of defilement, and despise authority.  Daring, self-willed, they are not afraid to speak evil of dignitaries; ^10

whereas angels, though greater in might and power, don't bring a railing judgment against them before the [[people/YHVH|Lord]]. ^11

But these, as unreasoning creatures, born natural animals to be taken and destroyed, speaking evil in matters about which they are ignorant, will in their destroying surely be destroyed, ^12

receiving the wages of unrighteousness; people who count it pleasure to revel in the daytime, spots and blemishes, reveling in their deceit while they feast with you; ^13

having eyes full of adultery, and who can't cease from sin; enticing unsettled souls; having a heart trained in greed; children of cursing; ^14

forsaking the right way, they went astray, having followed the way of [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]], who loved the wages of wrong-doing; ^15

but he was rebuked for his own disobedience.  A mute donkey spoke with a man's voice and stopped the madness of the prophet. ^16

These are wells without water, clouds driven by a storm; for whom the blackness of darkness has been reserved forever. ^17

For, uttering great swelling words of emptiness, they entice in the lusts of the flesh, by licentiousness, those who are indeed escaping from those who live in error; ^18

promising them liberty, while they themselves are bondservants of corruption; for a man is brought into bondage by whoever overcomes him. ^19

For if, after they have escaped the defilement of the world through the knowledge of the [[people/YHVH|Lord]] and [[people/YHVH|Savior]] [[people/YHVH|Jesus Christ]], they are again entangled in it and overcome, the last state has become worse for them than the first. ^20

For it would be better for them not to have known the way of righteousness, than, after knowing it, to turn back from the holy commandment delivered to them. ^21

But it has happened to them according to the true proverb, "The dog turns to his own vomit again,"{Proverbs 26:11} and "the sow that has washed to wallowing in the mire." ^22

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