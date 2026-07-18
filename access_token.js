const keyInputField = document.getElementById('keyInput'); // enter key field
const accessToken = localStorage.getItem('gw2_api_key'); // previously entered key
const enterKey = document.getElementById('enterKeyID'); // enter key button

enterKey.addEventListener('click', function(){ // entter key button pressed, will 
    localStorage.setItem('gw2_api_key', keyInputField.value);
});

if(accessToken){
    keyInputField.value = accessToken;
}


//temp character inputs
const characterInputField = document.getElementById('characterInput'); // enter char name field
const characterName = localStorage.getItem('gw2_character_name'); // previously entered char name
const enterCharacterName= document.getElementById('enterCharacterID'); // enter char name button

if(characterName){

    characterInputField.value = characterName;
}

enterCharacterName.addEventListener('click', function(){
    localStorage.setItem('gw2_character_name',characterInputField.value);
    getInventoryData(75919,encryptionOutputField);
    getTpItems(75919,encryptionTpOutputField);
    characterNameField.textContent = characterName;
});