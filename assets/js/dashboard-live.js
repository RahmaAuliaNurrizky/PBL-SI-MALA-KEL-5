(() => {
    const refreshUrl = new URL(window.location.href);
    refreshUrl.searchParams.set('refresh', '1');

    let inFlight = false;
    let timer;
    let stopped = false;

    const previous = new Map();

    async function refresh() {
        clearTimeout(timer);

        if (document.hidden || inFlight || stopped) {
            return;
        }

        inFlight = true;

        let delay = 15000;

        try {
            const response = await fetch(refreshUrl, {
                credentials: 'same-origin',
                cache: 'no-store',
                headers: {
                    Accept: 'application/json'
                },
                signal: AbortSignal.timeout(10000)
            });

            if (response.redirected || response.status === 401) {
                stopped = true;
                return;
            }

            if (!response.ok) {
                throw new Error('Dashboard refresh failed');
            }

            const data = await response.json();

            updateDashboard('dashboard-statistik', data.statistik);
            updateDashboard('dashboard-daftar', data.daftar);

            window.lucide.createIcons();

        } catch {
            delay = 30000;

        } finally {
            inFlight = false;

            if (!document.hidden && !stopped) {
                timer = setTimeout(refresh, delay);
            }
        }
    }

    function updateDashboard(id, html) {
        if (previous.get(id) === html) {
            return;
        }

        const current = document.getElementById(id);
        const template = document.createElement('template');

        template.innerHTML = html.trim();

        const next = template.content.firstElementChild;

        if (current && next?.id === id) {
            current.replaceWith(next);
            previous.set(id, html);
        }
    }

    document.addEventListener('visibilitychange', () => {
        clearTimeout(timer);

        if (!document.hidden) {
            refresh();
        }
    });

    window.addEventListener('focus', refresh);

    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            refresh();
        }
    });

    timer = setTimeout(refresh, 15000);
})();