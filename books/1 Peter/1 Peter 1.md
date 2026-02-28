---
type: chapter
book: 1 Peter 
book_id: 60 
chapter: 1
verses: 25
---
# 1 Peter 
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
## Chapter 1
[[people/Simon|Peter]], an apostle of [[people/YHVH|Jesus Christ]], to the chosen ones who are living as foreigners in the Dispersion in Pontus, Galatia, Cappadocia, Asia, and Bithynia, ^1

according to the foreknowledge of God the Father, in sanctification of the Spirit, that you may obey [[people/YHVH|Jesus Christ]] and be sprinkled with his blood:  Grace to you and peace be multiplied. ^2

Blessed be the [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] of our Lord [[people/YHVH|Jesus Christ]], who according to his great mercy became our father again to a living hope through the resurrection of Jesus Christ from the dead, ^3

to an incorruptible and undefiled inheritance that doesn't fade away, reserved in Heaven for you, ^4

who by the power of [[people/YHVH|God]] are guarded through faith for a salvation ready to be revealed in the last time. ^5

Wherein you greatly rejoice, though now for a little while, if need be, you have been put to grief in various trials, ^6

that the proof of your faith, which is more precious than gold that perishes even though it is tested by fire, may be found to result in praise, glory, and honor at the revelation of Jesus Christ-- ^7

whom not having known you love; in whom, though now you don't see him, yet believing, you rejoice greatly with joy unspeakable and full of glory-- ^8

receiving the result of your faith, the salvation of your souls. ^9

Concerning this salvation, the prophets sought and searched diligently, who prophesied of the grace that would come to you, ^10

searching for who or what kind of time the Spirit of [[people/YHVH|Christ]], which was in them, pointed to, when he predicted the sufferings of Christ, and the glories that would follow them. ^11

To them it was revealed, that not to themselves, but to you, they ministered these things, which now have been announced to you through those who preached the Good News to you by the Holy Spirit sent out from heaven; which things angels desire to look into. ^12

Therefore, prepare your minds for action,{literally, "gird up the waist of your mind"} be sober and set your hope fully on the grace that will be brought to you at the revelation of [[people/YHVH|Jesus Christ]]-- ^13

as children of obedience, not conforming yourselves according to your former lusts as in your ignorance, ^14

but just as he who called you is holy, you yourselves also be holy in all of your behavior; ^15

because it is written, "You shall be holy; for I am holy."{Leviticus 11:44-45} ^16

If you call on him as [[people/YHVH|Father]], who without respect of persons judges according to each man's work, pass the time of your living as foreigners here in reverent fear: ^17

knowing that you were redeemed, not with corruptible things, with silver or gold, from the useless way of life handed down from your fathers, ^18

but with precious blood, as of a faultless and pure lamb, the blood of [[people/YHVH|Christ]]; ^19

who was foreknown indeed before the foundation of the world, but was revealed at the end of times for your sake, ^20

who through him are believers in [[people/YHVH|God]], who raised him from the dead, and gave him glory; so that your faith and hope might be in God. ^21

Seeing you have purified your souls in your obedience to the truth through the Spirit in sincere brotherly affection, love one another from the heart fervently: ^22

having been born again, not of corruptible seed, but of incorruptible, through the word of [[people/YHVH|God]], which lives and remains forever. ^23

For, "All flesh is like grass, and all of man's glory like the flower in the grass.  The grass withers, and its flower falls; ^24

but the [[people/YHVH|Lord]]'s word endures forever."{Isaiah 40:6-8} This is the word of Good News which was preached to you. ^25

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