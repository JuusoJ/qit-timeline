const timelineEvents = document.getElementById('timelineEvents');
const timelineStage = document.getElementById('timelineStage');
const timelineScroll = document.getElementById('timelineScroll');
const timelineEras = document.getElementById('timelineEras');
const timelineSegments = document.getElementById('timelineSegments');
const timelineSeparators = document.getElementById('timelineSeparators');
const template = document.getElementById('eventTemplate');
const scrollLeftBtn = document.getElementById('scrollLeft');
const scrollRightBtn = document.getElementById('scrollRight');

const ERA_META = {
  'Classical Foundations & Early Computing': {
    className: 'era-1',
    fullTitle: 'Classical (Pre-Quantum) Foundations & Early Computing (Before 1900s)',
    chip: 'Era I',
    subtitle: 'Foundations of calculation, logic, programmable machines, and the conceptual roots of quantum theory.'
  },
  'Early Quantum Mechanics & Theoretical Computing': {
    className: 'era-2',
    fullTitle: 'Early Quantum Mechanics & Theoretical Computing (1900-1930s)',
    chip: 'Era II',
    subtitle: 'Birth of quantum mechanics, formal theory, entanglement, and computational abstraction.'
  },
  'Digital Computers & Early Quantum Applications': {
    className: 'era-3',
    fullTitle: 'Rise of Digital Computers & First Quantum Theoretical Applications (1940s-1980s)',
    chip: 'Era III',
    subtitle: 'Digital hardware, semiconductors, quantum optics, and the first explicit models of quantum computation.'
  },
  'Internet Age & Early Quantum Computing': {
    className: 'era-4',
    fullTitle: 'The Internet Age & Early Quantum Computing (1990s-2010s)',
    chip: 'Era IV',
    subtitle: 'Algorithms, teleportation, early qubits, and the first experimental and commercial systems.'
  },
  /*
  'The Modern Quantum Revolution': {
    className: 'era-5',
    fullTitle: 'The Modern Quantum Revolution (2010s-Present)',
    chip: 'Era V',
    subtitle: 'Cloud quantum access, quantum communication, quantum advantage claims, and logical-qubit progress.'
  },*/
  'Contemporary Quantum Technologies': {
    className: 'era-5',
    fullTitle: 'Contemporary Quantum Technologies (2010s-Present)',
    chip: 'Era V',
    subtitle: 'Cloud quantum access, quantum communication, quantum advantage claims, and logical-qubit progress.'
  },
  'The Future of Quantum Information Technology': {
    className: 'era-6',
    fullTitle: 'The Future of Quantum Information Technology (Beyond 2025)',
    chip: 'Era VI',
    subtitle: 'Fault tolerance, scalable processors, post-quantum cryptography, and the quantum internet.'
  }
};

/*fetch('./data/timeline.csv') */
fetch('./data/timeline_with_academic_sources.csv')
  .then((response) => {
    if (!response.ok) {
      throw new Error('Failed to load timeline CSV');
    }
    return response.text();
  })
  .then((csvText) => {
    const rows = parseCSV(csvText);
    console.log('FIRST ROW:', rows[0]);
    console.log('ROW KEYS:', Object.keys(rows[0] || {}));
    console.log('FIRST WIKIPEDIA FIELD:', rows[0]?.wikipedia_url);
    console.log('FIRST RAW CSV HEADER LINE:', csvText.split(/\r?\n/)[0]);
    renderTimeline(rows);
  })
  .catch((error) => {
    console.error(error);
    timelineEvents.innerHTML = '<p>Could not load timeline data.</p>';
  });

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = splitCSVLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = splitCSVLine(line);
    const row = {};

    headers.forEach((header, index) => {
      row[header] = values[index] ?? '';
    });

    row.sort_order = Number(row.sort_order || 0);
    row.start_year = Number(row.start_year || 0);
    row.end_year = row.end_year ? Number(row.end_year) : '';
    return row;
  });
}

function splitCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current);
  return result;
}

