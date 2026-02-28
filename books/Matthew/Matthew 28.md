---
type: chapter
book: Matthew 
book_id: 40 
chapter: 28
verses: 20
---
# Matthew 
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
## Chapter 28
Now after the Sabbath, as it began to dawn on the first day of the week, [[people/Mary|Mary]] Magdalene and the other Mary came to see the tomb. ^1

Behold, there was a great earthquake, for an angel of the [[people/YHVH|Lord]] descended from the sky, and came and rolled away the stone from the door, and sat on it. ^2

His appearance was like lightning, and his clothing white as snow. ^3

For fear of him, the guards shook, and became like dead men. ^4

The angel answered the women, "Don't be afraid, for I know that you seek [[people/YHVH|Jesus]], who has been crucified. ^5

He is not here, for he has risen, just like he said. Come, see the place where the Lord was lying. ^6

Go quickly and tell his disciples, 'He has risen from the dead, and behold, he goes before you into Galilee; there you will see him.'  Behold, I have told you." ^7

They departed quickly from the tomb with fear and great joy, and ran to bring his disciples word. ^8

As they went to tell his disciples, behold, [[people/YHVH|Jesus]] met them, saying, "Rejoice!"  They came and took hold of his feet, and worshiped him. ^9

Then [[people/YHVH|Jesus]] said to them, "Don't be afraid.  Go tell my brothers{The word for "brothers" here may be also correctly translated "brothers and sisters" or "siblings."} that they should go into Galilee, and there they will see me." ^10

Now while they were going, behold, some of the guards came into the city, and told the chief priests all the things that had happened. ^11

When they were assembled with the elders, and had taken counsel, they gave a large amount of silver to the soldiers, ^12

saying, "Say that his disciples came by night, and stole him away while we slept. ^13

If this comes to the governor's ears, we will persuade him and make you free of worry." ^14

So they took the money and did as they were told. This saying was spread abroad among the Jews, and continues until this day. ^15

But the eleven disciples went into Galilee, to the mountain where [[people/YHVH|Jesus]] had sent them. ^16

When they saw him, they bowed down to him, but some doubted. ^17

[[people/YHVH|Jesus]] came to them and spoke to them, saying, "All authority has been given to me in heaven and on earth. ^18

Therefore go, and make disciples of all nations, baptizing them in the name of the [[people/YHVH_2|Father]] and of the [[people/YHVH|Son]] and of the Holy Spirit, ^19

teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age."  Amen. ^20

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