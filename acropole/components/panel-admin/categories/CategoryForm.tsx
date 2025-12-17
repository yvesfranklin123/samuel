'use client';

import { FormEvent } from 'react';

export default function CategoryForm() {
    
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // C'est ici que tu mettras ta logique API plus tard
        // ex: await fetch('/api/categories', { method: 'POST', body: ... })
        alert("Logique d'envoi API à implémenter ici !");
    };

    return (
        <div className="col-md-3">
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="product_name" className="form-label">Name</label>
                    <input type="text" placeholder="Type here" className="form-control" id="product_name" />
                </div>
                <div className="mb-4">
                    <label htmlFor="product_slug" className="form-label">Slug</label>
                    <input type="text" placeholder="Type here" className="form-control" id="product_slug" />
                </div>
                <div className="mb-4">
                    <label className="form-label">Parent</label>
                    <select className="form-select">
                        <option>Main Category</option>
                        <option>Fruit</option>
                        <option>Snack</option>
                        <option>Vegetables</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="form-label">Description</label>
                    <textarea placeholder="Type here" className="form-control"></textarea>
                </div>
                <div className="d-grid">
                    <button type="submit" className="btn btn-primary">Create category</button>
                </div>
            </form>
        </div>
    );
}