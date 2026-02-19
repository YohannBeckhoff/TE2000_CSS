// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.258/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    // If you want to unregister an event outside the event code you need to use the return value of the method register()
    let destroyOnInitialized = TcHmi.EventProvider.register('onInitialized', (e, data) => {
        // This event will be raised only once, so we can free resources. 
        // It's best practice to use destroy function of the event object within the callback function to avoid conflicts.
        e.destroy();
        // ----------------------
        // Place your code here!
        // ----------------------
        var symbolData = new TcHmi.Symbol('%s%ADS.PLC1.MAIN.bToggle%/s%');
        var interval;
        var ctrlImage;
        let visibility = false;

        function fBlink() {
            // Check si l'image est présente
            ctrlImage = TcHmi.Controls.get('imToggle');
            if (ctrlImage === undefined)
                return;
            var newVisibility;
            if (visibility) // si l'image est affichée alors on la cache
                newVisibility = 'Hidden';
            else // si l'image est cachée alors on l'affiche
                newVisibility = 'Visible';
            // Inverse le bit d'affichage mémorisé
            visibility = !visibility;
            // Donne la nouvelle valeur de visibilité
            ctrlImage.setVisibility(newVisibility);
        }

        function fReset() {
            // Check si l'image est présente
            ctrlImage = TcHmi.Controls.get('imToggle');
            if (ctrlImage === undefined)
                return;
            ctrlImage.setVisibility('Hidden');
        }

        // Attendre un changement de valeur sur symbolData pour démarrer le codebehind
        var destroySymbol = symbolData.watch(function (data) {
            if (data.error === TcHmi.Errors.NONE) {
                // Handle result value... 
                var value = data.value;
                if (value)
                    interval = setInterval(fBlink, 500)
                else {
                    clearInterval(interval);
                    fReset();
                    visibility = false;
                }
            } else {
                // Handle error... 
            }
        });
    });
})(TcHmi);
