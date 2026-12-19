import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildSync} from 'esbuild';
// The Work page lists the live site's projects (v3 shownWork), so check against that list.
const js=buildSync({entryPoints:['v3/src/data/work.ts'],bundle:true,write:false,format:'esm',platform:'node'}).outputFiles[0].text;
const {shownWork,GROUPS}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const html=readFileSync('public/test/index.html','utf8');
assert.ok(!html.includes('@@'));
const ids=[...html.matchAll(/<article class="proj proj--(?:card|row)[^"]*" id="project-([a-z0-9-]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'unique project ids');
assert.equal(ids.length,shownWork.length,'every live-site project rendered once');
for(const w of shownWork)assert.ok(html.includes(w.title.replaceAll('&','&amp;').replaceAll('"','&quot;')),`${w.title} rendered with its live-site title`);
for(const g of GROUPS)assert.ok(html.includes(`data-group="${g.id}" aria-labelledby="group-${g.id}"`),`${g.id} group rendered`);
for(const m of html.matchAll(/<article class="proj proj--row proj--text"[\s\S]*?<\/article>/g))assert.ok(!m[0].includes('class="project-cover"'),'text rows carry no artwork');
const projects=ids,groups=GROUPS;
assert.ok(!html.includes('id="work-search"')&&!html.includes('id="work-track"'));
assert.equal((html.match(/class="selected-item"/g)||[]).length,3,'three selected projects on Home');
assert.ok(html.includes('id="contact" data-panel="contact"'),'contact page rendered');
assert.equal((html.match(/class="message-form"/g)||[]).length,0,'message form removed');
assert.equal((html.match(/data-cal-link="vasu-devs"/g)||[]).length,0,'inline calendar removed');
assert.ok((html.match(/class="skill-group"/g)||[]).length===5&&(html.match(/class="skill[ "]/g)||[]).length>=30&&(html.match(/class="role-tech"/g)||[]).length>=3,'skills grid and experience tech rows');
assert.ok(!html.includes('class="tech-letter"'),'every tech has a real logo');
const hero=html.slice(html.indexOf('class="hero-contacts"'),html.indexOf('<p class="secret-message"'));
for(const link of JSON.parse(readFileSync('src/data/socials.json','utf8')))assert.ok(hero.includes(link.url),`hero includes ${link.label}`);
console.log(`PASS: ${projects.length} projects across ${groups.length} groups, hero contacts, three selected projects, contact page`);

const contact=html.slice(html.indexOf('id="contact" data-panel="contact"'),html.indexOf('</section>',html.indexOf('id="contact" data-panel="contact"')));
assert.ok(html.includes('class="contact-directory"'),'dedicated directory');
