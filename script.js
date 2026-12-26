
// CUPID - Website interactions

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(event) {
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Custom hamper order form
const orderForm = document.getElementById('cupid-order');

if (orderForm) {
  orderForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(orderForm);
    const details = [];

    formData.forEach((value, key) => {
      details.push(`${key}: ${value}`);
    });

    const message = encodeURIComponent(
      "Hello CUPID! I'd like to place a hamper order 💗\n\n" +
      details.join("\n")
    );

    // Add CUPID's WhatsApp business number here later
    const phoneNumber = "91XXXXXXXXXX";

    if (phoneNumber === "91XXXXXXXXXX") {
      alert("Please add CUPID's WhatsApp number first!");
      return;
    }

    window.open(
      `https://wa.me/${phoneNumber}?text=${message}`,
      "_blank"
    );
  });
}

function showCategory(category) {
  if (category !== "birthday") {
    alert("This collection is coming soon! 💗");
    return;
  }

  let collection = document.getElementById("cupid-birthday-collection");

  if (!collection) {
    collection = document.createElement("section");
    collection.id = "cupid-birthday-collection";
    collection.className = "collection-section";
    document.getElementById("order").before(collection);
  }

  const hampers = [
    {
      name: "CUPID MINI",
      price: "₹199",
      size: "Small aesthetic gift box",
      items: "2 Dairy Milk mini chocolates, cute scrunchie, mini birthday card, handwritten note, pink tissue paper, ribbon and thank-you tag."
    },
    {
      name: "CUPID CLASSIC",
      price: "₹399",
      size: "Medium aesthetic gift box",
      items: "Dairy Milk chocolate, 2 mini chocolates, cute scrunchie, cute bracelet, birthday greeting card, personalised handwritten letter, decorative packaging and thank-you tag."
    },
    {
      name: "CUPID PREMIUM",
      price: "₹699",
      size: "Large premium gift box",
      items: "Dairy Milk Silk, 3 mini chocolates, cute bunny plushie, cute bracelet, aesthetic keychain, stationery set, personalised birthday letter, greeting card, premium packaging and thank-you tag."
    }
  ];

  collection.innerHTML = `
    <div class="order-heading">
      <p class="eyebrow">MADE WITH LOVE 🎀</p>
      <h2>Birthday Collection</h2>
      <p>Little boxes filled with birthday happiness.</p>
    </div>

    <div class="birthday-products">
      ${hampers.map(hamper => `
        <div class="birthday-card">
          <h3>${hamper.name}</h3>
          <h2>${hamper.price}</h2>
          <p>${hamper.size}</p>
          <p>${hamper.items}</p>
          <button onclick="document.getElementById('order').scrollIntoView({behavior:'smooth'})">
            Customise & Order ♡
          </button>
        </div>
      `).join("")}
    </div>
  `;

  collection.scrollIntoView({ behavior: "smooth" });
}
function orderHamper(hamperName) {
    window.location.href =
        "order.html?hamper=" + encodeURIComponent(hamperName);
}