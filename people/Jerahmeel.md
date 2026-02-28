---
type: person
person_id: Jerahmeel_1
---
# Jerahmeel 

## Tribe
Judah


## Relationships
 - [[books/1 Chronicles/1 Chronicles 2#^9|1 Chronicles 2:9]]: son of [[Hezron_2|Hezron]] 
 - [[books/1 Chronicles/1 Chronicles 2#^25|1 Chronicles 2:25]]: father of [[Ram_2|Ram]] 
 - [[books/1 Chronicles/1 Chronicles 2#^25|1 Chronicles 2:25]]: father of [[Bunah|Bunah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^25|1 Chronicles 2:25]]: father of [[Oren|Oren]] 
 - [[books/1 Chronicles/1 Chronicles 2#^25|1 Chronicles 2:25]]: father of [[Ozem_2|Ozem]] 
 - [[books/1 Chronicles/1 Chronicles 2#^25|1 Chronicles 2:25]]: father of [[Ahijah_4|Ahijah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^26|1 Chronicles 2:26]]: husband of [[Atarah|Atarah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^26|1 Chronicles 2:26]]: father of [[Onam_2|Onam]] 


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