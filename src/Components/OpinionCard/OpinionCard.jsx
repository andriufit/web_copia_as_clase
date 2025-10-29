import "./OpinionCard.css";

function OpinionCard(props) {
    let nombre = props.nombre ? props.nombre : "Santiago Segurola";
    let urgImg = props.img ? props.img : "https://img.asmedia.epimg.net/resizer/v2/https%3A%2F%2Fas01.epimg.net%2Fimg%2Fcomunes%2Ffotos%2Fautores%2Fpng%2Fsantiago_segurola_basanez.png?auth=6ba3dc282172a4dc9530ed38ab2331baee0cafd112d6f987896b638a40a55466&width=200&height=84&smart=true";
    let texto = props.texto ? props.texto : "Andrés me esclaviza";

    return (
        <div className="col-12 col-md-4 opinion-element-container">
            <a href="#" className="opinion-element-title">
                {texto}
            </a>
            <div className="opinion-image-container">
                <div className="opinion-element-text">
                    <span className="author-pre">
                        POR
                    </span>
                    <span className="author">
                        {nombre}
                    </span>
                    <span className="comments">
                        
                    </span>
                </div>
                <div className="opinion-image">
                    <div className="opinion-image-div" style={{backgroundImage: `url("` + urgImg + `")`}}>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default OpinionCard;