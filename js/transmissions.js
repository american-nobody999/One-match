
// Author: Leslie Brockman
// Date Modified: 12-18-2026
(() => {
    'use strict';

    const screen = document.querySelector('.tx-screen');
    const keys = document.querySelector('.tx-keys');
    if (!screen || !keys) return;

    const records = new Map();
    for (const article of screen.querySelectorAll(':scope > article')) {
        const match = /^transmission-(\d+)$/.exec(article.id);
        const number = match && Number(match[1]);
        if (!number || records.has(number)) {
            article.hidden = true;
            article.removeAttribute('id');
            continue;
        }
        records.set(number, article);
    }
    if (!records.size) return;

    const numbers = [...records.keys()].sort((a, b) => b - a);
    const buttons = numbers.map((number, index) => {
        const article = records.get(number);
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-controls', article.id);
        button.textContent = '#' + String(number).padStart(3, '0');
        const date = article.querySelector('time[datetime]');
        if (date) {
            const stamp = document.createElement('time');
            stamp.dateTime = date.dateTime;
            stamp.textContent = date.dateTime;
            button.append(stamp);
        }
        button.addEventListener('click', () => select(index));
        button.addEventListener('keydown', event => {
            let next;
            switch (event.key) {
                case 'ArrowUp':
                case 'ArrowLeft': next = index - 1; break;
                case 'ArrowDown':
                case 'ArrowRight': next = index + 1; break;
                case 'Home': next = 0; break;
                case 'End': next = numbers.length - 1; break;
                default: return;
            }
            event.preventDefault();
            next = (next + numbers.length) % numbers.length;
            select(next);
            buttons[next].focus();
        });
        return button;
    });

    function select(index) {
        buttons.forEach((button, i) => {
            const active = i === index;
            button.setAttribute('aria-pressed', String(active));
            button.tabIndex = active ? 0 : -1;
            records.get(numbers[i]).hidden = !active;
        });
        screen.scrollTop = 0;
    }

    keys.replaceChildren(...buttons);
    select(0);
    keys.parentElement.hidden = false;
})();
