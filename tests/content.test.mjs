import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import ts from 'typescript';
import { retrieveDocuments } from '../lib/chat-core.mjs';

// Exercise the actual typed content without adding a test runner to the app.
const compile = async name => ts.transpileModule(await readFile(new URL(`../lib/${name}.ts`, import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleUrl = code => `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
const projectUrl = moduleUrl(await compile('projects'));
const { projects } = await import(projectUrl);
const certificateUrl = moduleUrl(await compile('certificates'));
const contentUrl = moduleUrl((await compile('content'))
  .replaceAll(/(['"])\.\/projects\1/g, JSON.stringify(projectUrl))
  .replaceAll(/(['"])\.\/experience-dates\.mjs\1/g, JSON.stringify(new URL('../lib/experience-dates.mjs', import.meta.url).href)));
const { profile, experience } = await import(contentUrl);
const { knowledge } = await import(moduleUrl((await compile('chat-knowledge'))
  .replaceAll(/(['"])\.\/content\1/g, JSON.stringify(contentUrl))
  .replaceAll(/(['"])\.\/certificates\1/g, JSON.stringify(certificateUrl))));

test('every project has a unique route, an appropriate destination, and case-study content', async () => {
  assert.equal(projects.length, 15);
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length);
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9-]+$/);
    assert.ok(project.sections.length && project.stack.length && project.workflow.length);
    assert.ok(project.liveUrl || project.packageUrl || project.repoUrl);
    for (const url of [project.liveUrl, project.packageUrl, project.repoUrl].filter(Boolean)) assert.equal(new URL(url).protocol, 'https:');
    if (project.img) await access(new URL(`../public${project.img}`, import.meta.url));
  }
  assert.equal(projects[0].title, 'Flash Delivery');
  assert.equal(projects[0].img, '/flash_delivery.png');
  const yehager = projects.find(project => project.slug === 'yehager-bahil-libs');
  assert.equal(yehager?.title, 'Yehager Bahil Libs');
  assert.equal(yehager?.img, '/image.png');
});

test('the current role and assistant records reflect the confirmed assistantship', () => {
  assert.equal(profile.role, 'Senior Full Stack Developer');
  assert.equal(experience[0].company, 'Lincoln University');
  assert.equal(experience[0].startDate, '2026-08-17');
  assert.equal(experience[0].endDate, null);
  const current = retrieveDocuments(knowledge, [{ role: 'user', content: 'What is his current employment and assistantship?' }]);
  assert.match(current[0].title, /Graduate Assistant at Lincoln University/);
  assert.match(current[0].text, /This is an ongoing role/);
  assert.ok(!knowledge.some(record => record.text.includes('current employment elsewhere is not recorded')));
});

test('the assistant retrieves certificate records without overstating the AWS credential', () => {
  const aws = retrieveDocuments(knowledge, [{ role: 'user', content: 'What is his AWS Cloud Practitioner certificate?' }]);
  assert.ok(aws.some(record => record.href === '#certificates' && /not the AWS Certified Cloud Practitioner exam credential/.test(record.text)));
  const udacity = retrieveDocuments(knowledge, [{ role: 'user', content: 'Udacity Programming Fundamentals certificate' }]);
  assert.ok(udacity.some(record => record.title === 'Programming Fundamentals' && record.href === '#certificates'));
});

test('Flash Delivery publishes the approved four-role demo sign-ins only on its detail record', () => {
  const flash = projects.find(project => project.slug === 'flash-delivery');
  assert.equal(flash.demoAccess.password, '12345678');
  assert.equal(new URL(flash.demoAccess.loginUrl).pathname, '/login');
  assert.deepEqual(flash.demoAccess.accounts.map(({ role, phone, dashboardPath }) => [role, phone, dashboardPath]), [
    ['Customer', '+251911111111', '/'],
    ['Business', '+251900000006', '/business'],
    ['Driver', '+251940404040', '/delivery-man'],
    ['Admin', '+251900000005', '/admin'],
  ]);
  assert.equal(projects.filter(project => project.demoAccess).length, 1);
});

test('project retrieval includes research sharing, AI, and package workflows', () => {
  const sharing = retrieveDocuments(knowledge, [{ role: 'user', content: 'How does AGR Survey export and share data with Google Sheets?' }]);
  assert.ok(sharing.some(record => /Export and share/.test(record.title)));
  const ai = retrieveDocuments(knowledge, [{ role: 'user', content: 'How does AGR Survey AI search research documents using embeddings?' }]);
  assert.ok(ai.some(record => /AI grounded in research records/.test(record.title)));
  const packages = retrieveDocuments(knowledge, [{ role: 'user', content: 'What does the Eyoben UI command-line installer do?' }]);
  assert.ok(packages.some(record => /UI library and command-line tools/.test(record.title)));
  const yehager = retrieveDocuments(knowledge, [{ role: 'user', content: 'How does Yehager Bahil Libs handle family and event ordering?' }]);
  assert.ok(yehager.some(record => /Family and event ordering/.test(record.title)));
});
