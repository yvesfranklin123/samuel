import Link from "next/link";

export default function AboutTeam() {
    return (
        <section className="mb-50">
            <div className="row">
                <div className="col-xl-10 col-lg-12 m-auto">
                    <h2 className="title style-3 mb-40 text-center">Our Team</h2>
                    <div className="row">
                        <div className="col-lg-4 mb-lg-0 mb-md-5 mb-sm-5">
                            <h6 className="mb-5 text-brand">Our Team</h6>
                            <h1 className="mb-30">Meet Our Expert Team</h1>
                            <p className="mb-30">Proin ullamcorper pretium orci. Donec necscele risque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.</p>
                            <p className="mb-30">Proin ullamcorper pretium orci. Donec necscele risque leo. Nam massa dolor imperdiet neccon sequata congue idsem. Maecenas malesuada faucibus finibus.</p>
                            <Link href="#" className="btn">View All Members</Link>
                        </div>
                        <div className="col-lg-8">
                            <div className="row">
                                <div className="col-lg-6 col-md-6">
                                    <div className="team-card">
                                        <img src="/assets/imgs/page/about-6.png" alt="" />
                                        <div className="content text-center">
                                            <h4 className="mb-5">H. Merinda</h4>
                                            <span>CEO & Co-Founder</span>
                                            <div className="social-network mt-20">
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-twitter-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-youtube-brand.svg" alt="" /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6">
                                    <div className="team-card">
                                        <img src="/assets/imgs/page/about-8.png" alt="" />
                                        <div className="content text-center">
                                            <h4 className="mb-5">Dilan Specter</h4>
                                            <span>Head Engineer</span>
                                            <div className="social-network mt-20">
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-twitter-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="" /></a>
                                                <a href="#"><img src="/assets/imgs/theme/icons/icon-youtube-brand.svg" alt="" /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}