function renderTimeline(items) {
  const sorted = [...items].sort((a, b) => a.sort_order - b.sort_order);

  const leftPadding = 140;
  const gap = 250;
  const topY = -8;
  const bottomY = 415;
  const stageWidth = leftPadding * 2 + Math.max(0, sorted.length - 1) * gap + 320;

  timelineStage.style.width = `${stageWidth}px`;
  timelineEvents.innerHTML = '';
  timelineEras.innerHTML = '';

  sorted.forEach((item, index) => {
    const clone = template.content.firstElementChild.cloneNode(true);
    const x = leftPadding + index * gap;
    const position = item.position === 'bottom' ? 'bottom' : 'top';
    const y = position === 'top' ? topY : bottomY;

    const eraMeta = ERA_META[item.era] || {
      className: 'era-1',
      fullTitle: item.era,
      chip: 'Era',
      subtitle: ''
    };

    const eraClass = eraMeta.className;

    clone.classList.add(position);
    clone.style.left = `${x}px`;
    clone.style.top = `${y}px`;

    clone.querySelector('.event-date').textContent = item.date_display;
    clone.querySelector('.event-title').textContent = item.title;
    clone.querySelector('.event-description').textContent = item.description;
    clone.querySelector('.event-era').textContent = eraMeta.fullTitle;

    const readMoreLink = clone.querySelector('.event-read-more');
    const wikipediaLink = clone.querySelector('.event-wikipedia');
    const linksWrap = clone.querySelector('.event-links');

    const academicUrl = item.academic_source_url?.trim();
    const wikipediaUrl = item.wikipedia_url?.trim();

    let hasAnyLink = false;

    if (readMoreLink) {
      if (academicUrl) {
        readMoreLink.href = academicUrl;
        readMoreLink.style.display = 'inline-flex';
        hasAnyLink = true;
      } else {
        readMoreLink.remove();
      }
    }

    if (wikipediaLink) {
      if (wikipediaUrl) {
        wikipediaLink.href = wikipediaUrl;
        wikipediaLink.style.display = 'inline-flex';
        hasAnyLink = true;
      } else {
        wikipediaLink.remove();
      }
    }

    if (!hasAnyLink && linksWrap) {
      linksWrap.remove();
    }

    /*
    const readMoreLink = clone.querySelector('.event-read-more');

    if (readMoreLink) {
      if (item.wikipedia_url && item.wikipedia_url.trim() !== '') {
        readMoreLink.href = item.wikipedia_url.trim();
        readMoreLink.style.display = 'inline-flex';
      } else {
        readMoreLink.remove();
      }
    }
    */
    clone.querySelector('.event-date').classList.add(eraClass);
    clone.querySelector('.event-marker').classList.add(eraClass);

    timelineEvents.appendChild(clone);
  });

  renderEraSegments(sorted, leftPadding, gap);
  renderEraLabels(sorted, leftPadding, gap);
}

function renderEraSegments(items, leftPadding, gap) {
  const grouped = new Map();

  items.forEach((item, index) => {
    if (!grouped.has(item.era)) {
      grouped.set(item.era, []);
    }
    grouped.get(item.era).push(index);
  });

  timelineSegments.innerHTML = '';

  for (const [eraName, indexes] of grouped.entries()) {
    const eraMeta = ERA_META[eraName] || {
      className: 'era-1',
      fullTitle: eraName
    };

    const firstX = leftPadding + indexes[0] * gap;
    const lastX = leftPadding + indexes[indexes.length - 1] * gap;

    const segment = document.createElement('div');
    segment.className = `timeline-segment ${eraMeta.className}`;

    const startX = firstX;
    const endX = lastX + gap * 0.72;

    segment.style.left = `${startX}px`;
    segment.style.width = `${Math.max(80, endX - startX)}px`;

    timelineSegments.appendChild(segment);
  }
}

function renderEraLabels(items, leftPadding, gap) {
  const grouped = new Map();

  items.forEach((item, index) => {
    if (!grouped.has(item.era)) {
      grouped.set(item.era, []);
    }
    grouped.get(item.era).push(index);
  });

  timelineEras.innerHTML = '';
  timelineSeparators.innerHTML = '';

  const eraEntries = [...grouped.entries()];

  eraEntries.forEach(([eraName, indexes], eraIndex) => {
    const eraMeta = ERA_META[eraName] || {
      className: 'era-1',
      fullTitle: eraName,
      chip: 'Era',
      subtitle: ''
    };

    const firstX = leftPadding + indexes[0] * gap;

    const label = document.createElement('div');
    label.className = 'timeline-era-label';
    label.style.left = `${firstX}px`;
    label.innerHTML = `<h2 class="timeline-era-title">${eraMeta.fullTitle}</h2>`;

    timelineEras.appendChild(label);

    if (eraIndex > 0) {
      const separator = document.createElement('div');
      separator.className = 'timeline-separator';
      separator.style.left = `${firstX - gap * 0.18}px`;
      timelineSeparators.appendChild(separator);
    }
  });
}

function scrollTimeline(direction) {
  timelineScroll.scrollBy({
    left: direction * 500,
    behavior: 'smooth'
  });
}

if (scrollLeftBtn) {
  scrollLeftBtn.addEventListener('click', () => scrollTimeline(-1));
}

if (scrollRightBtn) {
  scrollRightBtn.addEventListener('click', () => scrollTimeline(1));
}