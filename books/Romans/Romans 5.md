---
type: chapter
book: Romans 
book_id: 45 
chapter: 5
verses: 21
---
# Romans 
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
## Chapter 5
Being therefore justified by faith, we have peace with [[people/YHVH_2|God]] through our [[people/YHVH|Lord Jesus Christ]]; ^1

through whom we also have our access by faith into this grace in which we stand.  We rejoice in hope of the glory of [[people/YHVH|God]]. ^2

Not only this, but we also rejoice in our sufferings, knowing that suffering works perseverance; ^3

and perseverance, proven character; and proven character, hope: ^4

and hope doesn't disappoint us, because [[people/YHVH|God]]'s love has been poured out into our hearts through the Holy Spirit who was given to us. ^5

For while we were yet weak, at the right time [[people/YHVH|Christ]] died for the ungodly. ^6

For one will hardly die for a righteous man.  Yet perhaps for a righteous person someone would even dare to die. ^7

But [[people/YHVH_2|God]] commends his own love toward us, in that while we were yet sinners, [[people/YHVH|Christ]] died for us. ^8

Much more then, being now justified by his blood, we will be saved from God's wrath through him. ^9

For if, while we were enemies, we were reconciled to [[people/YHVH_2|God]] through the death of his [[people/YHVH|Son]], much more, being reconciled, we will be saved by his life. ^10

Not only so, but we also rejoice in [[people/YHVH_2|God]] through our [[people/YHVH|Lord Jesus Christ]], through whom we have now received the reconciliation. ^11

Therefore, as sin entered into the world through one man, and death through sin; and so death passed to all men, because all sinned. ^12

For until the law, sin was in the world; but sin is not charged when there is no law. ^13

Nevertheless death reigned from [[people/Adam|Adam]] until [[people/Moses|Moses]], even over those whose sins weren't like Adam's disobedience, who is a foreshadowing of him who was to come. ^14

But the free gift isn't like the trespass.  For if by the trespass of the one the many died, much more did the grace of [[people/YHVH_2|God]], and the gift by the grace of the one man, [[people/YHVH|Jesus Christ]], abound to the many. ^15

The gift is not as through one who sinned:  for the judgment came by one to condemnation, but the free gift came of many trespasses to justification. ^16

For if by the trespass of the one, death reigned through the one; so much more will those who receive the abundance of grace and of the gift of righteousness reign in life through the one, [[people/YHVH|Jesus Christ]]. ^17

So then as through one trespass, all men were condemned; even so through one act of righteousness, all men were justified to life. ^18

For as through the one man's disobedience many were made sinners, even so through the obedience of the one, many will be made righteous. ^19

The law came in besides, that the trespass might abound; but where sin abounded, grace abounded more exceedingly; ^20

that as sin reigned in death, even so grace might reign through righteousness to eternal life through [[people/YHVH|Jesus Christ]] our [[people/YHVH|Lord]]. ^21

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