---
type: chapter
book: Job 
book_id: 18 
chapter: 3
verses: 26
---
# Job 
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
## Chapter 3
After this [[people/Job|Job]] opened his mouth, and cursed the day of his birth. ^1

[[people/Job|Job]] answered: ^2

"Let the day perish in which I was born, the night which said, 'There is a boy conceived.' ^3

Let that day be darkness.  Don't let [[people/YHVH|God]] from above seek for it, neither let the light shine on it. ^4

Let darkness and the shadow of death claim it for their own. Let a cloud dwell on it.  Let all that makes black the day terrify it. ^5

As for that night, let thick darkness seize on it. Let it not rejoice among the days of the year. Let it not come into the number of the months. ^6

Behold, let that night be barren.  Let no joyful voice come therein. ^7

Let them curse it who curse the day, who are ready to rouse up leviathan. ^8

Let the stars of the twilight of it be dark.  Let it look for light, but have none, neither let it see the eyelids of the morning, ^9

because it didn't shut up the doors of my mother's womb, nor did it hide trouble from my eyes. ^10

"Why didn't I die from the womb?  Why didn't I give up the spirit when my mother bore me? ^11

Why did the knees receive me?  Or why the breast, that I should suck? ^12

For now should I have lain down and been quiet. I should have slept, then I would have been at rest, ^13

with kings and counselors of the earth, who built up waste places for themselves; ^14

or with princes who had gold, who filled their houses with silver: ^15

or as a hidden untimely birth I had not been, as infants who never saw light. ^16

There the wicked cease from troubling.  There the weary are at rest. ^17

There the prisoners are at ease together.  They don't hear the voice of the taskmaster. ^18

The small and the great are there.  The servant is free from his master. ^19

"Why is light given to him who is in misery, life to the bitter in soul, ^20

Who long for death, but it doesn't come; and dig for it more than for hidden treasures, ^21

who rejoice exceedingly, and are glad, when they can find the grave? ^22

Why is light given to a man whose way is hid, whom [[people/YHVH|God]] has hedged in? ^23

For my sighing comes before I eat.  My groanings are poured out like water. ^24

For the thing which I fear comes on me, That which I am afraid of comes to me. ^25

I am not at ease, neither am I quiet, neither have I rest; but trouble comes." ^26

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