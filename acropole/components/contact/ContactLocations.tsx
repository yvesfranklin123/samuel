import Link from 'next/link';
import { IoLocationOutline } from "react-icons/io5";

export default function ContactLocations() {
    const locations = [
        { 
            title: "Boulangerie Acropole", 
            address: "Rue de l'aéroport, 1415", 
            city: "Yaoundé, Cameroun", 
            phone: "+237 6 82 19 08 05", 
            email: "contact@acropole.cm" 
        },
        // Vous pouvez ajouter d'autres succursales ici si nécessaire
    ];

    return (
        <div className="row mb-60">
            {locations.map((loc, i) => (
                <div className="col-md-4 mb-4 mb-md-0" key={i}>
                    <h4 className="mb-15 text-brand">{loc.title}</h4>
                    {loc.address}<br />
                    {loc.city}<br />
                    <abbr title="Phone">Phone:</abbr> {loc.phone}<br />
                    <abbr title="Email">Email: </abbr>{loc.email}<br />
                    <Link href="https://maps.google.com/?q=Boulangerie+Pâtisserie+Acropole+Yaounde" target="_blank" className="btn btn-sm font-weight-bold text-white mt-20 border-radius-5 btn-shadow-brand hover-up">
                        <IoLocationOutline className="mr-5" style={{marginBottom: '-2px'}}/> Voir sur la carte
                    </Link>
                </div>
            ))}
        </div>
    );
}