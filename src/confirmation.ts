const originalFetch = window.fetch;

window.fetch = async (...args)=> {
    const response = await originalFetch(...args);
    if (!response.url.includes("www.pathofexile.com/trade")) {
        return response;
    }

    const json = await response.json();
    return new Response(JSON.stringify({ ...json, continue: 'true' }), {
        headers: response.headers,
        status: response.status,
        statusText: response.statusText,
    });
};