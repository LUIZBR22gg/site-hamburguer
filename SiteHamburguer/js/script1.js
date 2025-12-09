fetch("../json/jsonpage2.json")
.then(response => response.json())
.then(data => {

    
    const container = document.createElement('div');

    
    data.forEach(hamburguer => {
        const item = document.createElement('div');

        item.innerHTML = `
        <a href="./hamburguer.html?id=${encodeURIComponent(hamburguer.name)}" target="_blank"> 
            <h1>${hamburguer.name}</h1>
            <p>${hamburguer.descricao}</p>
            <p><strong>Preço: R$ ${hamburguer.preco.toFixed(2)}</strong></p>
            <img src="${hamburguer.img}">
        </a>
        `;

        container.appendChild(item);
    });

    
    const hamburgueresDiv = document.querySelector('#hamburguer');
    hamburgueresDiv.appendChild(container);

});
