'use client';

import { MdDeleteForever, MdEdit, MdSubdirectoryArrowRight, MdFolder, MdImageNotSupported } from "react-icons/md";
import { ShopService } from "@/services/shop.service";
import { DisplayCategory } from "@/app/panel-admin/(dashboard)/categories/page";

interface CategoryListProps {
    data: DisplayCategory[];
    loading?: boolean;
    onRefresh: () => void;
    onEdit: (item: DisplayCategory) => void; // Nouvelle prop pour l'édition
}

export default function CategoryList({ data, loading, onRefresh, onEdit }: CategoryListProps) {

    // Helper pour construire l'URL de l'image
    const getImageSrc = (cat: DisplayCategory) => {
        // L'API peut renvoyer imageUrl ou pictureUrl selon le DTO
        const url = cat.imageUrl || cat.pictureUrl;
        
        if (!url) return null;
        
        // Si l'URL commence par http, c'est bon. Sinon, c'est relatif.
        // Si votre API est sur localhost:5000 et renvoie "/uploads/img.png", il faut concaténer.
        // Adaptez "http://localhost:5000" avec votre vraie URL API de développement.
        if (url.startsWith('http')) return url;
        
        // Exemple si votre API sert les fichiers statiques :
        // return `http://localhost:5000${url}`; 
        
        // Si votre configuration Next.js proxy déjà '/api_proxy', essayez sans domaine :
        return url; 
    };

    const handleDelete = async (item: DisplayCategory) => {
        if (confirm(`Supprimer "${item.name}" ?`)) {
            try {
                if (item.isSubCategory) {
                    await ShopService.deleteSubCategory(item.id);
                } else {
                    await ShopService.deleteCategory(item.id);
                }
                onRefresh();
            } catch (error) {
                console.error("Erreur suppression", error);
                alert("Erreur lors de la suppression.");
            }
        }
    };

    if (loading) return <div className="col-md-9 text-center p-5">Chargement...</div>;

    return (
        <div className="col-md-9">
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="bg-light">
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Nom</th>
                            <th>Type</th>
                            <th>Description</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((cat) => {
                            const imgSrc = getImageSrc(cat);
                            return (
                                <tr key={`${cat.isSubCategory ? 'sub' : 'main'}-${cat.id}`}>
                                    <td><small className="text-muted">#{cat.id}</small></td>
                                    <td>
                                        {imgSrc ? (
                                            <img 
                                                src={imgSrc} 
                                                className="img-sm img-thumbnail" 
                                                alt={cat.name} 
                                                style={{width:'40px', height:'40px', objectFit:'cover'}} 
                                                onError={(e) => {
                                                    // Fallback si l'image ne charge pas
                                                    (e.target as HTMLImageElement).style.display = 'none';
                                                }}
                                            />
                                        ) : (
                                            <div className="bg-light d-flex align-items-center justify-content-center rounded" style={{width:'40px', height:'40px'}}>
                                                <MdImageNotSupported className="text-muted"/>
                                            </div>
                                        )}
                                    </td>
                                    <td>
                                        {cat.isSubCategory ? (
                                            <span className="text-muted d-flex align-items-center" style={{paddingLeft: '20px'}}>
                                                <MdSubdirectoryArrowRight className="me-2"/> {cat.name}
                                            </span>
                                        ) : (
                                            <span className="fw-bold text-dark d-flex align-items-center">
                                                <MdFolder className="me-2 text-warning"/> {cat.name}
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        {cat.isSubCategory ? (
                                            <span className="badge bg-secondary opacity-75">Sous-Catégorie</span>
                                        ) : (
                                            <span className="badge bg-success">Parent</span>
                                        )}
                                    </td>
                                    <td><small className="text-muted">{cat.description?.substring(0, 30) || '-'}</small></td>
                                    <td className="text-end">
                                        <div className="btn-group">
                                            <button 
                                                className="btn btn-sm btn-light border" 
                                                title="Modifier"
                                                onClick={() => onEdit(cat)} // Déclenche l'édition
                                            >
                                                <MdEdit className="text-primary" />
                                            </button>
                                            <button 
                                                className="btn btn-sm btn-light border" 
                                                title="Supprimer"
                                                onClick={() => handleDelete(cat)}
                                            >
                                                <MdDeleteForever className="text-danger" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}