---
type: chapter
book: Psalms 
book_id: 19 
chapter: 73
verses: 28
---
# Psalms 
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
## Chapter 73
<<A Psalm by Asaph.>> Surely [[people/YHVH|God]] is good to Israel, to those who are pure in heart. ^1

But as for me, my feet were almost gone.  My steps had nearly slipped. ^2

For I was envious of the arrogant, when I saw the prosperity of the wicked. ^3

For there are no struggles in their death, but their strength is firm. ^4

They are free from burdens of men, neither are they plagued like other men. ^5

Therefore pride is like a chain around their neck. Violence covers them like a garment. ^6

Their eyes bulge with fat.  Their minds pass the limits of conceit. ^7

They scoff and speak with malice.  In arrogance, they threaten oppression. ^8

They have set their mouth in the heavens.  Their tongue walks through the earth. ^9

Therefore their people return to them, and they drink up waters of abundance. ^10

They say, "How does [[people/YHVH|God]] know?  Is there knowledge in [[people/YHVH|the Most High]]?" ^11

Behold, these are the wicked.  Being always at ease, they increase in riches. ^12

Surely in vain I have cleansed my heart, and washed my hands in innocence, ^13

For all day long have I been plagued, and punished every morning. ^14

If I had said, "I will speak thus;" behold, I would have betrayed the generation of your children. ^15

When I tried to understand this, it was too painful for me; ^16

Until I entered [[people/YHVH|God]]'s sanctuary, and considered their latter end. ^17

Surely you set them in slippery places.  You throw them down to destruction. ^18

How they are suddenly destroyed!  They are completely swept away with terrors. ^19

As a dream when one wakes up, so, [[people/YHVH|Lord]], when you awake, you will despise their fantasies. ^20

For my soul was grieved.  I was embittered in my heart. ^21

I was so senseless and ignorant.  I was a brute beast before you. ^22

Nevertheless, I am continually with you.  You have held my right hand. ^23

You will guide me with your counsel, and afterward receive me to glory. ^24

Who do I have in heaven?  There is no one on earth who I desire besides you. ^25

My flesh and my heart fails, but [[people/YHVH|God]] is the strength of my heart and my portion forever. ^26

For, behold, those who are far from you shall perish. You have destroyed all those who are unfaithful to you. ^27

But it is good for me to come close to [[people/YHVH|God]].  I have made the Lord Yahweh my refuge, that I may tell of all your works. ^28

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