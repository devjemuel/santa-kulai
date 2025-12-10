const dataList = [
    {
        name: 'Leofer Dela Cruz',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3eW12a2JoYTdqeHQ5MTdzb3F2a3Z6NGoycGE4d2N1ZnB6Zm9uNTY1biZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Fy8md4ubM7vVSjJ1SA/giphy.gif',
        type: 2,
        tags: 'leofer, delacruz, cruz, leo'
    },
    {
        name: 'Charlene Duenas',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM29zdGJmeXhrbmdsa2VqejhkcmlueGQxYWJuYXUxdXV1dnZzeGdiMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/NvO2pNiC0lgafUOYu3/giphy.gif',
        type: 1,
        tags: 'charlene, cha, duenas',
    },
    {
        name: 'Jemuel Acuna',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3b2cxdGg2OGxrOWN6bDJ3Y2RnbHZ5bTgxMmI1ZWNjZXAxYmt3d2RqdiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/8m4R4pvViWtRzbloJ1/giphy.gif',
        type: 2,
        tags: 'jem, jemuel, acuna',
    },
    {
        name: 'Kulai Pineda',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3enlyMmk3cTAxOTQwdnNxNGFzZjh0dDR5c2FpdXoyenk4bDF0MnIyeSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l41lVsYDBC0UVQJCE/giphy.gif',
        type: 2,
        tags: 'kulai, gab, gabriel, pineda',
    },

    // NICE -------------------

    {
        name: 'Elias',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3eW42ZWVnN255NnRrNzFpZ2UxdTZzbTBvbWc5ZnE3c2c3eHc4bTh3ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Xw6yFn7frR3Y4/giphy.gif',
        type: 1,
        tags: 'elias',
    },
    {
        name: 'Katie',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3c3cyemxibXNlenRzdGFqNDVkZmVubjg3aWJvamE5N3p1dDBpMDM3bCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/6zI0KUEik37Jm/giphy.gif',
        type: 1,
        tags: 'katie',
    },
    {
        name: 'Elyanna Fiia',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3duNHg5ZHljcmgwYWV2aGd3cXZrZTFoc3B6eXZ1cDB3OWcwYW83cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QxSSrQxSKaFECD7ywx/giphy.gif',
        type: 1,
        tags: 'ely, elyanna, fiia, fia',
    },

    // NAUGHTY -----------------
    {
        name: 'Story',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aHc5ZTUzOTNmcG51dTAzdXpwOHBxMzFocXo4eWVzemIyMHlzNDMyNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/8pMS5BXOUVZyo/giphy.gif',
        type: 2,
        tags: 'story, storya',
    },
    {
        name: 'Chance',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3b25uMzk2ZXYweG5oYzdwNXpmY2x2bmR5NGZxOHppd2w2Y29hNDJncSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/L0mL3oDfLol2z6KcmR/giphy.gif',
        type: 2,
        tags: 'chance',
    },
    {
        name: 'Annika',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJ0Z2JrcjVobmsya2h5d3R2NHJzNGt2OWZpank1enVpb2c1YzM4ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/SWoXEoE1lA0uSQcF1h/giphy.gif',
        type: 2,
        tags: 'annika, ann, ica, ika',
    },
    {
        name: 'Weston',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJ0Z2JrcjVobmsya2h5d3R2NHJzNGt2OWZpank1enVpb2c1YzM4ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gj0QdZ9FgqGhOBNlFS/giphy.gif',
        type: 2,
        tags: 'weston',
    },
    {
        name: 'Thomas',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJ0Z2JrcjVobmsya2h5d3R2NHJzNGt2OWZpank1enVpb2c1YzM4ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LLHkw7UnvY3Kw/giphy.gif',
        type: 2,
        tags: 'thomas',
    },
    {
        name: 'Kidlat',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTk2MzZnZnhqd2tya2N0YmUwc2JyMjhpeXl3dTI5NW1nMGk4aHUzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1AjUYHTwbRYzVHQM3x/giphy.gif',
        type: 2,
        tags: 'kidlat',
    },
    {
        name: 'Liam',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzFsMGFidnkya2N0aWJ0Y3JlOXdiOHpib3E1enl4cXJhcTVqbmpkYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7qE2VAxuXWeyvJIY/giphy.gif',
        type: 2,
        tags: 'liam',
    },
    {
        name: 'Klendrea',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aWZ4aW5sZzhqdWFvdWRiOThoMDQzYm9hYmxoNzMzajlxZHI5YzZnaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xTiN0CNHgoRf1Ha7CM/giphy.gif',
        type: 2,
        tags: 'klendrea, km',
    },
    {
        name: 'Mase',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bjB0eDl1eWlhbW14M3RxZ3M3aWg4OWcwazlhMjAyaTY1dnJjOTloaSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Vad3twNgoVnI4/giphy.gif',
        type: 2,
        tags: 'mase',
    },
    {
        name: 'Eliana',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGFva212MGU2eTFwY3MxdHdpZGpucWYza215eWxwcHU4dnN1OGNoZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l4FGr3nzq5u0m02vm/giphy.gif',
        type: 2,
        tags: 'eliana',
    },
    {
        name: 'Leonne',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aWZnaWxtYWNvNGd5bmVtdndhMHE5NnFzaTgwOW9wc2xidzRqZDR5aSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3rgXByB0tbT7oXK7Xq/giphy.gif',
        type: 2,
        tags: 'leonne, leonne',
    },
    {
        name: 'Nana',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGFva212MGU2eTFwY3MxdHdpZGpucWYza215eWxwcHU4dnN1OGNoZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1nfwnYf5Uz7hzhYof8/giphy.gif',
        type: 2,
        tags: 'nana',
    },
    {
        name: 'Max',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dGs5bDZhZDcyaDMyMDVpMWZiY3B0Z20wMDlyNWVvaHNwYzgxMDltdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/t3sZxY5zS5B0z5zMIz/giphy.gif',
        type: 2,
        tags: 'max',
    },
    {
        name: 'Tobias',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NXkzcW1sOWVkN2RzbTA3NG5idTc1bHo4enBlNGx5YWo0eG5wdmtnaSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2fbgqwZL9YSJO/giphy.gif',
        type: 2,
        tags: 'tobias, toby',
    },
    {
        name: 'Yael Zane',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cnpraTV2ZDAzYXdyeDQ3b2dlNXphNHh4cG1pOWdpcjhnanQzYzhkeiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/7mlqZloSBpvAVwRjJC/giphy.gif',
        type: 2,
        tags: 'yael, zane',
    },
    {
        name: 'Kelsey',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dmNybmViMjlnc3F0MnY4YzF5bzlmOTgzY3pkNGxsc2dkd3BtYTdlYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/CNvOjgJP7BNnANJ8J2/giphy.gif',
        type: 2,
        tags: 'kelsey',
    },
    {
        name: 'Adam',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXZscnJneTJnZ2E0dWJqcXRieG9wdjVjdnIzdWlkamc0a3BkN3J0NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/cRghuMi5yzsF7hkV70/giphy.gif',
        type: 2,
        tags: 'adam',
    },
    {
        name: 'Andrei',
        photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGFtZ3R1eWluZGRjaWVuYWxqbnlzNjg5MnNucWJmYnQzMjE1Zng5ZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/10AmJ6TIlbYxAk/giphy.gif',
        type: 2,
        tags: 'andrei',
    },
    {
        name: 'Kelly',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NGJ5M2Vja3pmdXI0a21mcGg2ZDdpZWQ0a3NtNmM0aWNsdmxyaWd3dSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/87gGqpYVJNmcuKiKTl/giphy.gif',
        type: 2,
        tags: 'kelly',
    },
    {
        name: 'Chloe',
        photo: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3N3oza3VrOWVoN3Rud2xseW1uZnkyb2luemFzMmpzcmF4d29jMmFreiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QBG6yqrb6xWnPDz8AE/giphy.gif',
        type: 2,
        tags: 'chloe, chloe mariz',
    },

];

