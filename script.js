const WEB3FORMS_ACCESS_KEY = "761ac851-a89a-4e04-9ebe-e04353947f3c";
const WHATSAPP_NUMBER = "27672901090";

let selectedTreatment = "Precision Haircut & Blow-Dry (R320)";

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");
  if (!nav || !btn) return;

  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");
  if (!nav || !btn) return;

  nav.classList.remove("open");
  btn.setAttribute("aria-expanded", "false");
}

function filterServices(category, btnEl) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  btnEl.classList.add("active");

  document.querySelectorAll(".service-card").forEach((card) => {
    if (category === "all" || card.dataset.category === category) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

function openBooking(treatmentLabel) {
  selectedTreatment = treatmentLabel;
  const labelEl = document.getElementById("modalTreatmentLabel");
  if (labelEl) {
    labelEl.textContent = selectedTreatment;
  }

  const selectEl = document.getElementById("treatmentSelect");
  if (selectEl) {
    selectEl.value = selectedTreatment;
  }

  const formEl = document.getElementById("bookingForm");
  const successEl = document.getElementById("successState");
  const modalEl = document.getElementById("bookingModal");

  if (formEl) formEl.style.display = "block";
  if (successEl) successEl.style.display = "none";
  if (modalEl) modalEl.classList.add("open");
}

function syncTreatmentSelect() {
  const selectEl = document.getElementById("treatmentSelect");
  const labelEl = document.getElementById("modalTreatmentLabel");
  if (!selectEl) return;

  selectedTreatment = selectEl.value;
  if (labelEl) {
    labelEl.textContent = selectedTreatment;
  }
}

function closeBooking() {
  const modalEl = document.getElementById("bookingModal");
  if (modalEl) {
    modalEl.classList.remove("open");
  }
}

function handleBackdropClick(event) {
  if (event.target && event.target.id === "bookingModal") {
    closeBooking();
  }
}

async function sendToWeb3Forms(payload) {
  if (
    !WEB3FORMS_ACCESS_KEY ||
    WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY_HERE"
  ) {
    return;
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: "Essence Massage & Beauty Spa Website",
        ...payload,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      console.error("Web3Forms rejected submission:", data);
    }
  } catch (err) {
    console.error("Web3Forms submission failed:", err);
  }
}

async function submitModalBooking(event) {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const preferredTime = document.getElementById("preferredTime").value.trim();
  const message =
    document.getElementById("clientMessage").value.trim() || "No extra notes";
  const ref = "ES" + Math.floor(1000 + Math.random() * 9000);
  const btn = document.getElementById("bookingSubmitBtn");

  btn.disabled = true;
  btn.textContent = "Sending...";

  await sendToWeb3Forms({
    subject: `Essence Spa Booking Request: ${selectedTreatment} [#${ref}]`,
    name,
    email,
    whatsapp: phone,
    service: selectedTreatment,
    preferred_time: preferredTime,
    message,
    reference: `#${ref}`,
  });

  btn.disabled = false;
  btn.textContent = "Send Booking Request";

  document.getElementById("refCode").textContent = ref;
  document.getElementById("confirmationText").textContent =
    `Thank you, ${name}! Your booking request for ${selectedTreatment} (${preferredTime}) has been sent to our email.`;

  const waText = encodeURIComponent(
    `Hi Essence Massage & Beauty Spa! I sent a booking request:\n• Service: ${selectedTreatment}\n• Name: ${name}\n• WhatsApp: ${phone}\n• Preferred Time: ${preferredTime}\n• Notes: ${message}\n• Ref: #${ref}`,
  );
  document.getElementById("waConfirmBtn").href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  document.getElementById("bookingForm").style.display = "none";
  document.getElementById("successState").style.display = "block";
}

async function submitPageQuery(event) {
  event.preventDefault();

  const name = document.getElementById("pageName").value.trim();
  const email = document.getElementById("pageEmail").value.trim();
  const phone = document.getElementById("pagePhone").value.trim();
  const topic = document.getElementById("pageTopic").value;
  const message = document.getElementById("pageMessage").value.trim();
  const ref = "ES" + Math.floor(1000 + Math.random() * 9000);
  const btn = document.getElementById("pageSubmitBtn");

  btn.disabled = true;
  btn.textContent = "Sending...";

  await sendToWeb3Forms({
    subject: `Essence Spa Enquiry (${topic}) [#${ref}]`,
    name,
    email,
    whatsapp: phone,
    topic,
    message,
    reference: `#${ref}`,
  });

  btn.disabled = false;
  btn.textContent = "Send Enquiry";

  document.getElementById("pageRefCode").textContent = ref;
  document.getElementById("pageConfirmationText").textContent =
    `Thanks ${name}! Your enquiry about ${topic} has been sent to our email and we will reply shortly.`;

  const waText = encodeURIComponent(
    `Hi Essence Massage & Beauty Spa! Enquiry (${topic}):\n${message}\nName: ${name}\nRef: #${ref}`,
  );
  document.getElementById("pageWaBtn").href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  document.getElementById("pageQueryForm").style.display = "none";
  document.getElementById("pageSuccessState").style.display = "block";
}
