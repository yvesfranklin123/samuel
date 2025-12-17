import CategoryForm from "@/components/panel-admin/categories/CategoryForm";
import CategoryList from "@/components/panel-admin/categories/CategoryList";

// Simulation des données (C'est ici que tu mettras ton appel BDD/API plus tard)
async function getCategories() {
    // const res = await fetch('https://api.monsite.com/categories', { cache: 'no-store' });
    // return res.json();
    
    // Données simulées basées sur ton fichier HTML original
    return [
        { id: 21, name: "Cake & Milk", desc: "Cake & Milk", slug: "/cake", order: 1, isSub: false },
        { id: 2, name: "Oganic Kiwi", desc: "EU standard", slug: "/kiwi", order: 2, isSub: false },
        { id: 3, name: "Peach", desc: "Peach", slug: "/peach", order: 3, isSub: false },
        { id: 4, name: "Red Apple", desc: "Red Apple", slug: "/apple", order: 4, isSub: true },
        { id: 5, name: "Snack", desc: "Snack", slug: "/snack", order: 5, isSub: true },
        { id: 6, name: "Vegetables", desc: "Vegetables", slug: "/vegetables", order: 6, isSub: false },
        { id: 7, name: "Strawberry", desc: "Strawberry", slug: "/strawberry", order: 7, isSub: false },
        { id: 8, name: "Black plum", desc: "Black plum", slug: "/plum", order: 8, isSub: false },
    ];
}

export default async function CategoriesPage() {
    // 1. On récupère les données CÔTÉ SERVEUR
    const categoriesData = await getCategories();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Categories</h2>
                    <p>Add, edit or delete a category</p>
                </div>
                <div>
                    <input type="text" placeholder="Search Categories" className="form-control bg-white" />
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="row">
                        {/* 2. On affiche le Formulaire (Client Component) */}
                        <CategoryForm />

                        {/* 3. On affiche la Liste (Client Component) en lui passant les données */}
                        <CategoryList data={categoriesData} />
                    </div>
                </div>
            </div>
        </section>
    );
}