const notFoundLinks = [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHlwN3d1Yno0bjNiYWdiYjl1NXVyeTlvZGltMDY1Y2NhYWF3d2h1eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/u3gf4Punya5uj8lFmB/giphy.gif',
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTAxcHRqbDNzNTE4Y2xlYzl5b3U1eG85cTB4c2RzdzZlcGdmcmhyOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/CoND5j6Bn1QZUgm1xX/giphy.gif',
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHBoODJ2cTVpNmgyYjZtOTZ0MHA2OTBjMHJ1NmRsYXFsMm83MXFsbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RsWLR0UrPYe9koaNDj/giphy.gif',
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnMzYWFhYXowZXAybnRzZ2NqeWRxNDJ4M2Y1OWs0d2lid3h0MWt4bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ahZZZZFGLGhvq/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXR2bjNqamxwZmU3MG5rbWJncHdsYWlxa2p3OW1ldTJnYjU2eXNqYiZlcD12MV9naWZzX3RyZW5kaW5nJmN0PWc/iSQPBkSVMZuhTceHtO/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXBhY2NxYzBoZ3o1cTZkZnZ2dGJ6aGJsZWFzY244bXNrZ2c4cjFhayZlcD12MV9naWZzX3RyZW5kaW5nJmN0PWc/g8CbAQWQI1Frq/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTF4YTRnOHRhejgwcmMzZmpodTFnYnJhNW1qbGsyMGFzNTdyYjVsdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aFTt8wvDtqKCQ/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cWNiYjQ4NmI2NW5xNzZqZHI0NHBwOHZocmFlcms2MW54ZzRibWlqYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/e7CD41ekE5ZUSgTnkn/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZDZjMGNydWxlcXR4YXB6NWd0bXhtcndhc3VlZnVpczkzYTg5MmNpbCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2gG2xiMTtFwsg/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dHdzeWplNzViYmtubzYyeGU0OGMxZTl5ZXFvOGk1anR5bzNjaDBrMyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/xL7PDV9frcudO/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y3ZobDU4ZndyZGMzdzM4eWRpOTl6YjVza2w0bW4weXl2bTU1OHA1ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/K72cKlnwNPUHvXxoNt/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y3ZobDU4ZndyZGMzdzM4eWRpOTl6YjVza2w0bW4weXl2bTU1OHA1ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/AsKkJB6JbFGiQ/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bmR6YjdtdzY0cXB4OHh0aDhtc2Jia2YwMnh1anFlb21peWZ1Z2szYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/31wVvW0sOur7O/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHY2azl0bGt0end5ejF5Ym4zbnNsdWFiamExbXphZTA4NGpsNm40MSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MvZJtkjJN81Cgx2X9F/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHY2azl0bGt0end5ejF5Ym4zbnNsdWFiamExbXphZTA4NGpsNm40MSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/q1F1CbIYpNyJ8sPrwx/giphy.gif'
];

