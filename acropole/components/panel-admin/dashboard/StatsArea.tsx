import { MdMonetizationOn, MdLocalShipping, MdQrCode, MdShoppingBasket } from "react-icons/md";

export default function StatsArea() {
    const stats = [
        { title: "Revenue", value: "$13,456.5", desc: "Shipping fees are not included", icon: <MdMonetizationOn className="text-primary font-xxl" />, color: "bg-primary-light" },
        { title: "Orders", value: "53.668", desc: "Excluding orders in transit", icon: <MdLocalShipping className="text-success font-xxl" />, color: "bg-success-light" },
        { title: "Products", value: "9.856", desc: "In 19 Categories", icon: <MdQrCode className="text-warning font-xxl" />, color: "bg-warning-light" },
        { title: "Monthly Earning", value: "$6,982", desc: "Based in your local time.", icon: <MdShoppingBasket className="text-info font-xxl" />, color: "bg-info-light" },
    ];

    return (
        <div className="row">
            {stats.map((stat, index) => (
                <div className="col-lg-3" key={index}>
                    <div className="card card-body mb-4">
                        <article className="icontext">
                            <span className={`icon icon-sm rounded-circle ${stat.color}`}>
                                {stat.icon}
                            </span>
                            <div className="text">
                                <h6 className="mb-1 card-title">{stat.title}</h6>
                                <span>{stat.value}</span>
                                <span className="text-sm"> {stat.desc} </span>
                            </div>
                        </article>
                    </div>
                </div>
            ))}
        </div>
    );
}