

function getPreparationTitle(instruction) {
    const text = instruction.toLocaleLowerCase("fr");

    if (/\b(servir|servez|présenter)\b/.test(text)) return "Service";
    if (/\b(reposer|mariner|réfrigér|réserver)\w*\b/.test(text)) return "Repos et marinade";
    if (/\b(cuire|cuisin|cuisson|dor\w*|chauff\w*|mijot\w*|bouill\w*|saisir|four|grill)\w*\b/.test(text)) return "Cuisson";
    if (/\b(ajouter|mélanger|verser|incorporer|assembler|assaisonner)\w*\b/.test(text)) return "Ajout des ingrédients";
    if (/\b(découper|couper|éplucher|laver|râper|rayer|presser|émincer|hacher|retirer)\w*\b/.test(text)) return "Préparation des ingrédients";

    return "Préparation";
}

export default function Petitplats({ image, name,time,ingredients,ustensils,appliance,description}) {
    
    const instructions = (description.match(/[^.!?]+[.!?]?/g) || [])
        .map((phrase) => phrase.trim())
        .filter(Boolean);

    
    const recipeSections = instructions.reduce((sections, instruction) => {
        const title = getPreparationTitle(instruction);
        const lastSection = sections[sections.length - 1];

        
        if (lastSection && lastSection.title === title) {
            lastSection.instructions.push(instruction);
        } else {
            sections.push({ title, instructions: [instruction] });
        }

        return sections;
    }, []);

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
                        <p>{appliance.split(" ").length}</p>
                    </div>

                    <section className="preparationSection">
                        <h3 className="sectionTitle">RECETTE</h3>
                        <ol>
                            {recipeSections.map((section, index) => (
                                <li key={`${section.title}-${index}`}>
                                    <span className="preparationTitle">{section.title} :</span>
                                    <ul className="preparationInstructions">
                                        {section.instructions.map((instruction, instructionIndex) => (
                                            <li key={`${instruction}-${instructionIndex}`}>{instruction}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </section>         
                </div>               
            </div>
        </div>
    </div>
   )
}
