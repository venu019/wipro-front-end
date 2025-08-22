import React from "react";

const HomePage = () => {
    return (
        <div>
            <div id="carouselExampleCaptions" class="carousel slide">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img
                            src="https://cdn.prod.website-files.com/62e81a6c2171bd40143e605c/66cde31663692d1085f7bc02_pe23651_Popeyes_WingsxFootball_PRKeyVisual_SweetNSmokey_Unpriced_EL_1920x1080.jpg"
                            className="d-block w-100"
                            style={{ height: "500px", objectFit: "cover" }}
                            alt="..."
                        />
                        <div class="carousel-caption d-none d-md-block">
                            <h5>Sweet'N Somkey</h5>
                            <p>Delight in every bite — where tender chicken meets bold spices for a feast that warms the soul.</p>
                        </div>
                    </div>
                    <div class="carousel-item">
                        <img src="https://cdn.prod.website-files.com/62e81a6c2171bd40143e605c/66c759a8568793b1a28ecef1_pe23651_Popeyes_WingsxFootball_PRKeyVisual_WingsxFootball_Unpriced_EL_1920x1080.jpg"
                            class="d-block w-100"
                            style={{ height: "500px", objectFit: "cover" }}
                            alt="..."
                        />
                        <div class="carousel-caption d-none d-md-block">
                            <h5>Delicious Combo Deals</h5>
                            <p>Perfectly paired meals to satisfy every craving at a great price.</p>
                        </div>
                    </div>
                    <div class="carousel-item">
                        <img src="https://www.shutterstock.com/image-photo/biryani-rice-indian-meal-chicken-600nw-2468763009.jpg"
                            class="d-block w-100"
                            style={{ height: "500px", objectFit: "cover" }}
                            alt="..."
                        />
                        <div class="carousel-caption d-none d-md-block">
                            <h5>Authentic Biryani Flavors</h5>
                            <p>Fragrant spices and tender meat come together for a classic feast.</p>
                        </div>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>

            {/* Categories Section */}
            <section className="container text-center py-5">
                <h2 className="mb-4">Browse Categories</h2>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card category-card p-4">
                            <i className="bi bi-cup-straw fs-1 text-danger"></i>
                            <h5 className="mt-3">Beverages</h5>
                            <p>Smoothies, juices, and cold drinks.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card category-card p-4">
                            <i className="bi bi-egg-fried fs-1 text-warning"></i>
                            <h5 className="mt-3">Breakfast</h5>
                            <p>Fresh and energizing meals.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card category-card p-4">
                            <i className="bi bi-emoji-smile-fill fs-1 text-success"></i>
                            <h5 className="mt-3">Snacks</h5>
                            <p>Quick bites and fast foods.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Posters Section */}
            <div
                style={{
                    width: "100vw",
                    marginLeft: "calc(-50vw + 50%)",
                    backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/5add65c6f407b40b053f74da/1597699744372-KWECTP1FBNQM7OIQO58W/Popeyes_pattern.jpg?format=2500w')`,
                    backgroundRepeat: "repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <section className="container py-4" style={{ background: "rgba(255,255,255,0)" }}>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <img
                                src="https://www.shutterstock.com/image-photo/dum-handi-chicken-biryani-prepared-600nw-1995758045.jpg"
                                alt="Combo Offer Poster"
                                className="img-fluid rounded shadow-sm"
                                style={{ objectFit: "cover", width: "100%", height: "250px" }}
                            />
                        </div>
                        <div className="col-md-6">
                            <img
                                src="https://static-www.adweek.com/wp-content/uploads/2020/05/popeyes-brand-refresh-PAGE-2020.jpg?w=1140"
                                alt="New Menu Poster"
                                className="img-fluid rounded shadow-sm"
                                style={{ objectFit: "cover", width: "100%", height: "250px" }}
                            />
                        </div>
                    </div>
                </section>
            </div>

            <section className="container py-5">
                <h2 className="text-center mb-4">Popular Items</h2>
                <div className="row g-4 justify-content-center">
                    <div className="col-md-3 col-sm-6">
                        <div className="card h-100 text-center food-card">
                            <img
                                src="https://rhubarbandcod.com/wp-content/uploads/2022/06/The-Classic-Cheeseburger-1-500x500.jpg"
                                className="card-img-top rounded"
                                alt="Cheese Burger"
                                style={{ height: "180px", objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Cheese Burger</h5>
                                <p className="card-text">Juicy grilled patty with cheddar cheese, fresh lettuce, and tomatoes.</p>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 col-sm-6">
                        <div className="card h-100 text-center food-card">
                            <img
                                src="https://homeslyce.com/wp-content/uploads/elementor/thumbs/traditional-italian-pizza-toppings-qtvsd951op28k9oxzcv6la50rh8qao466vo404t39g.jpg"
                                className="card-img-top rounded"
                                alt="Italian Pizza"
                                style={{ height: "180px", objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Italian Pizza</h5>
                                <p className="card-text">Thin crust pizza with mozzarella, tomato sauce, and fresh basil.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3 col-sm-6">
                        <div className="card h-100 text-center food-card">
                            <img
                                src="https://thecookingjar.com/wp-content/uploads/2022/02/creamy-sausage-pasta-1-1.jpg"
                                className="card-img-top rounded"
                                alt="Creamy Pasta"
                                style={{ height: "180px", objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Creamy Pasta</h5>
                                <p className="card-text">Penne pasta tossed in a rich creamy Alfredo sauce topped with parmesan.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="card h-100 text-center food-card">
                            <img
                                src="https://www.shutterstock.com/image-photo/hyderabadi-chicken-biryani-aromatic-flavorful-600nw-2497040151.jpg"
                                className="card-img-top rounded"
                                alt="Hyderabadi Biryani"
                                style={{ height: "180px", objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">Hyderabadi Biryani</h5>
                                <p className="card-text">
                                    Aromatic basmati rice layered with spiced chicken and slow-cooked to perfection.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                    .food-card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    cursor: pointer;
                    max-width: 280px;
                    margin: auto;
                    }
                    .food-card:hover {
                    transform: scale(1.05);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
                    z-index: 10;
                    }
                `}</style>
            </section>



            {/* Button */}
            <div className="text-center py-5">
                <button className="menu-btn" onClick={() => window.location.href = "/menu"}>
                    Explore Full Menu <i className="bi bi-arrow-right-circle ms-2"></i>
                </button>
            </div>

            {/* Inline styles */}
            <style>{`
  .menu-btn {
    background: white;
    color: #ff6b00; /* Popeyes orange */
    font-size: 1.1rem;
    padding: 12px 28px;
    border-radius: 50px;
    border: 2px solid #ff6b00;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
  }
  .menu-btn i {
    color: #ff6b00;
    transition: transform 0.3s;
  }
  .menu-btn:hover {
    background: #ff6b00;
    color: white;
  }
  .menu-btn:hover i {
    color: white;
    transform: translateX(4px);
  }
`}</style>

        </div>
    );
};

export default HomePage;
