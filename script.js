const data = window.RACESHED;

function money(v){
  return new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(v);
}
function make(tag, cls, text){
  const el = document.createElement(tag);
  if(cls) el.className = cls;
  if(text !== undefined) el.textContent = text;
  return el;
}

function renderSnapshot(){
  const box = document.getElementById('snapshotGrid');
  const scored = data.schedule.filter(r => r.status === 'Complete').length;
  const totalPot = scored * data.latestRace.entries.length * data.league.buyIn;
  const leader = [...data.leaderboard].sort((a,b)=>b.points-a.points)[0];
  const stats = [
    ['Players', data.players.length],
    ['Buy-In', money(data.league.buyIn)],
    ['Races Scored', scored],
    ['Points Leader', leader.player]
  ];
  box.innerHTML = '';
  stats.forEach(([label, value]) => {
    const card = make('div','stat');
    card.append(make('div','stat-label',label));
    card.append(make('div','stat-value',String(value)));
    box.append(card);
  });
}

function renderLeaderboard(){
  const wrap = document.getElementById('leaderboardTable');
  const sorted = [...data.leaderboard].sort((a,b)=>b.points-a.points);
  const table = make('table');
  table.innerHTML = '<thead><tr><th>Rank</th><th>Player</th><th>Points</th><th>Wins</th></tr></thead>';
  const tbody = make('tbody');
  sorted.forEach((row, index) => {
    const tr = make('tr');
    tr.innerHTML = `<td class="rank">${index + 1}</td><td>${row.player}</td><td>${row.points}</td><td>${row.wins}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.innerHTML = '';
  wrap.append(table);
}

function renderLatestRace(){
  const wrap = document.getElementById('latestRace');
  const race = data.latestRace;
  wrap.innerHTML = `
    <p class="small">${race.name} • ${race.date} • Winner: ${race.winner} • Pot: ${money(race.pot)}</p>
  `;
  const table = make('table');
  table.innerHTML = '<thead><tr><th>Rank</th><th>Player</th><th>Picks</th><th>Points</th></tr></thead>';
  const tbody = make('tbody');
  [...race.entries].sort((a,b)=>b.points-a.points).forEach((row, idx) => {
    const tr = make('tr');
    tr.innerHTML = `<td class="rank">${idx + 1}</td><td>${row.player}</td><td>${row.picks.join(', ')}</td><td>${row.points}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.append(table);
}

function renderWeeklyPicks(){
  const wrap = document.getElementById('weeklyPicks');
  const table = make('table');
  table.innerHTML = '<thead><tr><th>Player</th><th>Weekly Picks</th><th>Score</th></tr></thead>';
  const tbody = make('tbody');
  [...data.latestRace.entries].sort((a,b)=>b.points-a.points).forEach(row => {
    const tr = make('tr');
    tr.innerHTML = `<td>${row.player}</td><td><div class="pick-list">${row.picks.map(p => `<span class="pick">#${p}</span>`).join('')}</div></td><td>${row.points}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.innerHTML = '';
  wrap.append(table);
}

function renderDriverStats(){
  const wrap = document.getElementById('driverStats');
  const table = make('table');
  table.innerHTML = '<thead><tr><th>Car</th><th>Times Picked</th><th>Best Finish</th><th>Latest Finish</th><th>Latest Fantasy Pts</th></tr></thead>';
  const tbody = make('tbody');
  [...data.driverStats].sort((a,b)=>b.picks-a.picks).forEach(row => {
    const tr = make('tr');
    tr.innerHTML = `<td>#${row.car}</td><td>${row.picks}</td><td>${row.bestFinish}</td><td>${row.latestFinish}</td><td>${row.fantasyPoints}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.innerHTML = '';
  wrap.append(table);
}

function renderPlayers(){
  const wrap = document.getElementById('playerPills');
  wrap.innerHTML = '';
  data.players.forEach(name => wrap.append(make('div','pill',name)));
}

function renderSchedule(){
  const wrap = document.getElementById('scheduleTable');
  const table = make('table');
  table.innerHTML = '<thead><tr><th>#</th><th>Race</th><th>Status</th></tr></thead>';
  const tbody = make('tbody');
  data.schedule.forEach(item => {
    const tr = make('tr');
    tr.innerHTML = `<td>${item.race}</td><td>${item.name}</td><td><span class="badge">${item.status}</span></td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.innerHTML = '';
  wrap.append(table);
}

renderSnapshot();
renderLeaderboard();
renderLatestRace();
renderWeeklyPicks();
renderDriverStats();
renderPlayers();
renderSchedule();
