// The list of features shown on the hub page (index.html).
// To add a feature: put its files in features/<id>/ (with its own index.html),
// then add an entry below. Newest first.
//
//   {
//     id: 'match-history',                 // folder name under features/
//     name: 'Match History',               // card title
//     description: 'Recent games for a summoner, with KDA and items.',
//     status: 'live',                      // 'live' or 'in progress'
//   },
const FEATURES = [
];

(function showFeatures() {
  const list = document.getElementById('feature-list');
  const empty = document.getElementById('feature-empty');

  if (!FEATURES.length) {
    empty.hidden = false;
    return;
  }

  for (const f of FEATURES) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'feature';
    a.href = 'features/' + encodeURIComponent(f.id) + '/';

    const title = document.createElement('h3');
    title.textContent = f.name;               // textContent: never treated as code
    a.appendChild(title);

    if (f.status && f.status !== 'live') {
      const badge = document.createElement('span');
      badge.className = 'status';
      badge.textContent = f.status;
      title.appendChild(badge);
    }

    const desc = document.createElement('p');
    desc.textContent = f.description || '';
    a.appendChild(desc);

    li.appendChild(a);
    list.appendChild(li);
  }
})();
