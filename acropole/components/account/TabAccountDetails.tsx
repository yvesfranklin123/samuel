export default function TabAccountDetails() {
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
                            <input required className="form-control square" name="name" type="text" />
                        </div>
                        <div className="form-group col-md-6">
                            <label>Last Name <span className="required">*</span></label>
                            <input required className="form-control square" name="phone" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Display Name <span className="required">*</span></label>
                            <input required className="form-control square" name="dname" type="text" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Email Address <span className="required">*</span></label>
                            <input required className="form-control square" name="email" type="email" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Current Password <span className="required">*</span></label>
                            <input required className="form-control square" name="password" type="password" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>New Password <span className="required">*</span></label>
                            <input required className="form-control square" name="npassword" type="password" />
                        </div>
                        <div className="form-group col-md-12">
                            <label>Confirm Password <span className="required">*</span></label>
                            <input required className="form-control square" name="cpassword" type="password" />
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