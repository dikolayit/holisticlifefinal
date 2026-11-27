// Shared schedule calculation. All dates and times refer to Europe/London.
window.HolisticAvailability = (() => {
  const ukNow = (now = new Date()) => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
      timeZone:'Europe/London', year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', hourCycle:'h23'
    }).formatToParts(now).filter(p => p.type !== 'literal').map(p => [p.type,p.value]));
    return { date:parts.year+'-'+parts.month+'-'+parts.day, time:parts.hour+':'+parts.minute };
  };
  const slots = (config, date, now = new Date()) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
    const day = new Intl.DateTimeFormat('en-GB',{weekday:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
    const weekly = (config.weekly || []).filter(w => w.day === day).flatMap(w => w.times || []);
    const extras = (config.extraDates || []).filter(e => e.date === date).flatMap(e => e.times || []);
    const available = new Set([...weekly,...extras]);
    const blocked = (config.blockedSlots || []).filter(b => b.date === date).map(b => b.time);
    const candidates = [...new Set([...available,...blocked,...(config.weekly || []).flatMap(w => w.times || [])])].sort();
    const current = ukNow(now);
    const closed = (config.closedDates || []).includes(date);
    return candidates.map(time => ({time, available:!closed && available.has(time) && !blocked.includes(time) && (date > current.date || (date === current.date && time > current.time))}));
  };
  return { ukNow, slots };
})();
