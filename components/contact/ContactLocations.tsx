import Link from 'next/link';
import { IoLocationOutline } from "react-icons/io5";

export default function ContactLocations() {
    const locations = [
        { 
            title: "Boulangerie Acropole - Siège", 
            address: "Rue de l'aéroport, 1415", 
            city: "Yaoundé, Cameroun", 
            phone: "+237 6 57 24 23 03", 
            email: "contact@acropole.cm" 
        }
    ];

    return (
        <div className="row mb-60">
            {locations.map((loc, i) => (
                <div className="col-md-4 mb-4 mb-md-0" key={i}>
                    <h4 className="mb-15 text-brand">{loc.title}</h4>
                    {loc.address}<br />
                    {loc.city}<br />
                    <abbr title="Téléphone">Tél:</abbr> {loc.phone}<br />
                    <abbr title="Email">Email: </abbr>{loc.email}<br />
                    <Link href="https://maps.google.com" target="_blank" className="btn btn-sm font-weight-bold text-white mt-20 border-radius-5 btn-shadow-brand hover-up" style={{ backgroundColor: '#721c24', border: 'none' }}>
                        <IoLocationOutline className="mr-5" style={{marginBottom: '-2px'}}/> Voir sur la carte
                    </Link>
                </div>
            ))}
        </div>
    );
}