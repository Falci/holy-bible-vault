---
type: person
person_id: David_1
---
# David 

## Tribe
Judah


## Relationships
 - [[books/Ruth/Ruth 4#^17|Ruth 4:17]]: son of [[Jesse|Jesse]] 
 - [[books/1 Samuel/1 Samuel 18#^27|1 Samuel 18:27]]: husband of [[Michal|Michal]] 
 - [[books/1 Samuel/1 Samuel 25#^42|1 Samuel 25:42]]: husband of [[Abigail|Abigail]] 
 - [[books/1 Samuel/1 Samuel 25#^43|1 Samuel 25:43]]: husband of [[Ahinoam_2|Ahinoam]] 
 - [[books/2 Samuel/2 Samuel 3#^2|2 Samuel 3:2]]: father of [[Amnon|Amnon]] 
 - [[books/2 Samuel/2 Samuel 3#^3|2 Samuel 3:3]]: father of [[Chileab|Chileab]] 
 - [[books/2 Samuel/2 Samuel 3#^3|2 Samuel 3:3]]: father of [[Absalom|Absalom]] 
 - [[books/2 Samuel/2 Samuel 3#^3|2 Samuel 3:3]]: husband of [[Maacah_2|Maacah]] 
 - [[books/2 Samuel/2 Samuel 3#^4|2 Samuel 3:4]]: father of [[Adonijah|Adonijah]] 
 - [[books/2 Samuel/2 Samuel 3#^4|2 Samuel 3:4]]: husband of [[Haggith|Haggith]] 
 - [[books/2 Samuel/2 Samuel 3#^4|2 Samuel 3:4]]: father of [[Shephatiah|Shephatiah]] 
 - [[books/2 Samuel/2 Samuel 3#^4|2 Samuel 3:4]]: husband of [[Abital|Abital]] 
 - [[books/2 Samuel/2 Samuel 3#^5|2 Samuel 3:5]]: father of [[Ithream|Ithream]] 
 - [[books/2 Samuel/2 Samuel 3#^5|2 Samuel 3:5]]: husband of [[Eglah|Eglah]] 
 - [[books/2 Samuel/2 Samuel 3#^18|2 Samuel 3:18]]: servant of [[YHVH|YHVH]] 
 - [[books/2 Samuel/2 Samuel 5#^14|2 Samuel 5:14]]: father of [[Shammua_2|Shammua]] 
 - [[books/2 Samuel/2 Samuel 5#^14|2 Samuel 5:14]]: father of [[Shobab|Shobab]] 
 - [[books/2 Samuel/2 Samuel 5#^14|2 Samuel 5:14]]: father of [[Nathan|Nathan]] 
 - [[books/2 Samuel/2 Samuel 5#^14|2 Samuel 5:14]]: father of [[Solomon|Solomon]] 
 - [[books/2 Samuel/2 Samuel 5#^15|2 Samuel 5:15]]: father of [[Ibhar|Ibhar]] 
 - [[books/2 Samuel/2 Samuel 5#^15|2 Samuel 5:15]]: father of [[Elishua|Elishua]] 
 - [[books/2 Samuel/2 Samuel 5#^15|2 Samuel 5:15]]: father of [[Nepheg_2|Nepheg]] 
 - [[books/2 Samuel/2 Samuel 5#^15|2 Samuel 5:15]]: father of [[Japhia_2|Japhia]] 
 - [[books/2 Samuel/2 Samuel 5#^16|2 Samuel 5:16]]: father of [[Elishama_2|Elishama]] 
 - [[books/2 Samuel/2 Samuel 5#^16|2 Samuel 5:16]]: father of [[Eliada|Eliada]] 
 - [[books/2 Samuel/2 Samuel 5#^16|2 Samuel 5:16]]: father of [[Eliphelet|Eliphelet]] 
 - [[books/2 Samuel/2 Samuel 11#^27|2 Samuel 11:27]]: husband of [[Bathsheba|Bathsheba]] 
 - [[books/2 Samuel/2 Samuel 13#^1|2 Samuel 13:1]]: father of [[Tamar_2|Tamar]] 
 - [[books/2 Samuel/2 Samuel 13#^3|2 Samuel 13:3]]: brother of [[Shammah_2|Shammah]] 
 - [[books/1 Kings/1 Kings 13#^2|1 Kings 13:2]]: ancestor of [[Josiah|Josiah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^16|1 Chronicles 2:16]]: brother of [[Zeruiah|Zeruiah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^16|1 Chronicles 2:16]]: brother of [[Abigail_2|Abigail]] 
 - [[books/1 Chronicles/1 Chronicles 3#^6|1 Chronicles 3:6]]: father of [[Eliphelet_3|Eliphelet]] 
 - [[books/1 Chronicles/1 Chronicles 3#^7|1 Chronicles 3:7]]: father of [[Nogah|Nogah]] 
 - [[books/1 Chronicles/1 Chronicles 27#^18|1 Chronicles 27:18]]: brother of [[Elihu_4|Elihu]] 
 - [[books/2 Chronicles/2 Chronicles 11#^18|2 Chronicles 11:18]]: father of [[Jerimoth_4|Jerimoth]] 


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