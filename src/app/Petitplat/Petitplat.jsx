

export default function Petitplats({ image, name,time,ingredients,ustensils,appliance,description}) {
   const etapes = (description.match(/[^.!?]+[.!?]?/g) || [])
  .map((phrase) => phrase.trim())
  .filter(Boolean);
    return(
    
    <div className="recipeLayout">
        <div className="heroImage">
            <img className="image" src={image} alt={name}/>
        </div>

        <div className="mainWrapper">
            <div className="contentWrapper">
                <h1>{name}</h1>
                <div className="menu">
                    <div className="recipeTime">
                        <h3>TEMPS DE PREPARATION</h3>
                        <p>{time}min</p>
                    </div>

                    <section className="ingredientsSection">
                        <h3 className="sectionTitle">INGREDIENTS</h3>
                        <div className="ingredientsList">
                            {ingredients.map((item,index) =>(
                            <div className="ingredient" key={index}>
                                <p className="ingredientName">{item.ingredient}</p>
                                <p className="ingredientQuantity">
                                    {item.quantity}{item.unit ? ` ${item.unit}` : ""}
                                </p>
                            </div>
                            ))}
                        </div>
                    </section>

                    <div className="recipeDetail">
                        <h3>USTENSILES NECESSAIRES</h3>
                        <p>{ustensils.join(", ")}</p>
                        <p>{ustensils.length}</p>
                    </div>

                    <div className="recipeDetail">
                        <h3>APPAREIL NECESSAIRE</h3>
                        <p>{appliance}</p>
                    </div>

                    <section className="preparationSection">
                        <h3 className="sectionTitle">RECETTE</h3>
                        <ol>
                            {etapes.map((etape, index) => (
                                <li key={index}>{etape}</li>
                            ))}
                        </ol>
                    </section>         
                </div>               
            </div>
        </div>
    </div>
   )
}
