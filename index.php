<!DOCTYPE html>
<html lang="nl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Palenwand Calculator | Adequat</title>
    <meta name="description" content="Bereken precies hoeveel palen u nodig heeft voor uw palenwand project met onze handige calculator.">
    <!-- Stylesheets -->
    <link rel="stylesheet" href="stylescheet.css">
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans&display=swap" rel="stylesheet">
    <!-- JavaScript -->
    <script src="scripts.js" defer></script>
</head>

<body>
    <!-- Hoofdtitel -->
    <h3>Palenwand Calculator</h3>
    
    <!-- Invoerformulier -->
    <form id="palenwand-form" class="main_div">
        <!-- 
            SECTIE 1: LENGTE VAN DE PALENWAND
            Hier geeft de gebruiker de gewenste lengte van de palenwand op in meters.
            Dit is een verplicht veld en vormt de basis voor alle berekeningen.
        -->
        <h5>Hoeveel meter wilt u dat de wand word?</h5>
        <div class="calc_choices">
            <div class="choice choice_card choice_wide-double">
                <div class="choice_inner">
                    <label class="choice_label js-choice-label" for="length">
                        <div class="choice_heading">
                            <input type="text" class="choice_input choice_input--number js-input-absint" id="length"
                                step="1" min="3" max="10000" value="" required="yes" placeholder="">
                            <span class="choice_suffix">Meter</span>
                        </div>
                    </label>
                    <span class="choice_thumbnail ratio ratio_4by3">
                        <img class="choice_image ratio_content object-fit-cover" width="384" height="366"
                            src="https://adequat.eu/nl/wp-content/uploads/sites/2/2021/12/Adequat-illustratie-rolmaat@4x-384x346.png"
                            alt="Rolmaat">
                    </span>
                    <span class="choice_text">
                        Vul de meters van de palenwand in
                    </span>
                </div>
            </div>
        </div>
        
        <!-- 
            SECTIE 2: HOUTSOORT VAN DE PALENWAND
            Hier kiest de gebruiker het type hout voor de palenwand.
            De houtsoort beïnvloedt de beschikbare diameters, hoogtes en prijzen.
        -->
        <h5>Welke houtsoort wilt u gebruiken voor de palenwand?</h5>
        <div class="calc_choices">
            <!-- Kastanje houtsoort optie -->
            <div class="choice choice_card">
                <input id="pole_wood_0" class="choice_input choice_wood_type" type="radio" name="woodType"
                    value="kastanje" checked="">
                <label class="choice_inner" for="pole_wood_0">
                    <span class="choice_label">
                        Kastanje
                    </span>
                    <span class="choice_thumbnail ratio ratio_4by3">
                        <img class="choice_image ratio_content object-fit-cover" width="384" height="366"
                            src="https://adequat.eu/nl/wp-content/uploads/sites/2/2020/10/Kastanje_2m_4-6-2-1.jpg"
                            alt="Kastanje">
                    </span>
                    <span class="choice_text">
                        Natuurlijk duurzaam, landelijke uitstraling
                    </span>
                </label>
            </div>
            
            <!-- Robinia houtsoort optie -->
            <div class="choice choice_card">
                <input id="pole_wood_1" class="choice_input choice_wood_type" type="radio" name="woodType"
                    value="robinia">
                <label class="choice_inner" for="pole_wood_1">
                    <span class="choice_label">
                        Robinia
                    </span>
                    <span class="choice_thumbnail ratio ratio_4by3">
                        <img class="choice_image ratio_content object-fit-cover" width="384" height="366"
                            src="https://adequat.eu/nl/wp-content/uploads/sites/2/2020/10/Robinia_160cm_6-8-22.jpg"
                            alt="Robinia">
                    </span>
                    <span class="choice_text">
                        Extra duurzaam, moderne look
                    </span>
                </label>
            </div>
        </div>
        
        <!-- 
            SECTIE 3: DIAMETER VAN DE PALEN
            Hier selecteert de gebruiker welke diameters opgenomen moeten worden in de palenwand.
            De beschikbare opties zijn afhankelijk van de gekozen houtsoort.
            Deze opties worden dynamisch gegenereerd via JavaScript.
        -->
        <h5>Welke diameters wilt u in uw palenwand?</h5>
        <div class="calc_choices">
            <!-- Diameter opties worden hier dynamisch ingevoegd via JavaScript -->
        </div>
        
        <!-- 
            SECTIE 4: TUSSENRUIMTE TUSSEN PALEN
            Hier geeft de gebruiker aan of er ruimte tussen de palen moet komen.
            Bij 'Ja' verschijnt een extra invoerveld voor de specifieke afstand.
        -->
        <h5>Wilt u afstand tussen de palen?</h5>
        <div class="calc_choices">
            <div class="choice choice_card">
                <input id="pole_spacing_toggle" class="choice_input choice_input_slider" type="checkbox" name="poleSpacingToggle">
                <label class="choice_inner" for="pole_spacing_toggle">
                    <span class="choice_label">
                        <span class="toggle_text">Nee</span>
                        <span class="toggle_switch">
                            <span class="toggle_slider"></span>
                        </span>
                        <span class="toggle_text">Ja</span>
                    </span>
                </label>
            </div>
        </div>

        <!-- 
            Verborgen input voor tussenruimte in centimeters
            Dit veld wordt alleen getoond als de gebruiker 'Ja' kiest bij de vorige vraag.
        -->
        <div class="choice choice_card hidden" id="js_spacing_input">
            <div class="choice_inner">
                <label class="choice_label" for="spacing">Afstand tussen palen</label>
                <div class="choice_heading">
                    <input type="text" class="choice_input choice_input--number js-input-absint" id="spacing"
                        step="1" min="1" max="100" value="3" placeholder="">
                    <span class="choice_suffix">cm</span>
                </div>
                <span class="choice_text">Vul de afstand tussen de palen in</span>
            </div>
        </div>

        <!-- 
            SECTIE 5: HOOGTE VAN DE PALENWAND
            Hier geeft de gebruiker de minimale en maximale hoogte van de palenwand op.
            Dit bepaalt welke palen geselecteerd kunnen worden op basis van beschikbare hoogtes.
        -->
        <h5>Hoe hoog moet de Palenwand boven de grond komen?</h5>
        <div class="calc_choices">
            <div class="choice choice_card choice_wide-double">
                <div class="choice_inner">
                    <!-- Minimale hoogte input -->
                    <label class="choice_label js-choice-label" for="min_height">
                        <div class="choice_heading pole_height_input">
                            Minimaal
                            <input type="text" class="choice_input choice_input--number js-input-absint" id="min_height"
                                step="1" min="100" max="400" value="" required="yes" placeholder="">
                            <span class="choice_suffix">cm</span>
                        </div>
                    </label>
                    
                    <!-- Maximale hoogte input -->
                    <label class="choice_label js-choice-label" for="max_height">
                        <div class="choice_heading">
                            Maximaal
                            <input type="text" class="choice_input choice_input--number js-input-absint" id="max_height"
                                step="1" min="100" max="400" value="" required="yes" placeholder="">
                            <span class="choice_suffix">cm</span>
                        </div>
                    </label>
                    <span class="choice_text">
                        Vul de minimale en maximale hoogte van de palenwand in
                    </span>
                </div>
            </div>
        </div>
    </form>

    <!-- 
        RESULTATEN SECTIE
        Dit gedeelte is aanvankelijk verborgen en wordt zichtbaar nadat alle velden zijn ingevuld.
        Hier worden de berekende resultaten getoond, waaronder de verdeling van palen op basis van 
        hoogte en diameter, het totale aantal palen, de totaalprijs en de besteloptie.
    -->
    <div id="results" class="hidden">
        <h5>Uw Palenwand Configuratie</h5>
        
        <!-- Waarschuwingsberichten sectie -->
        <div id="warnings">
            <!-- Waarschuwingsberichten worden hier dynamisch toegevoegd indien nodig -->
        </div>
        
        <!-- Totaal aantal palen -->
        <p id="total-poles">Totaal aantal palen: <strong>0</strong></p>
        
        <!-- 
            Patroon keuze sectie
            Hier kan de gebruiker kiezen hoe de palen verdeeld worden op basis van hoogte.
            Deze sectie wordt alleen getoond als er meerdere hoogtes beschikbaar zijn.
        -->
        <div id="preset-patterns" class="hidden">
            <!-- Patroonopties worden hier dynamisch toegevoegd -->
        </div>
        
        <!-- Verdeling resultaten -->
        <div id="results-distribution">
            <!-- Hoogteverdeling -->
            <h6>Verdeling op basis van hoogte:</h6>
            <div id="height-distribution" class="distribution-container">
                <!-- Hoogtes worden hier dynamisch toegevoegd -->
            </div>
            
            <!-- Diameterverdeling -->
            <h6>Verdeling op basis van diameter:</h6>
            <div id="diameter-distribution" class="distribution-container">
                <!-- Diameters worden hier dynamisch toegevoegd -->
            </div>
        </div>
        
        <!-- Totaalprijs -->
        <p id="total-price">Totaalprijs: <strong>€0.00</strong></p>
        
        <!-- Knop voor toevoegen aan winkelwagen -->
        <div id="add-to-cart" class="add-to-cart-container hidden">
            <button type="button" id="add-to-cart-btn" class="add-to-cart-btn">
                Voeg toe aan winkelwagen
            </button>
        </div>
    </div>

    <!-- 
        TEMPLATES VOOR DYNAMISCHE CONTENT
        Deze templates worden gebruikt om dynamisch HTML elementen te genereren via JavaScript.
        Ze zijn niet zichtbaar voor de gebruiker.
    -->
    <template id="warning-message-template">
        <div class="warning-message">
            <p><strong>Let op:</strong> Sommige geselecteerde diameters zijn niet beschikbaar in de gewenste hoogtes:</p>
            <ul class="excluded-diameters-list"></ul>
        </div>
    </template>
</body>
</html>