const niceMessages = [
  "Santa approves! 🎅",
  "You've been wonderful this year!",
  "An angel among us! ✨",
  "Pure holiday magic!",
  "On Santa's VIP list!",
];

const naughtyMessages = [
  "Uh oh… coal incoming! 🪨",
  "Someone's been mischievous!",
  "The naughty meter is off the charts!",
  "Better luck next year!",
  "Santa saw everything! 👀",
];

const niceEmojis = ['👼', '✨', '🎁', '✨', '👼'];
const naughtyEmojis = ['😈', '🔥', '🪨', '🔥', '😈'];

let eventTimer = null;

// Generate snowflakes
function createSnowfall() {
  const snowfallContainer = document.getElementById('snowfall');
  const snowflakeCount = 50;

  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.fontSize = `${Math.random() * 8 + 4}px`;
    snowflake.style.animationDuration = `${Math.random() * 10 + 8}s`;
    snowflake.style.animationDelay = `${Math.random() * 10}s`;
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;
    snowfallContainer.appendChild(snowflake);
  }
}

function getRandomMessage(type) {
  const messages = type === 1 ? niceMessages : naughtyMessages;
  return messages[Math.floor(Math.random() * messages.length)];
}

function fadeIn(elementId, duration) {
    const element = document.getElementById(elementId);
    let opacity = 0;
    const interval = 10; // Milliseconds per step
    const steps = duration / interval;
    const opacityIncrement = 1 / steps;

    element.style.opacity = 0; // Ensure initial state is hidden
    // element.style.display = 'block'; // Make sure element is visible

    const fadeInterval = setInterval(() => {
        if (opacity < 1) {
            opacity += opacityIncrement;
            element.style.opacity = opacity;
        } else {
            clearInterval(fadeInterval);
            element.style.opacity = 1; // Ensure final state is fully opaque
        }
    }, interval);
}


