/* Dedicated loader for the editable MIDREX shaft-furnace SVG. */
(function () {
    'use strict';

    const scriptUrl = document.currentScript && document.currentScript.src
        ? document.currentScript.src
        : new URL('shaft-furnace.js', document.baseURI).href;

    async function loadGraphic() {
        const svgUrl = new URL('shaft-furnace.svg', scriptUrl);
        const response = await fetch(svgUrl.href, { credentials: 'same-origin' });
        if (!response.ok) {
            throw new Error('SVG request failed with HTTP ' + response.status);
        }

        const markup = await response.text();
        const parsed = new DOMParser().parseFromString(markup, 'image/svg+xml');
        if (parsed.querySelector('parsererror')) {
            throw new Error('The shaft-furnace SVG is not valid XML.');
        }

        const svg = parsed.documentElement;
        if (!svg || svg.localName !== 'svg') {
            throw new Error('The shaft-furnace file does not contain an SVG root element.');
        }

        return document.importNode(svg, true);
    }

    window.ShaftFurnace = Object.freeze({ loadGraphic });
})();
