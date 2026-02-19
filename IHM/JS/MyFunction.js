// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.258/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var IHM;
        (function (IHM) {
            function MyFunction() {
                var Text = TcHmi.Controls.get('TcHmiTextbox_Input').getText();
                console.log('Test my Fonction');
                console.log(Text);
                var result = Text.toUpperCase()
                console.log(result);
                TcHmi.Controls.get('TcHmiTextbox_Result').setText(result);
            }
            IHM.MyFunction = MyFunction;
        })(IHM = Functions.IHM || (Functions.IHM = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('MyFunction', 'TcHmi.Functions.IHM', TcHmi.Functions.IHM.MyFunction);
