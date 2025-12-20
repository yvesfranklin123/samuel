'use client';

import { useAuth } from '@/contexts/AuthContext';

export default function TabAccountDetails() {
    const { user } = useAuth();

    return (
        <div className="card">
            <div className="card-header">
                <h5>Account Details</h5>
            </div>
            <div className="card-body">
                <form method="post" name="enq">
                    <div className="row">
                        <div className="form-group col-md-6">
                            <label>First Name <span className="required">*</span></label>
                            {/* defaultValue permet d'afficher la donnée tout en laissant l'utilisateur la modifier */}
                            <input 
                                required 
                                className="form-control square" 
                                name="name" 
                                type="text" 
                                defaultValue={user?.firstName || ''} 
                            />
                        </div>
                        <div className="form-group col-md-6">
                            <label>Last Name <span className="required">*</span></label>
                            <input 
                                required 
                                className="form-control square" 
                                name="lastName" 
                                type="text"
                                defaultValue={user?.lastName || ''} 
                            />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Phone Number</label>
                            <input 
                                className="form-control square" 
                                name="phone" 
                                type="text"
                                defaultValue={user?.phoneNumber || ''} 
                            />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Email Address <span className="required">*</span></label>
                            <input 
                                required 
                                className="form-control square" 
                                name="email" 
                                type="email" 
                                defaultValue={user?.email || ''}
                                disabled // Souvent on empêche de changer l'email facilement
                            />
                        </div>
                        
                        <div className="col-md-12">
                            <h5 className="mt-3 mb-3">Password Change</h5>
                        </div>

                        <div className="form-group col-md-12">
                            <label>Current Password</label>
                            <input className="form-control square" name="password" type="password" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>New Password</label>
                            <input className="form-control square" name="npassword" type="password" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Confirm Password</label>
                            <input className="form-control square" name="cpassword" type="password" />
                        </div>
                        <div className="col-md-12">
                            <button type="submit" className="btn btn-fill-out submit font-weight-bold" name="submit" value="Submit">Save Change</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}