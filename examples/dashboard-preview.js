// A single dashboard instance serves multiple viewers. Each viewer should see
// shared notes and their own private drafts, regardless of who visits first.
const notes = [
  { project: 'demo', owner: 'alice', shared: true, title: 'Release checklist' },
  { project: 'demo', owner: 'alice', shared: false, title: 'Alice draft' },
  { project: 'demo', owner: 'bob', shared: false, title: 'Bob draft' },
];

const previews = new Map();

function preview(project, viewer) {
  if (!previews.has(project)) {
    const titles = notes
      .filter(note => note.project === project && (note.shared || note.owner === viewer))
      .map(note => note.title);
    previews.set(project, titles);
  }
  return previews.get(project);
}

console.log('Alice:', preview('demo', 'alice'));
console.log('Bob:', preview('demo', 'bob'));
