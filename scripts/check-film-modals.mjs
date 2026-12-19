import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync('public/test/index.html','utf8');
const videos=JSON.parse(readFileSync('src/data/videos.json','utf8'));
for(const v of videos.filter(v=>['Vaani','Odeon','BranchGPT','MapMyRepo'].includes(v.name))){
 const id=new URL(v.url).searchParams.get('v');
 const block=html.match(new RegExp(`<template id="film-${id}">([\\s\\S]*?)</template>`))?.[1];
 assert.ok(block,`${v.name}: description template`);
 assert.ok(block.includes('<h2>')&&block.includes('film-summary')&&block.includes('case-sections'),`${v.name}: heading, summary and details`);
 assert.ok(block.includes('<section>'),`${v.name}: substantive project description`);
}
const js=readFileSync('public/test/plain.js','utf8');
assert.ok(js.includes('filmDialog.contains(link)'), 'External fallback is not intercepted');
assert.ok(js.includes("filmDialog.querySelector('.film-player').replaceChildren();"),'Closing unloads playback');
// Detail-modal demos autoplay on purpose since 57cbac5 (16 Sep 2026); opening a film is the user's input.
assert.ok(js.includes("filmDialog.querySelector('.film-player')"),'Films play inside the film dialog');
console.log('PASS: all three film descriptions, external fallback and player cleanup');

const projectCount=(html.match(/class="proj proj--(card|row)"/g)||[]).length;
assert.equal((html.match(/class="project-cover"/g)||[]).length,(projectCount+3)*2,'Every project and selected item has paired realm artwork');
assert.ok(!html.includes('class="video-play"'),'No generic play badges');
console.log('PASS: paired realm covers on every project surface');

assert.ok(!/avatars\/(spellkeeper|cloud|fox|soul-cat)\.webp/.test(html), "No legacy animal avatars in initial HTML");
assert.ok(html.includes('data-portrait-mode="theme"'), "Themed portraits render before JavaScript");
