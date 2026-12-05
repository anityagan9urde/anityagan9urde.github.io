export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/track' && request.method === 'POST') {
      let body = {};

      try {
        body = await request.json();
      } catch (e) {
        body = {};
      }

      const visitorId = body.visitorId || null;
      const ip = request.headers.get('CF-Connecting-IP') || null;
      const userAgent = request.headers.get('user-agent') || '';
      const cf = request.cf || {};

      const city = cf.city || null;
      const region = cf.region || null;
      const country = cf.country || null;
      const isInstagram = userAgent.includes('Instagram');
      const timestamp = new Date().toISOString();

      const logEntry = {
        visitorId,
        ip,
        city,
        region,
        country,
        userAgent,
        isInstagram,
        timestamp
      };

      console.log(JSON.stringify(logEntry));

      return new Response(null, { status: 204 });
    }

    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  }
};

