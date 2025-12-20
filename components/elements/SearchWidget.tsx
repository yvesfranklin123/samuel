'use client';

export default function SearchWidget() {
    return (
        <div className="sidebar-widget-2 widget_search mb-50">
            <div className="search-form">
                <form action="#">
                    <input type="text" placeholder="Search..." />
                    <button type="submit"><i className="fi-rs-search"></i></button>
                </form>
            </div>
        </div>
    );
}