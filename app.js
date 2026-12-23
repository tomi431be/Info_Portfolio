let index = 0, score = 0, locked = false;

const game = document.getElementById('game'),
      progress = document.getElementById('progress');

function button(label, fn, cls = '') {
    const b = document.createElement('button');
    b.textContent = label;
    b.className = cls;
    b.onclick = fn;
    game.append(b);
    return b;
}

function show() {
    locked = false;
    game.replaceChildren();

    if (index >= questions.length) {
        progress.textContent = 'Quiz terminé !';

        const h = document.createElement('h2');
        h.textContent = `Score : ${score}/${questions.length}`;
        game.append(h);

        const p = document.createElement('p');
        p.textContent = `${Math.round(score / questions.length * 100)} % de réussite`;
        game.append(p);

        button('Recommencer', () => {
            index = 0;
            score = 0;
            show();
        }, 'next');

        return;
    }

    const q = questions[index];

    progress.textContent = `Question ${index + 1}/${questions.length} • Score : ${score}`;

    const h = document.createElement('h2');
    h.textContent = q.q;
    game.append(h);

    const f = document.createElement('p');
    f.id = 'feedback';

    const buttons = [];

    q.a.forEach((a, i) => {
        buttons.push(button(a, () => {
            if (locked) return;

            locked = true;

            buttons.forEach(b => b.disabled = true);
            buttons[q.c].classList.add('correct');

            if (i === q.c) {
                score++;
                f.textContent = 'Bonne réponse ! ' + q.e;
            } else {
                buttons[i].classList.add('wrong');
                f.textContent = 'Mauvaise réponse. ' + q.e;
            }

            progress.textContent = `Question ${index + 1}/${questions.length} • Score : ${score}`;

            button('Question suivante →', () => {
                index++;
                show();
            }, 'next');
        }));
    });

    game.append(f);
}

show();
