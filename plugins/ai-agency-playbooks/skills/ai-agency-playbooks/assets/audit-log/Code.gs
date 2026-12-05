/**
 * Campaign Audit Log: Google Apps Script
 * AI Agency Playbooks | GHL Success Academy | RepStack
 *
 * Install: open the Template sheet in Google Sheets > Extensions > Apps Script,
 * paste this file, Save, reload the sheet. A "Campaign Audit" menu appears.
 *
 * Optional Meta auto-fill: Project Settings > Script properties
 *   META_ACCESS_TOKEN   long-lived token with ads_read permission
 *   META_AD_ACCOUNT_ID  numbers only, without "act_"
 *   META_API_VERSION    defaults to v26.0
 */

const HEADER_ROW = 10;
const FIRST_ROW = 11;
const CHANNELS = ['Meta Ads', 'Google Search', 'YouTube Ads', 'Instagram', 'Facebook', 'LinkedIn',
  'TikTok', 'YouTube Organic', 'Email', 'SMS'];
const PAID = ['Meta Ads', 'Google Search', 'YouTube Ads'];

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Campaign Audit')
    .addItem('New campaign tab', 'newCampaignTab')
    .addItem('Add check-in rows (this tab)', 'addCheckinRows')
    .addItem('Pull Meta numbers, last 3 days (this tab)', 'pullMetaInsights')
    .addSeparator()
    .addItem('Email me urgent flags and to-dos', 'emailDigest')
    .addItem('Turn on alerts (daily urgent + check-in digest)', 'setAlerts')
    .addItem('Turn off alerts', 'clearAlerts')
    .addToUi();
}

/* ---------- helpers ---------- */

function setting_(label) {
  const s = SpreadsheetApp.getActive().getSheetByName('Settings');
  if (!s) return '';
  const rows = s.getRange('A4:B11').getValues();
  for (const r of rows) if (r[0] === label) return r[1];
  return '';
}

function channelOf_(sheet) {
  const v = String(sheet.getRange('A3').getValue());
  return CHANNELS.indexOf(v) > -1 ? v : null;
}

function campaignSheets_() {
  return SpreadsheetApp.getActive().getSheets().filter(function (s) {
    return channelOf_(s) && s.getName().indexOf('TEMPLATE') !== 0;
  });
}

function cols_(sheet) {
  const hdr = sheet.getRange(HEADER_ROW, 1, 1, sheet.getLastColumn()).getValues()[0];
  const map = {};
  hdr.forEach(function (h, i) { map[h] = i + 1; });
  return map;
}

function lastDataRow_(sheet) {
  const n = Math.max(sheet.getLastRow() - HEADER_ROW, 1);
  const vals = sheet.getRange(FIRST_ROW, 3, n, 1).getValues();
  let last = HEADER_ROW;
  vals.forEach(function (v, i) { if (v[0] !== '') last = FIRST_ROW + i; });
  return last;
}

