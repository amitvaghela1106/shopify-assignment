
document.addEventListener("submit", function (e) {

    if (!e.target.matches(".ajax-add-to-cart")) return;

    e.preventDefault();

    const form = e.target;

    const button = form.querySelector(".ajax-cart-btn");
    const btnText = button.querySelector(".btn-text");
    const loader = button.querySelector(".btn-loader");

    // Loading State
    button.disabled = true;
    btnText.style.display = "none";
    loader.style.display = "inline";

    const formData = new FormData(form);

    fetch("/cart/add.js", {
        method: "POST",
        body: formData,
        headers: {
            Accept: "application/json"
        }
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Unable to add product");
        }
        return res.json();
    })
    .then(item => {

        return fetch(window.location.pathname + "?sections=cart-drawer,cart-icon-bubble")
            .then(res => res.json())
            .then(sections => {

                const drawer = document.querySelector("cart-drawer");

                if (drawer) {

                    drawer.renderContents({
                        id: item.id,
                        sections: sections
                    });

                    drawer.classList.remove("is-empty");
                }

                // Success
                loader.style.display = "none";
                btnText.style.display = "inline";
                btnText.innerHTML = "✓ Added";

                setTimeout(() => {

                    btnText.innerHTML = "Add To Cart";
                    button.disabled = false;

                }, 1000);

            });

    })
    .catch(error => {

        console.error(error);

        loader.style.display = "none";
        btnText.style.display = "inline";
        btnText.innerHTML = "Try Again";

        button.disabled = false;

        alert("Unable to add product.");

    });

});