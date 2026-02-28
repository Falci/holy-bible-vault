---
type: chapter
book: Daniel 
book_id: 27 
chapter: 9
verses: 27
---
# Daniel 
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
In the first year of [[people/Darius_2|Darius]] the son of [[people/Ahasuerus|Ahasuerus]], of the seed of the Medes, who was made king over the realm of the Chaldeans, ^1

in the first year of his reign I, [[people/Daniel_2|Daniel]], understood by the books the number of the years about which the word of Yahweh came to [[people/Jeremiah_6|Jeremiah]] the prophet, for the accomplishing of the desolations of Jerusalem, even seventy years. ^2

I set my face to the [[people/YHVH|Lord God]], to seek by prayer and petitions, with fasting and sackcloth and ashes. ^3

I prayed to Yahweh my God, and made confession, and said, Oh, [[people/YHVH|Lord]], the great and dreadful God, who keeps covenant and loving kindness with those who love him and keep his commandments, ^4

we have sinned, and have dealt perversely, and have done wickedly, and have rebelled, even turning aside from your precepts and from your ordinances; ^5

neither have we listened to your servants the prophets, who spoke in your name to our kings, our princes, and our fathers, and to all the people of the land. ^6

[[people/YHVH|Lord]], righteousness belongs to you, but to us confusion of face, as at this day; to the men of Judah, and to the inhabitants of Jerusalem, and to all Israel, who are near, and who are far off, through all the countries where you have driven them, because of their trespass that they have trespassed against you. ^7

[[people/YHVH|Lord]], to us belongs confusion of face, to our kings, to our princes, and to our fathers, because we have sinned against you. ^8

To the Lord our God belong mercies and forgiveness; for we have rebelled against him; ^9

neither have we obeyed the voice of Yahweh our God, to walk in his laws, which he set before us by his servants the prophets. ^10

Yes, all Israel have transgressed your law, even turning aside, that they should not obey your voice:  therefore has the curse been poured out on us, and the oath that is written in the law of [[people/Moses|Moses]] [[people/Moses|the servant of God]]; for we have sinned against him. ^11

He has confirmed his words, which he spoke against us, and against our judges who judged us, by bringing on us a great evil; for under the whole sky has not been done as has been done on Jerusalem. ^12

As it is written in the law of [[people/Moses|Moses]], all this evil is come on us: yet have we not entreated the favor of Yahweh our God, that we should turn from our iniquities, and have discernment in your truth. ^13

Therefore has Yahweh watched over the evil, and brought it on us; for Yahweh our God is righteous in all his works which he does, and we have not obeyed his voice. ^14

Now, Lord our God, who has brought your people forth out of the land of Egypt with a mighty hand, and have gotten you renown, as at this day; we have sinned, we have done wickedly. ^15

[[people/YHVH|Lord]], according to all your righteousness, let your anger and please let your wrath be turned away from your city Jerusalem, your holy mountain; because for our sins, and for the iniquities of our fathers, Jerusalem and your people are become a reproach to all who are round about us. ^16

Now therefore, our [[people/YHVH|God]], listen to the prayer of your servant, and to his petitions, and cause your face to shine on your sanctuary that is desolate, for the [[people/YHVH|Lord]]'s sake. ^17

My [[people/YHVH|God]], turn your ear, and hear; open your eyes, and see our desolations, and the city which is called by your name: for we do not present our petitions before you for our righteousness, but for your great mercies' sake. ^18

[[people/YHVH|Lord]], hear; Lord, forgive; Lord, listen and do; don't defer, for your own sake, my [[people/YHVH|God]], because your city and your people are called by your name. ^19

While I was speaking, and praying, and confessing my sin and the sin of my people Israel, and presenting my supplication before Yahweh my [[people/YHVH|God]] for the holy mountain of my God; ^20

yes, while I was speaking in prayer, the man [[people/Gabriel|Gabriel]], whom I had seen in the vision at the beginning, being caused to fly swiftly, touched me about the time of the evening offering. ^21

He instructed me, and talked with me, and said, [[people/Daniel_2|Daniel]], I am now come forth to give you wisdom and understanding. ^22

At the beginning of your petitions the commandment went forth, and I am come to tell you; for you are greatly beloved: therefore consider the matter, and understand the vision. ^23

Seventy weeks are decreed on your people and on your holy city, to finish disobedience, and to make an end of sins, and to make reconciliation for iniquity, and to bring in everlasting righteousness, and to seal up vision and prophecy, and to anoint the most holy. ^24

Know therefore and discern, that from the going forth of the commandment to restore and to build Jerusalem to the Anointed One,{"Anointed One" can also be translated "Messiah" (same as "Christ").} the prince, shall be seven weeks, and sixty-two weeks:  it shall be built again, with street and moat, even in troubled times. ^25

After the sixty-two weeks the Anointed One{"Anointed One" can also be translated "[[people/YHVH|Messiah]]" (same as "Christ").} shall be cut off, and shall have nothing:  and the people of the prince who shall come shall destroy the city and the sanctuary; and the end of it shall be with a flood, and even to the end shall be war; desolations are determined. ^26

He shall make a firm covenant with many for one week: and in the midst of the week he shall cause the sacrifice and the offering to cease; and on the wing of abominations [shall come] one who makes desolate; and even to the full end, and that determined, shall [wrath] be poured out on the desolate. ^27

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