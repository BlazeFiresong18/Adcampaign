(async () => {
  const base = 'http://localhost:3000';
  try {
    const out = (label, obj) => console.log('==', label, '==\n', JSON.stringify(obj, null, 2));

    const res1 = await fetch(base + '/api/analytics');
    out('analytics_all', await res1.json());

    const res2 = await fetch(base + '/api/campaigns', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'Smoke Campaign', budget: 1000, targetUrl: 'http://example.com' }),
    });
    const created = await res2.json();
    out('created_campaign', created);

    const trackingLink = created.trackingLink;
    out('trackingLink', { trackingLink });

    const code = trackingLink ? trackingLink.split('/track/').pop() : null;
    if (code) {
      const res3 = await fetch(base + '/track/' + code, { method: 'GET', redirect: 'manual' });
      out('track_response', { status: res3.status, location: res3.headers.get('location') });
    } else {
      console.log('No tracking code available from create response.');
    }

    const campaignId = created.campaign && (created.campaign._id || created.campaign.id || created.campaign);
    if (campaignId) {
      const res4 = await fetch(base + '/api/campaigns/' + campaignId + '/conversions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ revenue: 123 }),
      });
      out('conversion_logged', await res4.json());

      const res5 = await fetch(base + '/api/analytics?campaignId=' + campaignId);
      out('analytics_campaign', await res5.json());
    } else {
      console.log('Campaign ID not found; skipping conversion and campaign analytics.');
    }
  } catch (err) {
    console.error('Smoke test error:', err);
    process.exitCode = 2;
  }
})();
