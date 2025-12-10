

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    console.log (data)


    // appeler Affiche produit
    afficheProduits(data)

    })







  

  // role:Afficher dans la page web les cartes des produits
  // parametre/desproduits ->tableau d'objets
  // return /rien

  function afficheProduits (tableauProduits){



  

  //afficher tous les titres des produits
  //prendre les produits 1par1->forech

  tableauProduits.forEach(produit => {
    let titre = produit.title
    let prix = produit.price
    let image = produit.image
    let categorie = produit.category
    

    console.log(produit.title)
    console.log(produit.price)
    console.log(produit.image)
    console.log(produit.category)


    document.getElementById("section1").innerHTML +=

    
     `
   <div class= "carte">
        <img src="${image}" class="img">
        <h2> ${produit.title}</h2>
        <p> ${ produit.price} </p>
        <p> ${ produit.category} </p>
        
        
        
       
         
        
        </div>
        `
    
   
 

    
  });

    }  