function search()
{
    clearTimeout(eventTimer);

    eventTimer = setTimeout(() =>
    {
        let keyword = document.getElementById('searchInput').value;
            keyword = keyword.trim();
            keyword = keyword.toLowerCase();
        
        let selected = dataList.find(row => row.tags.toLowerCase().includes(keyword));

        if (selected)
        {
            toggleContainer('result');

            let resultPhotoContainer = document.getElementById('resultPhotoContainer');
                addClass(resultPhotoContainer, selected.type);
                fadeIn('resultPhotoContainer', 1000);

            let resultPhoto = document.getElementById('resultPhoto');
                resultPhoto.src = selected.photo;

            let resultOverlay = document.getElementById('resultOverlay');
                addClass(resultOverlay, selected.type);

            let resultName = document.getElementById('resultName');
                resultName.innerText = selected.name;
                addClass(resultName, selected.type);

            let resultStatus = document.getElementById('resultStatus');
                resultStatus.innerText = selected.type == 1 ? `🌟 NICE LIST 🌟`: `🔥 NAUGHTY LIST 🔥`;
                addClass(resultStatus, selected.type);

            let resultMessage = document.getElementById('resultMessage');
                resultMessage.innerText = getRandomMessage(selected.type);

            let resultEmojis = document.getElementById('resultEmojis');
                resultEmojis.innerHTML = selected.type == 1
                    ? niceEmojis.map((emoji, index) => 
                        `<span style="animation-delay: ${index * 0.2}s">${emoji}</span>`
                     ).join('')
                    : naughtyEmojis.map((emoji, index) => 
                        `<span style="animation-delay: ${index * 0.2}s">${emoji}</span>`
                     ).join('');
        }
        else
        {
            toggleContainer('notFound');

            fadeIn('notFoundContainer', 1000);

            let notFoundImg = document.getElementById('notFoundImg');
                notFoundImg.src = notFoundLinks[Math.floor(Math.random() * 14)];

            let searchKeyword = document.getElementById('searchKeyword');
                searchKeyword.innerText = document.getElementById('searchInput').value;
        }
        
        window.scrollTo({
            top: 380,
            left: 0,
            behavior: "smooth",
        });
        
        
    }, 750);
}

function toggleContainer(name)
{
    let resultContainer = document.getElementById('resultContainer');
    let notFoundContainer = document.getElementById('notFoundContainer');

    if (name == 'result')
    {
        resultContainer.classList.remove('hidden');
        notFoundContainer.classList.add('hidden');
    }

    else
    {
        notFoundContainer.classList.remove('hidden');
        resultContainer.classList.add('hidden');
    }
}

function addClass(element, type)
{
    if (type == 1) // `nice` class name
    {
        element.classList.remove('naughty');
    }
    else
    {
        element.classList.remove('nice');
    }

    element.classList.add(type == 1 ? 'nice': 'naughty');
}




document.addEventListener('DOMContentLoaded', () => {
  createSnowfall();
});
