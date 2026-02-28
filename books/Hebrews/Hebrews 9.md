---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 9
verses: 28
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
## Chapter 9
Now indeed even the first{TR adds "tabernacle"} covenant had ordinances of divine service, and an earthly sanctuary. ^1

For a tabernacle was prepared.  In the first part were the lampstand, the table, and the show bread; which is called the Holy Place. ^2

After the second veil was the tabernacle which is called the Holy of Holies, ^3

having a golden altar of incense, and the ark of the covenant overlaid on all sides with gold, in which was a golden pot holding the manna, [[people/Aaron|Aaron]]'s rod that budded, and the tablets of the covenant; ^4

and above it cherubim of glory overshadowing the mercy seat, of which things we can't speak now in detail. ^5

Now these things having been thus prepared, the priests go in continually into the first tabernacle, accomplishing the services, ^6

but into the second the high priest alone, once in the year, not without blood, which he offers for himself, and for the errors of the people. ^7

The Holy Spirit is indicating this, that the way into the Holy Place wasn't yet revealed while the first tabernacle was still standing; ^8

which is a symbol of the present age, where gifts and sacrifices are offered that are incapable, concerning the conscience, of making the worshipper perfect; ^9

being only (with meats and drinks and various washings) fleshly ordinances, imposed until a time of reformation. ^10

But [[people/YHVH|Christ]] having come as a high priest of the coming good things, through the greater and more perfect tabernacle, not made with hands, that is to say, not of this creation, ^11

nor yet through the blood of goats and calves, but through his own blood, entered in once for all into the Holy Place, having obtained eternal redemption. ^12

For if the blood of goats and bulls, and the ashes of a heifer sprinkling those who have been defiled, sanctify to the cleanness of the flesh: ^13

how much more will the blood of [[people/YHVH|Christ]], who through the eternal Spirit offered himself without blemish to [[people/YHVH|God]], cleanse your conscience from dead works to serve the living God? ^14

For this reason he is the mediator of a new covenant, since a death has occurred for the redemption of the transgressions that were under the first covenant, that those who have been called may receive the promise of the eternal inheritance. ^15

For where a last will and testament is, there must of necessity be the death of him who made it. ^16

For a will is in force where there has been death, for it is never in force while he who made it lives. ^17

Therefore even the first covenant has not been dedicated without blood. ^18

For when every commandment had been spoken by [[people/Moses|Moses]] to all the people according to the law, he took the blood of the calves and the goats, with water and scarlet wool and hyssop, and sprinkled both the book itself and all the people, ^19

saying, "This is the blood of the covenant which [[people/YHVH|God]] has commanded you."{Exodus 24:8} ^20

Moreover he sprinkled the tabernacle and all the vessels of the ministry in like manner with the blood. ^21

According to the law, nearly everything is cleansed with blood, and apart from shedding of blood there is no remission. ^22

It was necessary therefore that the copies of the things in the heavens should be cleansed with these; but the heavenly things themselves with better sacrifices than these. ^23

For [[people/YHVH|Christ]] hasn't entered into holy places made with hands, which are representations of the true, but into heaven itself, now to appear in the presence of [[people/YHVH_2|God]] for us; ^24

nor yet that he should offer himself often, as the high priest enters into the holy place year by year with blood not his own, ^25

or else he must have suffered often since the foundation of the world.  But now once at the end of the ages, he has been revealed to put away sin by the sacrifice of himself. ^26

Inasmuch as it is appointed for men to die once, and after this, judgment, ^27

so [[people/YHVH|Christ]] also, having been offered once to bear the sins of many, will appear a second time, without sin, to those who are eagerly waiting for him for salvation. ^28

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