---
type: person
person_id: Zattu_1
---
# Zattu 



## Relationships
 - [[books/Ezra/Ezra 2#^8|Ezra 2:8]]: descendant of [[Jacob|Jacob]] 
 - [[books/Ezra/Ezra 8#^5|Ezra 8:5]]: ancestor of [[Jahaziel_4|Jahaziel]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Elioenai_5|Elioenai]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Eliashib_5|Eliashib]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Mattaniah_6|Mattaniah]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Jeremoth_6|Jeremoth]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Zabad_4|Zabad]] 
 - [[books/Ezra/Ezra 10#^27|Ezra 10:27]]: ancestor of [[Aziza|Aziza]] 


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