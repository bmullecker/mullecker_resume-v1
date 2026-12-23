// What makes each sample client look like a real job: messages, files, notes,
// amendments, payments and saved versions. All of it is made up.
import cedar from './files/cedar-lane-roof.jpg';
import oak from './files/oak-street-reroof.jpg';
import ridge from './files/ridge-road-lawn.jpg';
import bed from './files/stone-bed.jpg';
import yard from './files/backyard-after.jpg';

const logo = (name, sub, bg, fg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240"><rect width="480" height="240" fill="${bg}"/><text x="240" y="122" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="56" fill="${fg}">${name}</text><text x="240" y="166" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" letter-spacing="6" fill="${fg}">${sub}</text></svg>`;
const SVG = 'image/svg+xml'; const TXT = 'text/plain';

export const ADD_ONS = {
  1: [['clientProvidesLogo', 'Client Provides Logo', 0], ['photographySession', 'Photography Session', 35000], ['localSeoSetup', 'Local SEO Setup', 50000]],
  2: [['wordmarkLogo', 'Wordmark Logo', 15000], ['smsFormNotifications', 'SMS Form Notifications', 10000]],
  3: [['customLogo', 'Custom Logo', 35000], ['clientProvidesPhotos', 'Client Provides Photos', 0]],
  4: [['clientProvidesLogo', 'Client Provides Logo', 0], ['localSeoSetup', 'Local SEO Setup', 50000], ['gbpSetupOnly', 'Google Business Profile Setup', 10000]],
  5: [['customLogo', 'Custom Logo', 35000], ['facebookPixel', 'Facebook Pixel', 5000]],
  6: [['aiGeneratedImagery', 'AI-Generated Imagery', 10000]],
  7: [['clientProvidesLogo', 'Client Provides Logo', 0], ['contentMigration', 'Content Migration', 25000]],
};
export const RETAINERS = {
  1: [{ key: 'maintenanceStandard', monthly_cents: 15000, annual_cents: 150000, billing_cycle: 'monthly' }],
  4: [{ key: 'seoLocalManagement', monthly_cents: 25000, annual_cents: 250000, billing_cycle: 'monthly' }],
  5: [{ key: 'maintenanceStarter', monthly_cents: 7500, annual_cents: 75000, billing_cycle: 'monthly' }],
};
export const EMAIL = { 1: { email_monthly_cents: 3500, email_annual_cents: 35000, email_billing_cycle: 'monthly', email_seat_count: 3 } };

const NOTES = {
  1: 'Prefers texts before 8am, on roofs after that. Wants to be the first name people see for storm damage. Partner Luis approves anything over $500.',
  2: 'Deposit invoice went out right after signing. Ask about the emergency line before writing the Services page.',
  3: 'Found us through the farmers market post. Comparing two other quotes, so follow up tomorrow.',
  4: 'Site is approved and ready to go. Launch the day the final payment clears.',
  5: 'Easy client. Ask for a testimonial in January, and pitch the online booking add-on.',
  6: 'Only wants one page for now. Mention that it can grow into a full site later.',
  7: 'Has an old site with about 20 posts worth keeping. Priced the content migration for that.',
};

// [who, days ago, message, status]
const UPDATES = {
  1: [
    ['bill', 19, 'Kickoff is done. Thanks for the storm damage photos, those are going straight on the homepage.', 'done'],
    ['bill', 11, 'First look at the homepage is on staging. Services and About come next.', 'done'],
    ['client', 10, 'Love it. Can the phone number stay at the top when you scroll? Most of our calls come from people standing in their driveway.', 'done'],
    ['bill', 9, 'Good call. The phone number now stays put on phones and desktop.', 'done'],
    ['bill', 4, 'Services is ready to look at, with separate sections for repairs, full replacements and gutters.', 'done'],
    ['client', 2, 'Looks great! Can we swap the crew photo on the About page? I just uploaded a better one.', 'done'],
    ['bill', 1, 'Swapped. I also added a Google Business Profile setup for you to approve, since you asked about showing up on the map.', 'open'],
  ],
  2: [['client', 1, 'Signed! Anything you need from us?', 'follow_up'], ['bill', 0.8, 'Nothing yet. Your Discovery Form opens as soon as it clears, and that covers everything I need.', 'open']],
  4: [
    ['bill', 40, 'Kickoff notes are in. Starting on the homepage and Services this week.', 'done'],
    ['client', 27, 'The before and after shots look amazing. Could we get a page just for those?', 'done'],
    ['bill', 26, 'Yes, I sent that over as an addition for you to approve.', 'done'],
    ['client', 12, 'Can you add snow removal to the services list? We start that in December.', 'done'],
    ['bill', 11, 'Added, with its own section so it can rank by itself.', 'done'],
    ['bill', 3, 'Everything is approved and tested. Your final invoice is in the Documents tab, and we launch once it clears.', 'open'],
  ],
  5: [
    ['bill', 60, 'Your site is live! Your logo files are in the Files tab.', 'done'],
    ['client', 33, 'We hired a second groomer. Can you add Kayla to the team section?', 'done'],
    ['bill', 32, 'Kayla is on the site. Congrats on the growth!', 'done'],
    ['client', 5, 'Could you put our holiday hours on the homepage? Closed the 24th through the 26th.', 'done'],
    ['bill', 4, 'Holiday hours are up, and they come down by themselves on the 27th.', 'done'],
  ],
};

// [description, price, note, days ago added, confirmed by, days ago confirmed]
const AMENDMENTS = {
  1: [['Financing page with a monthly payment calculator', 17500, 'Added after the kickoff call.', 14, 'Dana Whitlock', 13], ['Google Business Profile Setup', 10000, 'So the business shows up on the map.', 1, null, null]],
  4: [['Before and after gallery page', 25000, null, 26, 'Tom Alvarez', 25]],
  5: [['Second location page', 12500, null, 66, 'Renee Foster', 65]],
};

// [filename, type, content or image, who, days ago, note]
const FILES = {
  1: [
    ['whitlock-logo.svg', SVG, logo('WHITLOCK', 'ROOFING CO.', '#1f3a4d', '#f4efe6'), 'client', 18, 'Logo'],
    ['services-list.txt', TXT, 'Whitlock Roofing Co. services\n\n- Roof repair\n- Full roof replacement\n- Storm damage and insurance claims\n- Gutters and downspouts\n- Free inspections\n', 'client', 18, null],
    ['oak-street-reroof.jpg', 'image/jpeg', oak, 'client', 17, 'Finished job'],
    ['cedar-lane-roof.jpg', 'image/jpeg', cedar, 'client', 2, 'Finished job'],
    ['homepage-notes.txt', TXT, 'Homepage, round 1\n\n1. Phone number stays visible while scrolling (done)\n2. Storm damage is the first service listed (done)\n3. Reviews move above the service area map (done)\n', 'admin', 9, null],
  ],
  4: [
    ['alvarez-logo.svg', SVG, logo('ALVAREZ', 'LANDSCAPING', '#2f5a35', '#f6f1df'), 'client', 45, 'Logo'],
    ['ridge-road-lawn.jpg', 'image/jpeg', ridge, 'client', 44, null], ['stone-bed.jpg', 'image/jpeg', bed, 'client', 44, null], ['backyard-after.jpg', 'image/jpeg', yard, 'client', 28, 'For the gallery'],
    ['launch-checklist.txt', TXT, 'Launch checklist\n\n[x] Forms tested\n[x] Redirects from the old site\n[x] Search Console connected\n[x] Google Business Profile links updated\n[ ] Final payment\n[ ] Switch the domain over\n', 'admin', 4, null],
  ],
  5: [['foster-logo.svg', SVG, logo('Foster', 'PET GROOMING', '#f3dfd3', '#6b2f3a'), 'admin', 61, 'Final logo'], ['foster-logo-dark.svg', SVG, logo('Foster', 'PET GROOMING', '#6b2f3a', '#f3dfd3'), 'admin', 61, 'For dark backgrounds']],
};

const week = (open, close, sat) => ({ ...Object.fromEntries(['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map((d) => [d, { open, close, closed: false }])), saturday: sat ? { open: sat[0], close: sat[1], closed: false } : { open: '', close: '', closed: true }, sunday: { open: '', close: '', closed: true } });
const DISCOVERY = {
  1: [18, { tagline: 'Roofs done right the first time', address: '100 Example Street', cityStateZip: 'York, PA 17401', yearEstablished: '2009', hours: week('7:00 AM', '5:00 PM', ['8:00 AM', '12:00 PM']), serviceAreaPrimary: 'York County', serviceAreaAdditional: 'Lancaster, Hanover, Dover', travelType: 'both', travelRadius: '40', servicesList: 'Roof repair\nFull replacement\nStorm damage\nGutters\nFree inspections', flagshipService: 'Full roof replacement', businessDescription: 'Family-run roofing company that handles repairs, replacements and storm damage for homes and small businesses.', differentiators: 'The owner is on site for every job, and we clean up every single day.', credentials: 'Family owned, licensed and insured', hasLogo: true, hasColors: true, colorsList: '#1f3a4d, #c8553d', brandWords: 'Dependable, straightforward, local', hasExistingPhotos: true, photoDescription: 'About 30 finished jobs, mostly taken on phones', specificShots: 'Crew at work, before and after of a full replacement', primaryCta: 'Call for a free inspection', idealCustomer: 'Homeowners with a roof over 15 years old', gbpStatus: 'none', socialFacebook: 'facebook.com/example', topGoals: '1. More calls after storms\n2. Look as established as we are\n3. Show up in Lancaster searches', avoidOnSite: 'Stock photos of people in clean hard hats', anythingElse: 'We get busy in spring, so launching before March matters.' }],
  4: [44, { tagline: 'Yards worth coming home to', address: '200 Example Road', cityStateZip: 'Dover, PA 17315', yearEstablished: '2014', hours: week('7:00 AM', '6:00 PM', ['8:00 AM', '2:00 PM']), hoursVariable: true, hoursNote: 'Snow removal runs around the clock in winter', serviceAreaPrimary: 'Dover and York', serviceAreaAdditional: 'Dillsburg, East Berlin', travelRadius: '25', servicesList: 'Mowing\nMulch and beds\nStone walls\nSnow removal', flagshipService: 'Garden beds and stone walls', seasonalServices: 'Snow removal, December to March', businessDescription: 'Full-service landscaping, from weekly mowing to stone walls and planting.', differentiators: 'The same crew every visit.', hasLogo: true, hasExistingPhotos: true, brandWords: 'Friendly, neat, hardworking', primaryCta: 'Request an estimate', idealCustomer: 'Homeowners who want it handled all season', topGoals: '1. More weekly mowing customers\n2. Show off the stone work' }],
  5: [76, { tagline: 'Good dogs deserve great haircuts', cityStateZip: 'Hanover, PA 17331', yearEstablished: '2018', hours: week('9:00 AM', '5:00 PM', ['9:00 AM', '3:00 PM']), servicesList: 'Baths\nHaircuts\nNail trims\nPuppy first visits', flagshipService: 'Full groom', businessDescription: 'Calm, one-on-one grooming for dogs of every size.', hasTeamSection: true, teamMembers: 'Renee, owner\nKayla, groomer', brandWords: 'Gentle, cheerful, clean', primaryCta: 'Book a visit', topGoals: '1. Fewer phone calls about hours\n2. Show we are good with nervous dogs' }],
};

// A believable time during the working day, the same every time for a given day.
export function ago(d) {
  const t = new Date(Date.now() - d * 864e5);
  if (d >= 1) t.setUTCHours(14 + ((d * 5) % 7), (d * 17 + 11) % 60, (d * 23 + 7) % 60);
  return t.toISOString().slice(0, 19).replace('T', ' ');
}

export async function tellStories(db, bucket, defaultAnswers) {
  const each = (obj, fn) => Object.entries(obj).forEach(([id, rows]) => rows.forEach((r) => fn(Number(id), r)));
  const row = (sql) => { const r = db.exec(sql)[0]; return r ? Object.fromEntries(r.columns.map((c, i) => [c, r.values[0][i]])) : null; };

  Object.entries(NOTES).forEach(([id, n]) => db.run('UPDATE engagements SET notes=? WHERE id=?', [n, Number(id)]));
  each(UPDATES, (id, [who, d, msg, status]) => db.run('INSERT INTO engagement_updates(engagement_id,author,message,created_at,status) VALUES (?,?,?,?,?)', [id, who, msg, ago(d), status]));
  each(AMENDMENTS, (id, [desc, cents, note, added, name, when]) => db.run('INSERT INTO amendments(engagement_id,description,price_cents,note,created_at,confirmed_by_name,confirmed_at) VALUES (?,?,?,?,?,?,?)', [id, desc, cents, note, ago(added), name, name ? ago(when) : null]));
  Object.entries(DISCOVERY).forEach(([id, [d, a]]) => db.run('UPDATE engagements SET discovery_form_json=?, discovery_submitted_at=? WHERE id=?', [JSON.stringify({ ...defaultAnswers(), ...a }), ago(d), Number(id)]));

  // Payments use each client's real totals, so invoices and the ledger agree.
  const pay = (id, kind, label, field, d) => db.run('INSERT INTO payment_records(engagement_id,kind,label,amount_cents,paid_at) SELECT id,?,?,' + field + ',? FROM engagements WHERE id=?', [kind, label, ago(d), id]);
  pay(1, 'deposit', 'Deposit', 'deposit_cents', 20); pay(4, 'deposit', 'Deposit', 'deposit_cents', 46);
  pay(5, 'deposit', 'Deposit', 'deposit_cents', 77); pay(5, 'final', 'Final payment', 'final_payment_cents', 60); pay(5, 'recurring', 'Monthly services', '10000', 27);

  // An earlier version of a few quotes, from before the last edit.
  for (const [id, d] of [[1, 25], [4, 51]]) {
    const cur = row(`SELECT * FROM engagements WHERE id=${id}`);
    const pages = db.exec(`SELECT * FROM pages WHERE engagement_id=${id} ORDER BY sort_order`)[0];
    const drop = JSON.parse(cur.add_ons_json).slice(0, -1); const last = JSON.parse(cur.add_ons_json).at(-1);
    db.run('INSERT INTO engagement_revisions(engagement_id,snapshot_json,created_at) VALUES (?,?,?)', [id, JSON.stringify({ ...cur, build_subtotal_cents: cur.build_subtotal_cents - last.price_cents, add_ons: drop, retainers: [], discounts: [], pages: pages ? pages.values.map((v) => Object.fromEntries(pages.columns.map((c, i) => [c, v[i]]))) : [] }), ago(d)]);
  }

  for (const [id, list] of Object.entries(FILES)) for (const [name, type, body, who, d, note] of list) {
    const bytes = type === 'image/jpeg' ? new Uint8Array(await (await fetch(body)).arrayBuffer()) : new TextEncoder().encode(body);
    const key = `engagements/${id}/${name}`;
    await bucket.put(key, bytes, { httpMetadata: { contentType: type } });
    db.run('INSERT INTO engagement_files(engagement_id,r2_key,filename,content_type,size_bytes,uploaded_by,note,created_at) VALUES (?,?,?,?,?,?,?,?)', [Number(id), key, name, type, bytes.length, who, note, ago(d)]);
  }
}
