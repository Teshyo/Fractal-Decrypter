
$(document).ready(function () {

    if (localStorage.getItem('gw2_api_key')) {
        $("#keyInput").val(localStorage.getItem('gw2_api_key'));
    }

    $("#enterKeyID").on("click", function () {
        localStorage.setItem('gw2_api_key', $("#keyInput").val());
        getWalletData(); // gets gold only now
        if (localStorage.getItem('gw2_character_name')) {
            getInventoryData(75919, "encryptionCountID"); // get fractal encryptions in selected char inv
            getInventoryData(70438, "encryptionKeyCountID"); // 70438 encr key id
        }
        getTpItems(75919, "encryptionTpCountID"); // get fractal encryptions in TP
    })

    // temp character selector, later on will work with all characters and 
    // user wont need to select one character
    if (localStorage.getItem('gw2_character_name')) {
        $("#characterInput").val(localStorage.getItem('gw2_character_name'));
        $("#characterNameDisplay").text(localStorage.getItem('gw2_character_name'));

    }
    //if new character is selected, update character dependant info
    $("#enterCharacterID").on("click", function () {
        localStorage.setItem('gw2_character_name', $("#characterInput").val());
        $("#characterNameDisplay").text(localStorage.getItem('gw2_character_name'));
        getInventoryData(75919, "encryptionCountID"); // get fractal encryptions in selected char inv
        getInventoryData(70438, "encryptionKeyCountID"); // 70438 encr key id
        $("#characterInput").text(localStorage.getItem('gw2_character_name'));
    })
})

