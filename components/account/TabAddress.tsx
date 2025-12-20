'use client';

import { useAuth } from '@/contexts/AuthContext';

export default function TabAddress() {
    const { user } = useAuth();

    return (
        <div className="row">
            <div className="col-lg-6">
                <div className="card mb-3 mb-lg-0">
                    <div className="card-header">
                        <h3 className="mb-0">Billing Address</h3>
                    </div>
                    <div className="card-body">
                        <address>
                            {/* On affiche le nom connecté */}
                            <strong>{user?.firstName} {user?.lastName}</strong><br /> 
                            {/* Adresse fictive car pas encore dans l'API User */}
                            3522 Interstate<br />
                            75 Business Spur,<br />
                            Sault Ste. Marie, MI 49783
                        </address>
                        <p>{user?.email}</p>
                        <p>{user?.phoneNumber}</p>
                        <a href="#" className="btn-small">Edit</a>
                    </div>
                </div>
            </div>
            {/* Vous pouvez faire de même pour Shipping Address */}
        </div>
    );
}