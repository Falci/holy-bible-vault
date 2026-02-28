---
type: chapter
book: Leviticus 
book_id: 3 
chapter: 2
verses: 16
---
# Leviticus 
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
"'When anyone offers an offering of a meal offering to Yahweh, his offering shall be of fine flour; and he shall pour oil on it, and put frankincense on it. ^1

He shall bring it to [[people/Aaron|Aaron]]'s sons the priests; and he shall take his handful of its fine flour, and of its oil, with all its frankincense; and the priest shall burn the memorial of it on the altar, an offering made by fire, of a sweet savor to Yahweh. ^2

That which is left of the meal offering shall be [[people/Aaron|Aaron]]'s and his sons'.  It is a most holy thing of the offerings of Yahweh made by fire. ^3

"'When you offer an offering of a meal offering baked in the oven, it shall be unleavened cakes of fine flour mixed with oil, or unleavened wafers anointed with oil. ^4

If your offering is a meal offering of the baking pan, it shall be of unleavened fine flour, mixed with oil. ^5

You shall cut it in pieces, and pour oil on it. It is a meal offering. ^6

If your offering is a meal offering of the frying pan, it shall be made of fine flour with oil. ^7

You shall bring the meal offering that is made of these things to Yahweh:  and it shall be presented to the priest, and he shall bring it to the altar. ^8

The priest shall take from the meal offering its memorial, and shall burn it on the altar, an offering made by fire, of a sweet savor to Yahweh. ^9

That which is left of the meal offering shall be [[people/Aaron|Aaron]]'s and his sons'.  It is a thing most holy of the offerings of Yahweh made by fire. ^10

"'No meal offering, which you shall offer to Yahweh, shall be made with yeast; for you shall burn no yeast, nor any honey, as an offering made by fire to Yahweh. ^11

As an offering of firstfruits you shall offer them to Yahweh: but they shall not come up for a sweet savor on the altar. ^12

Every offering of your meal offering you shall season with salt; neither shall you allow the salt of the covenant of your [[people/YHVH|God]] to be lacking from your meal offering.  With all your offerings you shall offer salt. ^13

"'If you offer a meal offering of first fruits to Yahweh, you shall offer for the meal offering of your first fruits grain in the ear parched with fire, bruised grain of the fresh ear. ^14

You shall put oil on it, and lay frankincense on it: it is a meal offering. ^15

The priest shall burn as its memorial, part of its bruised grain, and part of its oil, along with all its frankincense: it is an offering made by fire to Yahweh. ^16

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