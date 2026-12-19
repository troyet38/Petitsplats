import styles from './PetitplatCard.module.css'
import Link from 'next/link'

function PetitplatCard({image,name,description,ingredients,slug,time}) {
    
    return (
        <> 
            <article className={styles.petitplat}> 
                <Link className={styles.imageLink} href={`/Petitplat/${slug}`}>
                    <img src={image} alt={name} />
                    <span className={styles.time}>{time} min</span>
                </Link>
                <div className={styles.listeContent}>
                    <div className={styles.listText}>
                        <h2>{name}</h2>
                        <h3>RECETTE</h3>
                        <p className={styles.description}>{description}</p>
                        <h3>INGREDIENTS</h3>
                        <div className={styles.ingredients}>
                            {ingredients.map((ingredient, index) => (
                                <div className={styles.ingredient} key={index}>
                                    <p><span>{ingredient.ingredient}</span></p>
                                    <p>
                                        {[ingredient.quantity, ingredient.unit].filter(Boolean).join(' ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </article>                
        </>
    )
}
export default PetitplatCard