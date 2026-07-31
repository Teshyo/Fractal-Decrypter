function createWalletGoldComponent(containerID,string,spanID){
    $("#"+containerID).html(`
        <div class=output-container>
          <p style="margin-left:12px;color:#FF953F">${string}</p>
          <div class=currency-container>
            <span id="gold${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/d/d1/Gold_coin.png" alt="Gold img">
            </div>
            <span id="silver${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/3/3c/Silver_coin.png" alt="Silver img">
            </div>
            <span id="copper${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/e/eb/Copper_coin.png" alt="Copper img">
            </div>
          </div>
	</div>`
    );
}

function createItemImageComponent(containerID,string,spanID,image,imageAlt){
  $("#"+containerID).html(`        
    <div class=output-container>
          <p style="margin-left:12px;color:#FF953F">${string}</p>
          <div class=currency-container>
            <p><span id=${spanID}>></span></p>
            <div class="img-container">
              <img src=${image} alt=${imageAlt}>
            </div>
          </div>
        </div>
`)
}