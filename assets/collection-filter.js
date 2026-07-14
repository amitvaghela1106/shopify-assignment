console.log("Collection Filter Loaded");

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(".custom-filter-collection");

    if (!section) return;

    const colorFilters = document.querySelectorAll(".color-filter");
    const sizeFilters = document.querySelectorAll(".size-filter");
    const productGrid = document.querySelector(".product-grid");
    const sortSelect = document.getElementById("sort-products");

    /* -----------------------------------
       Restore Filters From URL
    ----------------------------------- */

    const params = new URLSearchParams(window.location.search);

    const urlColors = params.get("color");
    const urlSizes = params.get("size");
    const urlSort = params.get("sort");

    if (urlColors) {

        const colors = urlColors.split(",");

        colorFilters.forEach((checkbox) => {

            if (colors.includes(checkbox.value.toLowerCase())) {

                checkbox.checked = true;

            }

        });

    }

    if (urlSizes) {

        const sizes = urlSizes.split(",");

        sizeFilters.forEach((checkbox) => {

            if (sizes.includes(checkbox.value.toLowerCase())) {

                checkbox.checked = true;

            }

        });

    }

    if (urlSort) {

        sortSelect.value = urlSort;

    }

    /* -----------------------------------
       Update URL
    ----------------------------------- */

    function updateURL() {

        const url = new URL(window.location);

        const selectedColors = [];
        const selectedSizes = [];

        colorFilters.forEach((checkbox) => {

            if (checkbox.checked) {

                selectedColors.push(
                    checkbox.value.toLowerCase()
                );

            }

        });

        sizeFilters.forEach((checkbox) => {

            if (checkbox.checked) {

                selectedSizes.push(
                    checkbox.value.toLowerCase()
                );

            }

        });

        if (selectedColors.length > 0) {

            url.searchParams.set(
                "color",
                selectedColors.join(",")
            );

        } else {

            url.searchParams.delete("color");

        }

        if (selectedSizes.length > 0) {

            url.searchParams.set(
                "size",
                selectedSizes.join(",")
            );

        } else {

            url.searchParams.delete("size");

        }

        if (sortSelect.value !== "") {

            url.searchParams.set(
                "sort",
                sortSelect.value
            );

        } else {

            url.searchParams.delete("sort");

        }

        history.replaceState({}, "", url);

    }

    /* -----------------------------------
       Filter Products
    ----------------------------------- */

    function filterProducts() {

        const selectedColors = [];
        const selectedSizes = [];

        colorFilters.forEach((checkbox) => {

            if (checkbox.checked) {

                selectedColors.push(
                    checkbox.value.toLowerCase()
                );

            }

        });

        sizeFilters.forEach((checkbox) => {

            if (checkbox.checked) {

                selectedSizes.push(
                    checkbox.value.toLowerCase()
                );

            }

        });

        const cards = document.querySelectorAll(".product-card");

        cards.forEach((card) => {

            const productColor =
                card.dataset.color;

            const productSize =
                card.dataset.size;

            const colorMatch =
                selectedColors.length === 0 ||
                selectedColors.includes(productColor);

            const sizeMatch =
                selectedSizes.length === 0 ||
                selectedSizes.includes(productSize);

            if (colorMatch && sizeMatch) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }   

        });
        const visibleProducts = document.querySelectorAll(
            '.product-card:not([style*="display: none"])'
        );

        const noProduct = document.getElementById("no-product");

        if (visibleProducts.length === 0) {

            noProduct.style.display = "block";

        } else {

            noProduct.style.display = "none";

        }

    }

    /* -----------------------------------
       Sort Products
    ----------------------------------- */

    function sortProducts() {

        const cards = Array.from(
            document.querySelectorAll(".product-card")
        );

        cards.sort((a, b) => {

            switch (sortSelect.value) {

                case "price-asc":

                    return Number(a.dataset.price)
                        - Number(b.dataset.price);

                case "price-desc":

                    return Number(b.dataset.price)
                        - Number(a.dataset.price);

                case "title-asc":

                    return a.dataset.title.localeCompare(
                        b.dataset.title
                    );

                case "title-desc":

                    return b.dataset.title.localeCompare(
                        a.dataset.title
                    );

                default:

                    return 0;

            }

        });

        cards.forEach((card) => {

            productGrid.appendChild(card);

        });

    }

    function updateProductCount(){

            const visibleProducts = document.querySelectorAll(
                '.product-card:not([style*="display: none"])'
            );

            document.getElementById("product-count").innerText =
                `Showing ${visibleProducts.length} Products`;

        }

    document
    .getElementById("clear-filters")
    .addEventListener("click",()=>{

    colorFilters.forEach(item=>item.checked=false);

    sizeFilters.forEach(item=>item.checked=false);

    sortSelect.value="";

    filterProducts();

    sortProducts();

    updateURL();

    updateProductCount();

    });
    /* -----------------------------------
       Events
    ----------------------------------- */

    colorFilters.forEach((checkbox) => {

        checkbox.addEventListener("change", () => {

            filterProducts();
            updateURL();
            updateProductCount();

        });

    });

    sizeFilters.forEach((checkbox) => {

        checkbox.addEventListener("change", () => {

            filterProducts();
            updateURL();
            updateProductCount();

        });

    });

    sortSelect.addEventListener("change", () => {

        sortProducts();
        updateURL();

    });

    /* -----------------------------------
       Initial Load
    ----------------------------------- */

    filterProducts();
    sortProducts();
    updateProductCount();

    

});