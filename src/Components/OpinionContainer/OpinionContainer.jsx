import "./OpinionContainer.css";
import OpinionCard from "./../OpinionCard/OpinionCard";

function OpinionContainer(props) {

    let nombre = props.nombre ? props.nombre : "Santiago Segurola";
    let urgImg = props.img ? props.img : "https://img.asmedia.epimg.net/resizer/v2/https%3A%2F%2Fas01.epimg.net%2Fimg%2Fcomunes%2Ffotos%2Fautores%2Fpng%2Fsantiago_segurola_basanez.png?auth=6ba3dc282172a4dc9530ed38ab2331baee0cafd112d6f987896b638a40a55466&width=200&height=84&smart=true";
    let texto = props.texto ? props.texto : "Andrés me esclaviza";

    return (
        <div className="col-12 opinion-container">
                    <div className="row">
                        <div className="col-12 opinion-title">
                            <a href="#">
                                <h3>OPINIÓN</h3>
                                
                            </a>
                        </div>
                    </div>
                    <div className="row">
                        
                        <OpinionCard nombre="prueba1" texto="prueba1"></OpinionCard>
                        <OpinionCard nombre="prueba2" texto="prueba2"></OpinionCard>
                        <OpinionCard nombre="prueba3" texto="prueba3"></OpinionCard>
                    </div>
                </div>
    )

}

export default OpinionContainer;