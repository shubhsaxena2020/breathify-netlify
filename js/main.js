// Replace with your live Razorpay key from https://dashboard.razorpay.com/app/keys
// Until this is set, the "Pay online" option shows a message and Cash on Delivery still works.
const RAZORPAY_KEY_ID = "RAZORPAY_KEY_ID_PLACEHOLDER";

// ---------- Hero gallery ----------
const galleryMain = document.getElementById("galleryMain");
const galleryThumbs = document.getElementById("galleryThumbs");
if (galleryMain && galleryThumbs) {
  galleryThumbs.addEventListener("click", (e) => {
    const img = e.target.closest("img[data-full]");
    if (!img) return;
    galleryMain.src = img.dataset.full;
    galleryThumbs.querySelectorAll("img").forEach((t) => t.classList.remove("active"));
    img.classList.add("active");
  });
}

// ---------- Scroll reveal (progressive enhancement: content is visible
// until this runs, so a blocked/broken script never hides the page) ----------
const revealEls = document.querySelectorAll(".scroll-reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  document.documentElement.classList.add("js-reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
}

// ---------- Order form: COD submits normally, Pay Online opens Razorpay first ----------
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    const method = orderForm.querySelector('input[name="payment_method"]:checked').value;
    const statusEl = document.getElementById("formStatus");

    if (method !== "Pay Online") return; // let Netlify Forms handle Cash on Delivery normally

    e.preventDefault();

    if (RAZORPAY_KEY_ID.includes("PLACEHOLDER") || typeof Razorpay === "undefined") {
      statusEl.textContent = "Online payment isn't set up yet — please choose Cash on Delivery, or contact us to pay online.";
      return;
    }

    const submitBtn = document.getElementById("orderSubmit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Opening secure payment…";

    const rzp = new Razorpay({
      key: RAZORPAY_KEY_ID,
      amount: 99900, // paise
      currency: "INR",
      name: "Breathify",
      description: "Breathify Fix Pro — Posture Corrector Belt",
      image: "/images/favicon.png",
      prefill: {
        name: orderForm.full_name.value,
        contact: orderForm.phone.value,
        email: orderForm.email.value,
      },
      handler: function (response) {
        document.getElementById("payment_id").value = response.razorpay_payment_id;
        statusEl.textContent = "Payment received — submitting your order…";
        orderForm.submit();
      },
      modal: {
        ondismiss: function () {
          submitBtn.disabled = false;
          submitBtn.textContent = "Place order — ₹999";
        },
      },
      theme: { color: "#1a73e8" },
    });

    rzp.open();
  });
}
