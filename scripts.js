/**
 * PALENWAND CALCULATOR
 * Ontwikkeld voor Adequat
 * 
 * Deze applicatie berekent de benodigde palen voor een houten palenwand
 * op basis van gebruikersinvoer zoals lengte, houtsoort, diameter en hoogte.
 */

// Productspecificaties: beschikbare hoogtes per houtsoort en diameter
const woodProducts = {
    "kastanje": {
      "4/6": [200, 250, 300, 400],
      "7/9": [100, 120, 150, 175, 200, 250, 300, 350, 400, 500, 600],
      "10/12": [120, 150, 175, 200, 250, 300, 350, 400, 500, 600, 900],
      "13/16": [150, 175, 200, 250, 300, 350, 400, 500, 600]
    },
    "robinia": {
      "6/8": [160, 180, 200, 250],
      "8/10": [160, 180, 200, 250, 300],
      "10/12": [160, 180, 200, 250, 300, 350, 400],
      "12/14": [160, 180, 200, 250, 300, 350, 400, 500, 600],
      "16/18": [400, 500, 600]
    }
  };
  
  // Prijzen per houtsoort, diameter en hoogte (in euros)
  const productPricing = {
    "kastanje": {
      "4/6": { 200: 7.90, 250: 9.50, 300: 13.00, 400: 17.50 },
      "7/9": {100: 5.95, 120: 6.10, 150: 7.90, 175: 10.15, 200: 11.00, 250: 13.50, 300: 17.00, 350: 26.00, 400: 33.00, 500: 40.00, 600: 55.00 },
      "10/12": { 120: 8.75, 150: 9.80, 175: 11.00, 200: 12.10, 250: 19.00, 300: 22.20, 350: 37.50, 400: 55.00, 500: 67.00, 600: 82.00, 900: 190.00 },
      "13/16": { 150: 20.00, 175: 23.00, 200: 26.00, 250: 32.00, 300: 40.00, 350: 53.00, 400: 83.00, 500: 111.00, 600: 128.00 }
    },
    "robinia": {
      "6/8": { 160: 6.70, 180: 7.60, 200: 8.50, 250: 10.30 },
      "8/10": { 160: 8.50, 180: 9.70, 200: 10.90, 250: 16.95, 300: 21.00 },
      "10/12": { 160: 13.30, 180: 13.90, 200: 16.90, 250: 25.40, 300: 32.60, 350: 36.80, 400: 61.00 },
      "12/14": { 160: 20.00, 180: 22.50, 200: 25.00, 250: 32.30, 300: 47.50, 350: 74.00, 400: 92.30, 500: 104.00, 600: 116.60 },
      "16/18": { 400: 167.00, 500: 182.00, 600: 195.00 }
    }
  };
  
  // Winkelwagen voor opgeslagen configuraties
  let shoppingCart = [];
  
  // Input validation for number fields
  const inputs = document.querySelectorAll('.js-input-absint');
  inputs.forEach(function(input) {
    input.addEventListener('keydown', function(e) {
      const allowedKeys = /^[.,0-9]$/.test(e.key) || 
                          ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Tab'].includes(e.key);
      if (!allowedKeys) {
        e.preventDefault();
      }
    });
  
    input.addEventListener('paste', function(e) {
      const pastedData = (e.clipboardData || window.clipboardData).getData('text');
      if (!/^\d+$/.test(pastedData)) {
        e.preventDefault();
      }
    });
  });
  
  const poleToggle = document.getElementById('pole_spacing_toggle');
  const spacingInput = document.getElementById('js_spacing_input');
  poleToggle.addEventListener('change', () => {
    spacingInput.classList.toggle('hidden', !poleToggle.checked);
  });

  document.addEventListener('DOMContentLoaded', () => {
    // Winkelwagen initialiseren
    setupShoppingCart();

    // Diameter opties updaten en event listeners instellen
    updateDiameterOptions();
    setupInputListeners();
    
    /**
     * Diameter opties bijwerken op basis van geselecteerde houtsoort
     * Genereert dynamisch de juiste diameter opties voor kastanje of robinia
     */
    function updateDiameterOptions() {
      const woodType = document.querySelector('input[name="woodType"]:checked')?.value || "kastanje";
      const diameterContainer = document.querySelector('.calc_choices:nth-of-type(3)');
      
      // Bestaande opties wissen
      diameterContainer.innerHTML = '';
      
      // Diameters voor geselecteerde houtsoort definiëren
      const diameters = woodType === "kastanje" 
        ? [
            { id: "4/6", label: "Ø4/6 cm", value: "4/6" },
            { id: "7/9", label: "Ø7/9 cm", value: "7/9" },
            { id: "10/12", label: "Ø10/12 cm", value: "10/12" },
            { id: "13/16", label: "Ø13/16 cm", value: "13/16" }
          ]
        : [
            { id: "6/8", label: "Ø6/8 cm", value: "6/8" },
            { id: "8/10", label: "Ø8/10 cm", value: "8/10" },
            { id: "10/12", label: "Ø10/12 cm", value: "10/12" },
            { id: "12/14", label: "Ø12/14 cm", value: "12/14" },
            { id: "16/18", label: "Ø16/18 cm", value: "16/18" }
          ];
      
      // HTML genereren voor diameter opties
      diameters.forEach(diameter => {
        const div = document.createElement('div');
        div.className = 'choice choice_card';
        div.innerHTML = `
          <input id="pole_diameter_${diameter.id}" class="choice_input choice_wood_diameter" 
              type="checkbox" name="woodDiameter" value="${diameter.value}" checked>
          <label class="choice_inner" for="pole_diameter_${diameter.id}">
              <span class="choice_label">${diameter.label}</span>
          </label>
        `;
        diameterContainer.appendChild(div);
      });
      
      // Event listeners toevoegen aan nieuwe diameter opties
      document.querySelectorAll('input[name="woodDiameter"]').forEach(checkbox => {
        checkbox.addEventListener('change', checkCalculationReady);
      });
    }
        
    /**
     * Event listeners instellen voor alle invoervelden
     * Zorgt ervoor dat berekeningen worden bijgewerkt bij wijzigingen
     */
    function setupInputListeners() {
      // Luisteren naar wijzigingen in verplichte velden
      const requiredFields = [
        document.getElementById('length'),
        document.getElementById('min_height'),
        document.getElementById('max_height')
      ];
      
      requiredFields.forEach(field => {
        field.addEventListener('input', checkCalculationReady);
      });
      
      // Luisteren naar wijzigingen in tussenruimte opties
      document.getElementById('pole_spacing_toggle').addEventListener('change', () => {
        if (checkInputsFilled()) {
          calculateResults();
        }
      });
      
      document.getElementById('spacing').addEventListener('input', () => {
        if (document.getElementById('pole_spacing_toggle').checked && checkInputsFilled()) {
          calculateResults();
        }
      });

      // Luisteren naar wijzigingen in houtsoort
      document.querySelectorAll('input[name="woodType"]').forEach(radio => {
        radio.addEventListener('change', () => {
          updateDiameterOptions();
          checkCalculationReady();
        });
      });
    }

    /**
     * Controleren of alle benodigde invoervelden zijn ingevuld
     * @returns {boolean} - True als alle verplichte velden ingevuld zijn
     */
      function checkInputsFilled() {
      const length = parseFloat(document.getElementById('length').value) || 0;
      const minHeight = parseFloat(document.getElementById('min_height').value) || 0;
      const maxHeight = parseFloat(document.getElementById('max_height').value) || 0;
      const selectedDiameters = document.querySelectorAll('input[name="woodDiameter"]:checked');
      
      return length > 0 && minHeight > 0 && maxHeight > 0 && selectedDiameters.length > 0;
    }

    /**
     * Controleren of berekening kan worden uitgevoerd
     * Voert berekening uit als alle invoervelden correct zijn ingevuld
     */
    function checkCalculationReady() {
      const length = parseFloat(document.getElementById('length').value) || 0;
      const minHeight = parseFloat(document.getElementById('min_height').value) || 0;
      const maxHeight = parseFloat(document.getElementById('max_height').value) || 0;
      const selectedDiameters = document.querySelectorAll('input[name="woodDiameter"]:checked');
      
      if (length > 0 && minHeight > 0 && maxHeight > 0 && selectedDiameters.length > 0) {
        calculateResults();
      } else {
        document.getElementById('results').classList.add('hidden');
      }
    }
    
    /**
     * Hoofdfunctie voor berekening van palenwand configuratie
     * Verwerkt alle invoergegevens en toont de resultaten
     */
    function calculateResults() {
      // Vorige resultaten wissen
      document.getElementById('results').classList.remove('hidden');
      document.getElementById('height-distribution').innerHTML = '';
      document.getElementById('diameter-distribution').innerHTML = '';
      document.getElementById('preset-patterns').innerHTML = '';
      document.getElementById('warnings').innerHTML = '';
      
      // 1. Basisinvoer ophalen
      const length = parseFloat(document.getElementById('length').value);
      const spacing = document.getElementById('pole_spacing_toggle').checked ? 
        (parseFloat(document.getElementById('spacing').value) || 3) : 0;
      const woodType = document.querySelector('input[name="woodType"]:checked').value;
      const selectedDiameters = Array.from(document.querySelectorAll('input[name="woodDiameter"]:checked'))
        .map(input => input.value);
      const minHeight = parseFloat(document.getElementById('min_height').value);
      const maxHeight = parseFloat(document.getElementById('max_height').value);
      
      // 2. Beschikbare hoogtes vinden voor geselecteerde diameters
      let availableHeights = [];
      selectedDiameters.forEach(diameter => {
        if (woodProducts[woodType][diameter]) {
          woodProducts[woodType][diameter].forEach(height => {
            if (height >= minHeight && height <= maxHeight && !availableHeights.includes(height)) {
              availableHeights.push(height);
            }
          });
        }
      });
      
      // Hoogtes sorteren
      availableHeights.sort((a, b) => a - b);
      
      // Als geen hoogtes binnen bereik, de dichtstbijzijnde zoeken
      if (availableHeights.length === 0) {
        let allHeights = [];
        selectedDiameters.forEach(diameter => {
          if (woodProducts[woodType][diameter]) {
            allHeights = [...allHeights, ...woodProducts[woodType][diameter]];
          }
        });
        
        allHeights = [...new Set(allHeights)].sort((a, b) => a - b);
        
        if (allHeights.length > 0) {
          const closestToMin = allHeights.reduce((prev, curr) => 
            Math.abs(curr - minHeight) < Math.abs(prev - minHeight) ? curr : prev, allHeights[0]
          );
          const closestToMax = allHeights.reduce((prev, curr) => 
            Math.abs(curr - maxHeight) < Math.abs(prev - maxHeight) ? curr : prev, allHeights[0]
          );
          
          if (closestToMin === closestToMax) {
            availableHeights = [closestToMin];
          } else {
            availableHeights = [closestToMin, closestToMax].sort((a, b) => a - b);
          }

          const warningElement = document.createElement('div');
          warningElement.className = 'warning-message';
          warningElement.innerHTML = `
            <p><strong>Let op:</strong> Er zijn geen palen beschikbaar binnen het exacte hoogtebereik van ${minHeight}-${maxHeight}cm.</p>
            <p>We hebben de dichtstbijzijnde hoogtes geselecteerd: ${availableHeights.join(', ')}cm.</p>
          `;
          document.getElementById('warnings').appendChild(warningElement);
        }
      }
      
      // 3. Totaal aantal palen berekenen op basis van diameter en tussenruimte
     const supportedDiameters = selectedDiameters.filter(diameter => {
        return availableHeights.some(height => 
            woodProducts[woodType][diameter].includes(height)
          );
        });

      let totalPoles = 0;
      const polesByDiameter = {};
      
      // Berekenen hoeveel palen van elke ondersteunde diameter passen
      supportedDiameters.forEach(diameter => {
        // Gemiddelde diameterwaarde berekenen
        const diameterParts = diameter.split('/');
        const diameterValue = (parseInt(diameterParts[0]) + parseInt(diameterParts[1])) / 2;
        
        // Lengte voor elke diameter berekenen (gelijke verdeling onder ondersteunde diameters)
        const diameterLengthCm = (length * 100) / supportedDiameters.length;
        
        // Palen berekenen die in deze lengte passen
        const polesForDiameter = Math.floor((diameterLengthCm / (diameterValue + spacing)) - 0.5) + 1;
        
        polesByDiameter[diameter] = polesForDiameter;
        totalPoles += polesForDiameter;
      });
      
      // Voor niet-ondersteunde diameters, aantal palen op 0 zetten
      selectedDiameters.forEach(diameter => {
        if (!supportedDiameters.includes(diameter)) {
          polesByDiameter[diameter] = 0;
        }
      });
      
      // 4. Totaal aantal palen weergeven
      document.getElementById('total-poles').innerHTML = `Totaal aantal palen: <strong>${totalPoles}</strong>`;
      
      // Waarschuwing tonen als sommige diameters niet worden ondersteund
      if (supportedDiameters.length < selectedDiameters.length) {
        const unsupportedDiameters = selectedDiameters.filter(d => !supportedDiameters.includes(d));
        
        const warningElement = document.createElement('div');
        warningElement.className = 'warning-message';
        warningElement.innerHTML = `
          <p><strong>Let op:</strong> Sommige geselecteerde diameters zijn niet beschikbaar in de gewenste hoogtes:</p>
          <ul class="excluded-diameters-list">
            ${unsupportedDiameters.map(d => `<li>Ø${d} cm</li>`).join('')}
          </ul>
          <p>Deze diameters zijn uitgesloten van de berekening.</p>
        `;
        document.getElementById('warnings').appendChild(warningElement);
      }
      
      // 5. Patroonopties maken voor hoogteverdeling
      const presetPatterns = [
        { id: 'even', name: 'Gelijkmatig', description: 'Gelijke verdeling van alle hoogtes' },
        { id: 'tall', name: 'Vooral hoog', description: 'Meer hogere palen dan lagere palen' },
        { id: 'short', name: 'Vooral laag', description: 'Meer lagere palen dan hogere palen' }
      ];
      
      const presetContainer = document.getElementById('preset-patterns');
      
      if (availableHeights.length > 1) {
        presetContainer.classList.remove('hidden');
        const patternSelector = document.createElement('div');
        patternSelector.className = 'pattern-selector';
        patternSelector.innerHTML = `
          <h6>Kies een patroon voor hoogtes:</h6>
          <div class="pattern-options">
            ${presetPatterns.map(pattern => `
              <label class="pattern-option">
                <input type="radio" name="height-pattern" value="${pattern.id}" ${pattern.id === 'even' ? 'checked' : ''}>
                <span class="pattern-label">${pattern.name}</span>
                <span class="pattern-description">${pattern.description}</span>
              </label>
            `).join('')}
          </div>
        `;
        presetContainer.appendChild(patternSelector);
        
        document.querySelectorAll('input[name="height-pattern"]').forEach(radio => {
          radio.addEventListener('change', () => {
            applyHeightPattern(radio.value, availableHeights, totalPoles);
          });
        });
      }
  
      // 6. Hoogteverdeling weergeven met initieel gelijkmatig patroon
      displayHeightDistribution(availableHeights, totalPoles, 'even');

      // 7. Diameterverdeling weergeven met schuifregelaars
      displayDiameterDistribution(selectedDiameters, supportedDiameters, polesByDiameter, woodType, length, spacing);

      // 8. Totale prijs berekenen en weergeven
      calculateTotalPrice(woodType, supportedDiameters, polesByDiameter, availableHeights);

      // 9. "Voeg toe aan winkelwagen" knop instellen
      document.getElementById('add-to-cart').classList.remove('hidden');
      document.getElementById('add-to-cart').innerHTML = '';
      const addToCartBtn = document.createElement('button');
      addToCartBtn.type = 'button';
      addToCartBtn.id = 'add-to-cart-btn';
      addToCartBtn.className = 'add-to-cart-btn';
      addToCartBtn.textContent = 'Voeg toe aan winkelwagen';
      document.getElementById('add-to-cart').appendChild(addToCartBtn);
  
      document.getElementById('add-to-cart-btn').addEventListener('click', function onAddToCart() {
        this.removeEventListener('click', onAddToCart);
    
        addConfigurationToCart(woodType, supportedDiameters, polesByDiameter, availableHeights);
        
        setTimeout(() => {
          const newBtn = document.createElement('button');
          newBtn.type = 'button';
          newBtn.id = 'add-to-cart-btn';
          newBtn.className = 'add-to-cart-btn';
          newBtn.textContent = 'Voeg toe aan winkelwagen';
          document.getElementById('add-to-cart').innerHTML = '';
          document.getElementById('add-to-cart').appendChild(newBtn);
          newBtn.addEventListener('click', onAddToCart);
        }, 500);
      });
    }
  
      /**
       * Hoogteverdeling berekenen op basis van patroontype
       * @param {Array} heights - Beschikbare hoogtes
       * @param {string} patternType - Type patroon ('even', 'tall', 'short')
       * @returns {Array} - Verdeling percentages
       */
    function calculateHeightDistribution(heights, patternType) {
      const count = heights.length;
      let distribution = [];
      
      // Initialiseren met minimale waarden om nullen te voorkomen
      for (let i = 0; i < count; i++) {
        distribution.push(1); // Begin met minimaal 1% voor elke hoogte
      }
      
      // Resterend percentage om te verdelen
      const remainingPercent = 100 - count;
      
      switch (patternType) {
        case 'even':
          // Gelijkmatige verdeling implementatie
          const evenValue = Math.floor(remainingPercent / count);
          for (let i = 0; i < count; i++) {
            distribution[i] += evenValue;
          }
          distribution[0] += (100 - distribution.reduce((sum, val) => sum + val, 0));
          break;
          
        case 'tall':
          // Vooral hoog patroon implementatie
          let tallTotal = 0;
          const tallWeights = [];
          
          for (let i = 0; i < count; i++) {
            const weight = i * 2 + 1;
            tallWeights.push(weight);
            tallTotal += weight;
          }
          
          for (let i = 0; i < count; i++) {
            const addPercent = Math.floor((tallWeights[i] / tallTotal) * remainingPercent);
            distribution[i] += addPercent;
          }
          break;
          
        case 'short':
          // Vooral laag patroon implementatie
          let shortTotal = 0;
          const shortWeights = [];
          
          for (let i = 0; i < count; i++) {
            const weight = (count - i) * 2;
            shortWeights.push(weight);
            shortTotal += weight;
          }
          
          for (let i = 0; i < count; i++) {
            const addPercent = Math.floor((shortWeights[i] / shortTotal) * remainingPercent);
            distribution[i] += addPercent;
          }
          break;
      }
      
      // Zorgen dat de som precies 100 is
      let currentSum = distribution.reduce((sum, val) => sum + val, 0);
      if (currentSum !== 100) {
        let largestIndex = 0;
        for (let i = 1; i < distribution.length; i++) {
          if (distribution[i] > distribution[largestIndex]) {
            largestIndex = i;
          }
        }
        distribution[largestIndex] += (100 - currentSum);
      }
      
      return distribution;
    }
    /**
     * Hoogteverdeling weergeven in de interface
     * @param {Array} availableHeights - Beschikbare hoogtes
     * @param {number} totalPoles - Totaal aantal palen
     * @param {string} patternType - Type patroon
     */
    function displayHeightDistribution(availableHeights, totalPoles, patternType) {
        const heightContainer = document.getElementById('height-distribution');
        heightContainer.innerHTML = '';
        
        // Hoogteverdeling berekenen op basis van geselecteerd patroon
        let heightDistribution = calculateHeightDistribution(availableHeights, patternType);
        
        // Elke hoogte weergeven met percentage
        availableHeights.forEach((height, index) => {
          const percentage = heightDistribution[index];
          const count = Math.round((percentage / 100) * totalPoles);
          
          // HTML voor hoogte-item genereren
          const heightItem = document.createElement('div');
          heightItem.className = 'distribution-item';
          heightItem.innerHTML = `
            <div class="item-label">${height} cm:</div>
            <div class="item-bar-container">
              <div class="item-bar" style="width: ${percentage}%"></div>
              <div class="item-percentage">${percentage}%</div>
            </div>
            <div class="item-count">${count} stuks</div>
          `;
          
          heightContainer.appendChild(heightItem);
        });
        
        // Na het bijwerken van de hoogteverdeling, totaalprijs herberekenen
        const woodType = document.querySelector('input[name="woodType"]:checked').value;
        const diameters = Array.from(document.querySelectorAll('.diameter-slider')).map(slider => slider.dataset.diameter);
        
        const currentValues = diameters.map(diameter => ({
          diameter,
          percentage: parseInt(document.querySelector(`.diameter-slider[data-diameter="${diameter}"]`)?.value || 0)
        }));
        
        calculateTotalPrice(woodType, diameters, null, availableHeights, currentValues);
      }
    
    /**
     * Diameterverdeling weergeven met schuifregelaars en breedtepercentages
     * @param {Array} selectedDiameters - Geselecteerde diameters
     * @param {Array} supportedDiameters - Ondersteunde diameters
     * @param {Object} polesByDiameter - Aantal palen per diameter
     * @param {string} woodType - Houtsoort
     * @param {number} length - Totale lengte
     * @param {number} spacing - Tussenruimte
     */
    function displayDiameterDistribution(selectedDiameters, supportedDiameters, polesByDiameter, woodType, length, spacing) {
      // Implementatie voor weergave van diameterverdeling
      const diameterContainer = document.getElementById('diameter-distribution');
      diameterContainer.innerHTML = '';
      
      const supportedTotalPoles = supportedDiameters.reduce((sum, d) => sum + polesByDiameter[d], 0);
      
      const totalLengthCm = length * 100;
      
      selectedDiameters.forEach(diameter => {
        const isSupported = supportedDiameters.includes(diameter);
        
        const poleCount = polesByDiameter[diameter] || 0;
        const percentage = isSupported ? Math.round((poleCount / supportedTotalPoles) * 100) : 0;
        
        let widthPercentage = 0;
        if (isSupported && poleCount > 0) {
          const diameterParts = diameter.split('/');
          const diameterValue = (parseInt(diameterParts[0]) + parseInt(diameterParts[1])) / 2;
          
          const diameterWidth = poleCount * (diameterValue + spacing) - spacing;
          widthPercentage = Math.ceil((diameterWidth / totalLengthCm) * 100);
        }
        
        const diameterItem = document.createElement('div');
        diameterItem.className = `distribution-item ${isSupported ? '' : 'unsupported-diameter'}`;
        
        if (isSupported) {
          diameterItem.innerHTML = `
            <div class="item-label">Ø${diameter} cm:</div>
            <div class="item-slider-container">
              <input type="range" class="diameter-slider" data-diameter="${diameter}" 
                    min="0" max="100" value="${percentage}" 
                    ${isSupported ? '' : 'disabled'}>
              <div class="item-percentage">${percentage}%</div>
            </div>
            <div class="item-count">${poleCount} stuks <span class="width-percentage">(${widthPercentage}% breedte)</span></div>
          `;
        } else {
          diameterItem.innerHTML = `
            <div class="item-label">Ø${diameter} cm:</div>
            <div class="item-slider-container">
              <span class="not-available-text">Niet beschikbaar voor de geselecteerde hoogtes</span>
            </div>
            <div class="item-count">0 stuks <span class="width-percentage">(0% breedte)</span></div>
          `;
        }
        
        diameterContainer.appendChild(diameterItem);
      });
      
      // Add event listeners to sliders
      document.querySelectorAll('.diameter-slider').forEach(slider => {
        slider.addEventListener('input', () => {
          adjustDiameterDistribution(length, spacing, woodType);
        });
      });
    }

        /**
     * Diameterverdeling aanpassen op basis van schuifregelaars
     * @param {number} length - Totale lengte
     * @param {number} spacing - Tussenruimte
     * @param {string} woodType - Houtsoort
     */
    function adjustDiameterDistribution(length, spacing, woodType) {
      // Implementatie voor aanpassen van diameterverdeling
      const sliders = Array.from(document.querySelectorAll('.diameter-slider'));
      const currentValues = sliders.map(slider => ({
        diameter: slider.dataset.diameter,
        percentage: parseInt(slider.value)
      }));
      
      const total = currentValues.reduce((sum, item) => sum + item.percentage, 0);
      if (total === 0) {
        const evenValue = Math.round(100 / currentValues.length);
        currentValues.forEach(item => item.percentage = evenValue);
        
        const newTotal = currentValues.reduce((sum, item) => sum + item.percentage, 0);
        if (newTotal !== 100) {
          currentValues[0].percentage += (100 - newTotal);
        }
      } else if (total !== 100) {
        const factor = 100 / total;
        currentValues.forEach(item => {
          item.percentage = Math.round(item.percentage * factor);
        });
        
        const newTotal = currentValues.reduce((sum, item) => sum + item.percentage, 0);
        if (newTotal !== 100) {
          currentValues[0].percentage += (100 - newTotal);
        }
      }
      
      currentValues.forEach(item => {
        const slider = document.querySelector(`.diameter-slider[data-diameter="${item.diameter}"]`);
        if (slider) {
          slider.value = item.percentage;
          slider.closest('.item-slider-container').querySelector('.item-percentage').textContent = `${item.percentage}%`;
        }
      });
      
      const totalLength = parseFloat(document.getElementById('length').value) * 100; // in cm
      let newTotalPoles = 0;
      let totalUsedWidth = 0;
      
      currentValues.forEach(item => {
        const diameterParts = item.diameter.split('/');
        const diameterValue = (parseInt(diameterParts[0]) + parseInt(diameterParts[1])) / 2;
        const diameterLengthCm = totalLength * (item.percentage / 100);
        const polesForDiameter = Math.floor((diameterLengthCm / (diameterValue + spacing)) - 0.5) + 1;
        newTotalPoles += polesForDiameter;

        const diameterWidth = polesForDiameter * (diameterValue + spacing) - spacing;
        const widthPercentage = Math.round((diameterWidth / totalLength) * 100);
        totalUsedWidth += diameterWidth;
        
        const countElement = document.querySelector(`.diameter-slider[data-diameter="${item.diameter}"]`)
          .closest('.distribution-item')
          .querySelector('.item-count');
        
        countElement.innerHTML = `${polesForDiameter} stuks <span class="width-percentage">(${widthPercentage}% breedte)</span>`;
      });
      
      document.getElementById('total-poles').innerHTML = `Totaal aantal palen: <strong>${newTotalPoles}</strong>`;
      
      const availableHeights = Array.from(document.querySelectorAll('#height-distribution .distribution-item'))
        .map(item => parseInt(item.querySelector('.item-label').textContent));
      
      const currentPattern = document.querySelector('input[name="height-pattern"]:checked')?.value || 'even';
      displayHeightDistribution(availableHeights, newTotalPoles, currentPattern);

      calculateTotalPrice(woodType, currentValues.map(item => item.diameter), null, availableHeights, currentValues);
    }

    function applyHeightPattern(patternType, availableHeights, totalPoles) {
      displayHeightDistribution(availableHeights, totalPoles, patternType);
      updatePreviewVisualization();
    }
    
    /**
     * Totaalprijs berekenen op basis van configuratie
     * @param {string} woodType - Houtsoort
     * @param {Array} diameters - Diameters
     * @param {Object} polesByDiameter - Aantal palen per diameter
     * @param {Array} availableHeights - Beschikbare hoogtes
     * @param {Array} customDistribution - Aangepaste diameterverdeling
     * @returns {number} - Totaalprijs in euros
     */
    function calculateTotalPrice(woodType, diameters, polesByDiameter, availableHeights, customDistribution = null) {
        // Implementatie voor prijsberekening
        let totalPrice = 0;
        
        if (customDistribution) {
          const heightItems = Array.from(document.querySelectorAll('#height-distribution .distribution-item'));
          const heightDistribution = heightItems.map(item => ({
            height: parseInt(item.querySelector('.item-label').textContent),
            percentage: parseInt(item.querySelector('.item-percentage').textContent) / 100
          }));
          
          customDistribution.forEach(diamItem => {
            const diameter = diamItem.diameter;
            
            const diameterItem = document.querySelector(`.diameter-slider[data-diameter="${diameter}"]`)
              ?.closest('.distribution-item');
            
            if (!diameterItem) return;
            
            const poleCount = parseInt(diameterItem.querySelector('.item-count').textContent);
            
            heightDistribution.forEach(heightItem => {
              if (woodProducts[woodType][diameter].includes(heightItem.height)) {
                const polesOfThisHeight = Math.round(poleCount * heightItem.percentage);
                const pricePerPole = productPricing[woodType][diameter][heightItem.height] || 0;
                totalPrice += polesOfThisHeight * pricePerPole;
              }
            });
          });
        } else {
          const heightItems = Array.from(document.querySelectorAll('#height-distribution .distribution-item'));
          const heightDistribution = heightItems.map(item => ({
            height: parseInt(item.querySelector('.item-label').textContent),
            percentage: parseInt(item.querySelector('.item-percentage').textContent) / 100
          }));
          
          diameters.forEach(diameter => {
            const poleCount = polesByDiameter[diameter] || 0;
            
            if (poleCount <= 0 || availableHeights.length === 0) return;
            
            const availableHeightsForDiameter = availableHeights.filter(height => 
              woodProducts[woodType][diameter].includes(height)
            );
            
            if (availableHeightsForDiameter.length === 0) return;
            
            const heightItemsForDiameter = heightDistribution.filter(item => 
              availableHeightsForDiameter.includes(item.height)
            );
            
            const totalPercentage = heightItemsForDiameter.reduce((sum, item) => sum + item.percentage, 0);
            
            heightItemsForDiameter.forEach(heightItem => {
              const relativePercentage = totalPercentage > 0 ? heightItem.percentage / totalPercentage : 0;
              const polesOfThisHeight = Math.round(poleCount * relativePercentage);
              
              const pricePerPole = productPricing[woodType][diameter][heightItem.height] || 0;
              totalPrice += polesOfThisHeight * pricePerPole;
            });
          });
        }
        
        document.getElementById('total-price').innerHTML = `Totaalprijs: <strong>€${totalPrice.toFixed(2)}</strong>`;
        return totalPrice;
      }
    
    /**
     * Huidige configuratie toevoegen aan winkelwagen
     * @param {string} woodType - Houtsoort
     * @param {Array} diameters - Diameters
     * @param {Object} polesByDiameter - Aantal palen per diameter
     * @param {Array} availableHeights - Beschikbare hoogtes
     */
    function addConfigurationToCart(woodType, diameters, polesByDiameter, availableHeights) {
      // Implementatie voor toevoegen aan winkelwagen
      const heightItems = Array.from(document.querySelectorAll('#height-distribution .distribution-item'));
      const heightDistribution = heightItems.map(item => ({
        height: parseInt(item.querySelector('.item-label').textContent),
        percentage: parseInt(item.querySelector('.item-percentage').textContent) / 100
      }));
      
      const diameterItems = Array.from(document.querySelectorAll('.diameter-slider'));
      const diameterDistribution = diameterItems.map(slider => ({
        diameter: slider.dataset.diameter,
        percentage: parseInt(slider.value)
      }));
      
      const finalPrice = calculateTotalPrice(woodType, diameters, null, availableHeights, diameterDistribution);
      
      const length = parseFloat(document.getElementById('length').value);
      const cartItem = {
        id: Date.now(),
        woodType: woodType === 'kastanje' ? 'Kastanje' : 'Robinia',
        length: length,
        totalPoles: parseInt(document.getElementById('total-poles').querySelector('strong').textContent),
        price: finalPrice,
        dateAdded: new Date()
      };
      
      shoppingCart.push(cartItem);
      
      updateCartDisplay();
      
      alert('De configuratie is toegevoegd aan de winkelwagen!');
    }
    
    /**
     * Winkelwagen instellen in de interface
     */
    function setupShoppingCart() {
      // Implementatie voor winkelwagen setup
      const existingCart = document.getElementById('shopping-cart');
      if (existingCart) {
        existingCart.remove();
      }
      
      const cartContainer = document.createElement('div');
      cartContainer.id = 'shopping-cart';
      cartContainer.innerHTML = `
        <div class="cart-header">
          <h4>Winkelwagen <span id="cart-count">(0)</span></h4>
          <button id="cart-toggle" class="cart-toggle">
            <span class="cart-icon">🛒</span>
          </button>
        </div>
        <div class="cart-content hidden">
          <div id="cart-items" class="cart-items">
            <p class="empty-cart-message">Uw winkelwagen is leeg</p>
          </div>
          <div class="cart-footer">
            <div class="cart-total">Totaal: <strong id="cart-total">€0.00</strong></div>
            <button id="checkout-btn" class="checkout-btn">Afrekenen</button>
          </div>
        </div>
      `;
      
      document.body.appendChild(cartContainer);
      document.getElementById('cart-toggle').addEventListener('click', () => {
        document.querySelector('.cart-content').classList.toggle('hidden');
      });
      
      document.getElementById('checkout-btn').addEventListener('click', () => {
        if (shoppingCart.length > 0) {
          alert('Bedankt voor uw bestelling! U wordt doorgestuurd naar de betaalpagina.');
        } else {
          alert('Uw winkelwagen is leeg. Voeg eerst producten toe.');
        }
      });
    }
    
      /**
     * Winkelwagen weergave bijwerken
     */
    function updateCartDisplay() {
      // Implementatie voor bijwerken van winkelwagen
      const cartItems = document.getElementById('cart-items');
      const cartCount = document.getElementById('cart-count');
      const cartTotal = document.getElementById('cart-total');
      
      cartCount.textContent = `(${shoppingCart.length})`;
      
      if (shoppingCart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-message">Uw winkelwagen is leeg</p>';
        cartTotal.textContent = '€0.00';
        return;
      }
      
      let totalAmount = 0;
      cartItems.innerHTML = '';
      
      shoppingCart.forEach(item => {
        totalAmount += item.price;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
          <div class="cart-item-details">
            <div class="cart-item-title">Palenwand ${item.woodType}</div>
            <div class="cart-item-info">${item.length}m - ${item.totalPoles} palen</div>
          </div>
          <div class="cart-item-price">€${item.price.toFixed(2)}</div>
          <button class="remove-item-btn" data-id="${item.id}">×</button>
        `;
        
        cartItems.appendChild(cartItemElement);
      });
      
      cartTotal.textContent = `€${totalAmount.toFixed(2)}`;
      
      document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', (e) => {
          const id = parseInt(e.target.dataset.id);
          shoppingCart = shoppingCart.filter(item => item.id !== id);
          updateCartDisplay();
        });
      });
    }
  });