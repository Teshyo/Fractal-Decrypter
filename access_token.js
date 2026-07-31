$(document).ready(function () {

    if (localStorage.getItem('gw2_api_key')) {
        $("#keyInput").val(localStorage.getItem('gw2_api_key'));
    }

    $("#enterKeyID").on("click", function () {
        localStorage.setItem('gw2_api_key', $("#keyInput").val());
        getWalletData(); // gets gold only now
	getCharacterInventories(); //inv data from all characters
        
        getTpItems(75919, "encryptionTpCountID"); // get fractal encryptions in TP
    })
})

