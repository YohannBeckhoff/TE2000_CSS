// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.258/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var IHM;
        (function (IHM) {
            function fToggle(symbol) {
                if (symbol === undefined || symbol === '')
                    return;
                // Etape 2 : Lecture du paramètre
                symbol.readEx(function (readResult) {
                    console.log(readResult);
                    if (readResult.error === TcHmi.Errors.NONE) {
                        // Handle result value... 
                        console.log("Reading done");
                        var value = readResult.value;
                        console.log(value);
                        // Etape 3 : Inversion de la valeur
                        var value2 = !value;
                        // Etape 4 : Ecriture de la nouvelle valeur
                        symbol.write(value2, function (writeResult) {
                            if (writeResult.error === TcHmi.Errors.NONE) {
                                // Handle success... 
                                console.log("Writting done");
                            } else {
                                // Handle error... 
                                console.log("Writting error");
                            }
                        });
                    } else {
                        // Handle error... 
                        console.log("Reading error");
                    }
                });
            }
            IHM.fToggle = fToggle;
        })(IHM = Functions.IHM || (Functions.IHM = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('fToggle', 'TcHmi.Functions.IHM', TcHmi.Functions.IHM.fToggle);
