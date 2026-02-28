---
type: person
person_id: Pahath-moab_1
---
# Pahath-moab 



## Relationships
 - [[books/Ezra/Ezra 2#^6|Ezra 2:6]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 8#^4|Ezra 8:4]]: ancestor of [[Zerahiah_2|Zerahiah]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Adna|Adna]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Chelal|Chelal]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Benaiah_8|Benaiah]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Maaseiah_8|Maaseiah]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Mattaniah_7|Mattaniah]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Bezalel_2|Bezalel]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Binnui_2|Binnui]] 
 - [[books/Ezra/Ezra 10#^30|Ezra 10:30]]: ancestor of [[Manasseh_4|Manasseh]] 
 - [[books/Nehemiah/Nehemiah 3#^11|Nehemiah 3:11]]: ancestor of [[Hasshub_2|Hasshub]] 
 - [[books/Nehemiah/Nehemiah 7#^11|Nehemiah 7:11]]: ancestor of [[Joab_3|Joab]] 
 - [[books/Nehemiah/Nehemiah 7#^11|Nehemiah 7:11]]: ancestor of [[Jeshua_4|Jeshua]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```