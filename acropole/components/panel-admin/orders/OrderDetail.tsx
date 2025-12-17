'use client';

import Link from "next/link";
import { MdCalendarToday, MdPrint, MdPerson, MdLocalShipping, MdPlace } from "react-icons/md";

// Note: On pourrait aussi définir des interfaces pour ces données
export default function OrderDetail({ order }: { order: any }) {
    
    return (
        <div className="card">
            <header className="card-header">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 mb-lg-0 mb-15">
                        <span> 
                            <MdCalendarToday style={{verticalAlign: 'middle', marginRight: '5px'}} /> 
                            <b>{order.date}</b> 
                        </span> <br />
                        <small className="text-muted">Order ID: {order.id}</small>
                    </div>
                    <div className="col-lg-6 col-md-6 ms-auto text-md-end">
                        <select className="form-select d-inline-block mb-lg-0 mr-5 mw-200">
                            <option>Change status</option>
                            <option>Awaiting payment</option>
                            <option>Confirmed</option>
                            <option>Shipped</option>
                            <option>Delivered</option>
                        </select>
                        <a className="btn btn-primary" href="#">Save</a>
                        <a className="btn btn-secondary print ms-2" href="#">
                            <MdPrint style={{verticalAlign: 'middle'}}/>
                        </a>
                    </div>
                </div>
            </header>
            
            <div className="card-body">
                <div className="row mb-50 mt-20 order-info-wrap">
                    <div className="col-md-4">
                        <article className="icontext align-items-start">
                            <span className="icon icon-sm rounded-circle bg-primary-light">
                                <MdPerson className="text-primary font-xxl" />
                            </span>
                            <div className="text">
                                <h6 className="mb-1">Customer</h6>
                                <p className="mb-1">
                                    {order.customer.name} <br />
                                    {order.customer.email} <br />
                                    {order.customer.phone}
                                </p>
                                <a href="#">View profile</a>
                            </div>
                        </article>
                    </div>
                    <div className="col-md-4">
                        <article className="icontext align-items-start">
                            <span className="icon icon-sm rounded-circle bg-primary-light">
                                <MdLocalShipping className="text-primary font-xxl" />
                            </span>
                            <div className="text">
                                <h6 className="mb-1">Order info</h6>
                                <p className="mb-1">
                                    Shipping: {order.shipping.method} <br />
                                    Pay method: {order.shipping.payment} <br />
                                    Status: {order.status}
                                </p>
                                <a href="#">Download info</a>
                            </div>
                        </article>
                    </div>
                    <div className="col-md-4">
                        <article className="icontext align-items-start">
                            <span className="icon icon-sm rounded-circle bg-primary-light">
                                <MdPlace className="text-primary font-xxl" />
                            </span>
                            <div className="text">
                                <h6 className="mb-1">Deliver to</h6>
                                <p className="mb-1">
                                    City: {order.delivery.city} <br />
                                    {order.delivery.address} <br />
                                    {order.delivery.poBox}
                                </p>
                                <a href="#">View profile</a>
                            </div>
                        </article>
                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-7">
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th width="40%">Product</th>
                                        <th width="20%">Unit Price</th>
                                        <th width="20%">Quantity</th>
                                        <th width="20%" className="text-end">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item: any, i: number) => (
                                        <tr key={i}>
                                            <td>
                                                <Link className="itemside" href="#">
                                                    <div className="left">
                                                        <img 
                                                            src={`/admin-assets/imgs/items/${item.img}`} 
                                                            width="40" height="40" className="img-xs" alt="Item" 
                                                        />
                                                    </div>
                                                    <div className="info">{item.name}</div>
                                                </Link>
                                            </td>
                                            <td>${item.price.toFixed(2)}</td>
                                            <td>{item.qty}</td>
                                            <td className="text-end">${(item.price * item.qty).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                    
                                    <tr>
                                        <td colSpan={4}>
                                            <article className="float-end">
                                                <dl className="dlist">
                                                    <dt>Subtotal:</dt>
                                                    <dd>${order.totals.subtotal}</dd>
                                                </dl>
                                                <dl className="dlist">
                                                    <dt>Shipping cost:</dt>
                                                    <dd>${order.totals.shipping}</dd>
                                                </dl>
                                                <dl className="dlist">
                                                    <dt>Grand total:</dt>
                                                    <dd><b className="h5">${order.totals.grandTotal}</b></dd>
                                                </dl>
                                                <dl className="dlist">
                                                    <dt className="text-muted">Status:</dt>
                                                    <dd>
                                                        <span className="badge rounded-pill alert-success text-success">Payment done</span>
                                                    </dd>
                                                </dl>
                                            </article>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div className="col-lg-1"></div>
                    
                    <div className="col-lg-4">
                        <div className="box shadow-sm bg-light">
                            <h6 className="mb-15">Payment info</h6>
                            <p>
                                {/* Assurez-vous d'avoir les images dans public/admin-assets/imgs/card-brands/ */}
                                <img src="/admin-assets/imgs/card-brands/2.png" className="border" height="20" alt="MasterCard" /> Master Card **** **** 4768 <br />
                                Business name: Grand Market LLC <br />
                                Phone: +1 (800) 555-154-52
                            </p>
                        </div>
                        <div className="h-25 pt-4">
                            <div className="mb-3">
                                <label>Notes</label>
                                <textarea className="form-control" name="notes" id="notes" placeholder="Type some note"></textarea>
                            </div>
                            <button className="btn btn-primary">Save note</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}