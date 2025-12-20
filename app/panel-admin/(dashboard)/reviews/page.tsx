import ReviewTable, { Review } from "@/components/panel-admin/reviews/ReviewTable";
import Pagination from "@/components/panel-admin/Pagination";

async function getReviews() {
    const reviews: Review[] = [
        { id: "23", product: "Organic Quinoa, Brown, & Red Rice", userName: "Devon Lane", ratingPercentage: "60%", date: "10.03.2020" },
        { id: "24", product: "All Natural Italian-Style", userName: "Guy Hawkins", ratingPercentage: "80%", date: "04.12.2019" },
        { id: "25", product: "Angie’s Boomchickapop Sweet", userName: "Steven John", ratingPercentage: "90%", date: "25.05.2020" },
        { id: "26", product: "Foster Farms Takeout Crispy Classic", userName: "Kristin Watson", ratingPercentage: "90%", date: "01.06.2020" },
        { id: "27", product: "Blue Diamond Almonds Lightly Salted", userName: "Jane Cooper", ratingPercentage: "100%", date: "13.03.2020" },
        { id: "28", product: "Chobani Complete Vanilla Greek Yogurt", userName: "Courtney Henry", ratingPercentage: "100%", date: "21.02.2020" },
        { id: "29", product: "Canada Dry Ginger Ale – 2 L Bottle", userName: "Ralph Edwards", ratingPercentage: "90%", date: "23.03.2020" },
        { id: "30", product: "Encore Seafoods Stuffed Alaskan", userName: "Courtney Henry", ratingPercentage: "70%", date: "20.02.2020" },
    ];
    return reviews;
}

export default async function ReviewsPage() {
    const data = await getReviews();

    return (
        <section className="content-main">
            <div className="content-header">
                <div>
                    <h2 className="content-title card-title">Reviews</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div>
                    <input type="text" placeholder="Search by name" className="form-control bg-white" />
                </div>
            </div>

            <ReviewTable data={data} />
            
            <Pagination />
        </section>
    );
}