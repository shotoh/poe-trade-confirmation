const originalOpen = window.XMLHttpRequest.prototype.open;
const originalSend = window.XMLHttpRequest.prototype.send;

interface XMLHttpRequest {
    _intercept?: boolean;
}

window.XMLHttpRequest.prototype.open = function(method: string, url: string | URL, async?: boolean, user?: string, pass?: string) {
    if (method === "POST" && url.toString().includes("/api/trade/whisper")) {
        this._intercept = true;
    }
    return originalOpen.call(this, method, url, async ?? true, user, pass);
}

window.XMLHttpRequest.prototype.send = function(body?) {
    if (this._intercept && typeof body === "string") {
        try {
            const json = JSON.parse(body);
            json.continue = true;
            body = JSON.stringify(json);
        } catch (ignored) {}
    }
    return originalSend.call(this, body);
}