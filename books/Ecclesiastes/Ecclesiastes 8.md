---
type: chapter
book: Ecclesiastes 
book_id: 21 
chapter: 8
verses: 17
---
# Ecclesiastes 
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
## Chapter 8
Who is like the wise man?  And who knows the interpretation of a thing?  A man's wisdom makes his face shine, and the hardness of his face is changed. ^1

I say, "Keep the king's command!" because of the oath to [[people/YHVH|God]]. ^2

Don't be hasty to go out of his presence.  Don't persist in an evil thing, for he does whatever pleases him, ^3

for the king's word is supreme.  Who can say to him, "What are you doing?" ^4

Whoever keeps the commandment shall not come to harm, and his wise heart will know the time and procedure. ^5

For there is a time and procedure for every purpose, although the misery of man is heavy on him. ^6

For he doesn't know that which will be; for who can tell him how it will be? ^7

There is no man who has power over the spirit to contain the spirit; neither does he have power over the day of death. There is no discharge in war; neither shall wickedness deliver those who practice it. ^8

All this have I seen, and applied my mind to every work that is done under the sun.  There is a time in which one man has power over another to his hurt. ^9

So I saw the wicked buried.  Indeed they came also from holiness. They went and were forgotten in the city where they did this. This also is vanity. ^10

Because sentence against an evil work is not executed speedily, therefore the heart of the sons of men is fully set in them to do evil. ^11

Though a sinner commits crimes a hundred times, and lives long, yet surely I know that it will be better with those who fear [[people/YHVH|God]], who are reverent before him. ^12

But it shall not be well with the wicked, neither shall he lengthen days like a shadow; because he doesn't fear [[people/YHVH|God]]. ^13

There is a vanity which is done on the earth, that there are righteous men to whom it happens according to the work of the wicked.  Again, there are wicked men to whom it happens according to the work of the righteous. I said that this also is vanity. ^14

Then I commended mirth, because a man has no better thing under the sun, than to eat, and to drink, and to be joyful: for that will accompany him in his labor all the days of his life which [[people/YHVH|God]] has given him under the sun. ^15

When I applied my heart to know wisdom, and to see the business that is done on the earth (for also there is that neither day nor night sees sleep with his eyes), ^16

then I saw all the work of [[people/YHVH|God]], that man can't find out the work that is done under the sun, because however much a man labors to seek it out, yet he won't find it. Yes even though a wise man thinks he can comprehend it, he won't be able to find it. ^17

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