// New rows past the pre-filled range get the formulas from row 11.
function ensureFormulas_(sheet, row) {
  const width = sheet.getLastColumn();
  const src = sheet.getRange(FIRST_ROW, 1, 1, width).getFormulas()[0];
  const dst = sheet.getRange(row, 1, 1, width).getFormulas()[0];
  src.forEach(function (f, i) {
    if (f && !dst[i]) {
      sheet.getRange(FIRST_ROW, i + 1).copyTo(sheet.getRange(row, i + 1), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
    }
  });
}

function dayNumber_(sheet) {
  const start = sheet.getRange('G5').getValue();
  return start instanceof Date ? Math.floor((new Date() - start) / 86400000) + 1 : '';
}

/* ---------- menu actions ---------- */

function newCampaignTab() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActive();
  const ch = ui.prompt('New campaign', 'Channel, exactly one of:\n' + CHANNELS.join(', '), ui.ButtonSet.OK_CANCEL);
  if (ch.getSelectedButton() !== ui.Button.OK) return;
  const channel = CHANNELS.find(function (c) { return c.toLowerCase() === ch.getResponseText().trim().toLowerCase(); });
  if (!channel) { ui.alert('Use one of: ' + CHANNELS.join(', ')); return; }
  const tpl = ss.getSheetByName('TEMPLATE ' + channel);
  if (!tpl) { ui.alert('Missing tab "TEMPLATE ' + channel + '".'); return; }

  const nm = ui.prompt('New campaign', 'Campaign name (use the exact name from Ads Manager for paid campaigns)', ui.ButtonSet.OK_CANCEL);
  if (nm.getSelectedButton() !== ui.Button.OK) return;
  const name = nm.getResponseText().trim();

  const tabName = (channel + ' - ' + name).slice(0, 95);
  const sheet = tpl.copyTo(ss).setName(tabName);
  sheet.setTabColor('#14B8A6');
  sheet.getRange('A1').setValue(channel + ' audit log: ' + name);
  sheet.getRange('A5').setValue(name);
  sheet.getRange('G5').setValue(new Date());
  if (PAID.indexOf(channel) > -1) {
    sheet.getRange('I5').setValue(Number(ui.prompt('New campaign', 'Daily budget ($)', ui.ButtonSet.OK).getResponseText()) || '');
    sheet.getRange('K5').setValue(Number(ui.prompt('New campaign', 'Target cost per lead or conversion ($)', ui.ButtonSet.OK).getResponseText()) || '');
  }
  const idx = ss.getSheetByName('Campaigns');
  const names = idx.getRange('A5:A34').getValues();
  const free = names.findIndex(function (r) { return r[0] === ''; });
  if (free > -1) {
    idx.getRange(5 + free, 1).setValue(tabName);
    idx.getRange(5 + free, 13).setValue('Live');
  }
  ss.setActiveSheet(sheet);
  ui.alert('Created "' + tabName + '" and added it to Campaigns. Fill the yellow cells in row 5.');
}

function addCheckinRows() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const ui = SpreadsheetApp.getUi();
  if (!channelOf_(sheet)) { ui.alert('Open a campaign tab first.'); return; }
  const last = lastDataRow_(sheet);
  let units = [];
  if (last >= FIRST_ROW && PAID.indexOf(channelOf_(sheet)) > -1) {
    const lastDate = String(sheet.getRange(last, 1).getValue());
    units = sheet.getRange(FIRST_ROW, 1, last - HEADER_ROW, 3).getValues()
      .filter(function (r) { return String(r[0]) === lastDate; })
      .map(function (r) { return r[2]; });
  }
  if (!units.length) {
    units = ui.prompt('Names for the new rows (ad sets, ad groups, posts, emails or texts), comma separated')
      .getResponseText().split(',').map(function (s) { return s.trim(); }).filter(String);
  }
  const day = dayNumber_(sheet);
  units.forEach(function (u, i) {
    const r = last + 1 + i;
    sheet.getRange(r, 1, 1, 4).setValues([[new Date(), day, u, 'Manual']]);
    ensureFormulas_(sheet, r);
  });
  sheet.setActiveRange(sheet.getRange(last + 1, 5));
}

function pullMetaInsights() {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('META_ACCESS_TOKEN');
  const account = props.getProperty('META_AD_ACCOUNT_ID');
  const version = props.getProperty('META_API_VERSION') || 'v26.0';
  const ui = SpreadsheetApp.getUi();
  if (!token || !account) {
    ui.alert('Add META_ACCESS_TOKEN and META_AD_ACCOUNT_ID in Project Settings > Script properties, or ask Claude / ChatGPT to fill this tab through your Meta Ads connector.');
    return;
  }
  const sheet = SpreadsheetApp.getActiveSheet();
  if (channelOf_(sheet) !== 'Meta Ads') { ui.alert('Open a Meta Ads campaign tab first.'); return; }
  const campaign = sheet.getRange('A5').getValue();
  const filtering = JSON.stringify([{ field: 'campaign.name', operator: 'EQUAL', value: campaign }]);
  const url = 'https://graph.facebook.com/' + version + '/act_' + account + '/insights' +
    '?level=adset&date_preset=last_3d' +
    '&fields=adset_name,spend,impressions,reach,inline_link_clicks,actions,video_thruplay_watched_actions' +
    '&filtering=' + encodeURIComponent(filtering) + '&access_token=' + encodeURIComponent(token);
  const body = JSON.parse(UrlFetchApp.fetch(url, { muteHttpExceptions: true }).getContentText());
  if (body.error) { ui.alert('Meta API error: ' + body.error.message); return; }
  if (!body.data || !body.data.length) { ui.alert('No data for "' + campaign + '" in the last 3 days. Check the campaign name in A5.'); return; }

  const sum = function (list, types) {
    return (list || []).filter(function (a) { return !types || types.indexOf(a.action_type) > -1; })
      .reduce(function (s, a) { return s + Number(a.value); }, 0);
  };
  const c = cols_(sheet);
  const day = dayNumber_(sheet);
  let r = lastDataRow_(sheet) + 1;
  body.data.forEach(function (d) {
    sheet.getRange(r, 1, 1, 4).setValues([[new Date(), day, d.adset_name, 'Apps Script']]);
    const put = function (h, v) { if (c[h]) sheet.getRange(r, c[h]).setValue(v); };
    put('Spend ($)', Number(d.spend));
    put('Impressions', Number(d.impressions));
    put('Reach', Number(d.reach));
    put('Link clicks', Number(d.inline_link_clicks || 0));
    put('3-sec video views', sum(d.actions, ['video_view']));
    put('ThruPlays', sum(d.video_thruplay_watched_actions));
    put('Leads', sum(d.actions, ['lead', 'onsite_conversion.lead_grouped']));
    ensureFormulas_(sheet, r);
    r++;
  });
  ui.alert('Added ' + body.data.length + ' ad set rows. Add Booked calls from GHL.');
}

