---
type: book
name: Song of Solomon 
code: SNG
sequence: 22
---
# Song of Solomon

Song of Solomon was written by [[Solomon|Solomon]] between 970 BC and 930 BC

## Chapters
```dataviewjs
const pages = dv.pages('"books"')
.where(p => p.type === "chapter" && p.book === dv.current().name)
.array();
pages.sort((a, b) => parseInt(a.chapter) - parseInt(b.chapter));
const nav = pages.map(p => dv.fileLink(p.file.path, false, p.chapter));
dv.paragraph(nav.join(" | "));
```

```dataviewjs  
const page = dv.current();  
  
// Get all book MOCs in canonical order  
const books = dv.pages('"books"')  
.where(p => p.type === "book")  
.sort(p => p.sequence);  
  
// Find current book index  
const idx = books.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? books[idx - 1] : null;  
let next = idx < books.length - 1 ? books[idx + 1] : null;  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← " + prev.file.name));  
if (next) nav.push(dv.fileLink(next.file.path, false, next.file.name + " →"));  
  
dv.paragraph(nav.join(" | "));
```


## Mentions
```dataviewjs
// 1. Get the current book folder path
const bookFolder = dv.current().file.folder;

// 2. Get all pages in this folder
const chapters = dv.pages(`"${bookFolder}"`);

// 3. Collect outlinks safely
// We use dv.array() to ensure flatMap receives a valid iterable list
const allOutlinks = chapters.flatMap(p => {
    const links = p.file.outlinks;
    if (!links) return []; // Skip if no links exist
    return Array.isArray(links) ? links : [links]; 
});

// 4. Resolve links to pages and filter for 'person' type
// We use a Map to keep unique links based on their path
const uniquePeople = new Map();

allOutlinks.forEach(link => {
    const page = dv.page(link.path);
    if (page && (page.type === "person" || page.file.etags.includes("#person"))) {
        uniquePeople.set(link.path, page.file.link);
    }
});

// 5. Convert Map values to an array and sort alphabetically
const peopleList = Array.from(uniquePeople.values()).sort((a, b) => {
    // a.path or a.display gives the string name of the note
    return a.path.localeCompare(b.path, undefined, {sensitivity: 'base'});
});

if (peopleList.length > 0) {
    dv.paragraph(peopleList.join(' | '));
} else {
    dv.paragraph("*No person mentions found in this book.*");
}
```