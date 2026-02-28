---
type: person
person_id: Becher_1
---
# Becher 

## Tribe
Benjamin


## Relationships
 - [[books/Genesis/Genesis 46#^21|Genesis 46:21]]: son of [[Benjamin|Benjamin]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Zemirah|Zemirah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Joash_6|Joash]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Eliezer_3|Eliezer]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Elioenai_3|Elioenai]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Omri_2|Omri]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Jeremoth|Jeremoth]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Abijah_4|Abijah]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Anathoth|Anathoth]] 
 - [[books/1 Chronicles/1 Chronicles 7#^8|1 Chronicles 7:8]]: father of [[Alemeth|Alemeth]] 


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