function collect_(levels, days) {
  const cutoff = new Date(Date.now() - days * 86400000);
  const out = [];
  campaignSheets_().forEach(function (s) {
    const c = cols_(s);
    const last = lastDataRow_(s);
    if (last < FIRST_ROW) return;
    const rows = s.getRange(FIRST_ROW, 1, last - HEADER_ROW, s.getLastColumn()).getValues();
    rows.forEach(function (row) {
      const health = row[c['Health'] - 1];
      const status = row[c['Status'] - 1];
      if (levels.indexOf(health) > -1 && status !== 'Done' && status !== 'Skipped' && (!(row[0] instanceof Date) || row[0] >= cutoff)) {
        out.push({ health: health, text: '[' + health.toUpperCase() + '] ' + s.getName() + ' | ' + row[2] + '\n    ' + row[c['Suggested to-do'] - 1] });
      }
    });
  });
  const order = { Urgent: 0, Fix: 1, Watch: 2, Winner: 3 };
  return out.sort(function (a, b) { return order[a.health] - order[b.health]; }).map(function (x) { return x.text; });
}

function recipient_() {
  return setting_('Report email') || Session.getEffectiveUser().getEmail();
}

function emailDigest() {
  const items = collect_(['Urgent', 'Fix', 'Watch', 'Winner'], 7);
  const ss = SpreadsheetApp.getActive();
  const owner = setting_('Agency owner name') || 'there';
  const body = 'Hi ' + owner + ',\n\n' + (items.length
    ? 'Open items from the last 7 days, most urgent first:\n\n' + items.join('\n\n')
    : 'No open flags. Log your next check-in.') + '\n\nSheet: ' + ss.getUrl();
  MailApp.sendEmail(recipient_(), 'Campaign audit: ' + items.length + ' open items', body);
  try { SpreadsheetApp.getUi().alert('Sent to ' + recipient_()); } catch (e) { /* trigger run */ }
}

function urgentAlert() {
  const items = collect_(['Urgent'], 30);
  if (!items.length) return;
  MailApp.sendEmail(recipient_(), 'URGENT: ' + items.length + ' campaign flags need attention',
    items.join('\n\n') + '\n\nSheet: ' + SpreadsheetApp.getActive().getUrl());
}

function setAlerts() {
  clearAlerts();
  const cadence = Number(setting_('Check-in cadence (days)')) || 3;
  ScriptApp.newTrigger('urgentAlert').timeBased().everyDays(1).atHour(9).create();
  ScriptApp.newTrigger('emailDigest').timeBased().everyDays(cadence).atHour(9).create();
  SpreadsheetApp.getUi().alert('Alerts on: urgent flags daily at 9 am, full digest every ' + cadence + ' days.');
}

function clearAlerts() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (['urgentAlert', 'emailDigest'].indexOf(t.getHandlerFunction()) > -1) ScriptApp.deleteTrigger(t);
  });
}
