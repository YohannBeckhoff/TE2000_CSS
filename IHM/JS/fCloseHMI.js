// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.258/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var IHM;
        (function (IHM) {
            function fCloseHMI() {
                const tab = window.open('', '_self'); // reopens the same tab
                tab.close(); // try to close it
            }
            IHM.fCloseHMI = fCloseHMI;
        })(IHM = Functions.IHM || (Functions.IHM = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('fCloseHMI', 'TcHmi.Functions.IHM', TcHmi.Functions.IHM.fCloseHMI);
