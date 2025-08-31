   let plants = JSON.parse(localStorage.getItem('plantMoods')) || {};
    let labels = JSON.parse(localStorage.getItem('customLabels')) || [];
    let currentPlant = null;

    function savePlants() {
      localStorage.setItem('plantMoods', JSON.stringify(plants));
    }

    function saveLabels() {
      localStorage.setItem('customLabels', JSON.stringify(labels));
    }

    function updateSelector() {
      const selector = document.getElementById('plantSelector');
      selector.innerHTML = '';
      Object.keys(plants).forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.text = name;
        selector.appendChild(option);
      });
    }

    function addPlant() {
      const name = document.getElementById('plantName').value.trim();
      if (!name || plants[name]) return;
      plants[name] = [];
      savePlants();
      updateSelector();
      document.getElementById('plantSelector').value = name;
      loadPlant();
    }

    function loadPlant() {
      currentPlant = document.getElementById('plantSelector').value;
      renderLog();
    }

    function logMood(label) {
      if (!currentPlant) return;
      const timestamp = new Date().toLocaleString();
      plants[currentPlant].unshift({ mood: label.name, timestamp });
      savePlants();
      renderLog();
    }

    function renderLog() {
      const log = document.getElementById('moodLog');
      log.innerHTML = `<h2>${currentPlant} Mood Log</h2>`;
      plants[currentPlant].forEach(entry => {
        const div = document.createElement('div');
        div.className = 'log-entry';
        div.innerText = `${entry.timestamp}: ${entry.mood}`;
        log.appendChild(div);
      });
    }

    function clearHistory() {
      if (!currentPlant) return;
      plants[currentPlant] = [];
      savePlants();
      renderLog();
    }

    function deletePlant() {
      if (!currentPlant) return;
      delete plants[currentPlant];
      savePlants();
      updateSelector();
      currentPlant = null;
      document.getElementById('moodLog').innerHTML = '';
    }

    function addLabel() {
      const name = document.getElementById('labelName').value.trim();
      if (!name || labels.find(l => l.name === name)) return;
      labels.push({ name });
      saveLabels();
      renderLabels();
      document.getElementById('labelName').value = '';
    }

    function renderLabels() {
      const buttons = document.getElementById('labelButtons');
      const list = document.getElementById('labelList');
      buttons.innerHTML = '';
      list.innerHTML = '<h3>Custom Labels</h3>';

      labels.forEach((label, index) => {
        const btn = document.createElement('button');
        btn.className = 'label-btn';
        btn.innerText = label.name;
        btn.onclick = () => logMood(label);
        buttons.appendChild(btn);

        const item = document.createElement('div');
        item.className = 'label-item';

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.value = label.name;
        nameInput.style.fontWeight = 'bold';
        nameInput.onblur = () => {
          if (!nameInput.value.trim()) return;
          label.name = nameInput.value.trim();
          saveLabels();
          renderLabels();
        };

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.innerText = 'X';
        delBtn.onclick = () => {
          labels.splice(index, 1);
          saveLabels();
          renderLabels();
        };

        item.appendChild(nameInput);
        item.appendChild(delBtn);
        list.appendChild(item);
      });
    }

    updateSelector();
    renderLabels();
    if (document.getElementById('plantSelector').value) {
      loadPlant();
    }