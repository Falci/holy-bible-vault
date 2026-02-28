---
type: chapter
book: Hosea 
book_id: 28 
chapter: 7
verses: 16
---
# Hosea 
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
## Chapter 7
When I would heal Israel, then the iniquity of Ephraim is uncovered, also the wickedness of Samaria; for they commit falsehood, and the thief enters in, and the gang of robbers ravages outside. ^1

They don't consider in their hearts that I remember all their wickedness.  Now their own deeds have engulfed them. They are before my face. ^2

They make the king glad with their wickedness, and the princes with their lies. ^3

They are all adulterers.  They are burning like an oven that the baker stops stirring, from the kneading of the dough, until it is leavened. ^4

On the day of our king, the princes made themselves sick with the heat of wine.  He joined his hand with mockers. ^5

For they have made ready their heart like an oven, while they lie in wait.  Their baker sleeps all the night. In the morning it burns as a flaming fire. ^6

They are all hot as an oven, and devour their judges. All their kings have fallen.  There is no one among them who calls to me. ^7

Ephraim, he mixes himself among the nations.  Ephraim is a pancake not turned over. ^8

Strangers have devoured his strength, and he doesn't realize it.  Indeed, gray hairs are here and there on him, and he doesn't realize it. ^9

The pride of Israel testifies to his face; yet they haven't returned to Yahweh their God, nor sought him, for all this. ^10

"Ephraim is like an easily deceived dove, without understanding. They call to Egypt.  They go to Assyria. ^11

When they go, I will spread my net on them.  I will bring them down like the birds of the sky.  I will chastise them, as their congregation has heard. ^12

Woe to them!  For they have wandered from me.  Destruction to them! For they have trespassed against me.  Though I would redeem them, yet they have spoken lies against me. ^13

They haven't cried to me with their heart, but they howl on their beds.  They assemble themselves for grain and new wine. They turn away from me. ^14

Though I have taught and strengthened their arms, yet they plot evil against me. ^15

They return, but not to the Most High.  They are like a faulty bow. Their princes will fall by the sword for the rage of their tongue. This will be their derision in the land of Egypt. ^16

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