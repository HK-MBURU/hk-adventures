const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const bookingFormCard = document.getElementById("bookingFormCard");
const bookingFormLinks = document.querySelectorAll('a[href="#plan-trip"]');
const bookingForm = document.querySelector(".booking-form");
const showBookingForm = () => {
  if (bookingFormCard) {
    bookingFormCard.classList.remove("is-hidden");
  }
};
const hideBookingForm = () => {
  if (bookingFormCard) {
    bookingFormCard.classList.add("is-hidden");
  }
};

bookingFormLinks.forEach((link) => {
  link.addEventListener("click", showBookingForm);
  link.addEventListener("dblclick", (event) => {
    event.preventDefault();
    hideBookingForm();
  });
});

if (window.location.hash === "#plan-trip") {
  showBookingForm();
}

const bookingNextUrl = document.getElementById("bookingNextUrl");
if (bookingNextUrl) {
  const successUrl = new URL(window.location.href);
  successUrl.hash = "";
  successUrl.searchParams.set("booking", "success");
  bookingNextUrl.value = successUrl.toString();
}

const formatWhatsAppNumber = (raw) => {
  const digits = String(raw || "").replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
  if (!digits) return "";
  if (digits.startsWith("+")) return digits.slice(1);
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  return digits;
};

if (bookingForm) {
  bookingForm.addEventListener("submit", () => {
    const bookingData = {
      fullName: document.getElementById("bookingName")?.value?.trim() || "",
      email: document.getElementById("bookingEmail")?.value?.trim() || "",
      phone: document.getElementById("bookingPhone")?.value?.trim() || "",
      destination: document.getElementById("bookingDestination")?.value?.trim() || "",
      travelDate: document.getElementById("bookingTravelDate")?.value?.trim() || "",
      stayDays: document.getElementById("bookingStayDays")?.value?.trim() || "",
      travelers: document.getElementById("bookingTravelers")?.value?.trim() || "",
      notes: document.getElementById("bookingNotes")?.value?.trim() || "",
    };
    sessionStorage.setItem("hkLastBooking", JSON.stringify(bookingData));
  });
}

const showBookingSuccessScreen = (bookingData) => {
  const whatsappNumber = formatWhatsAppNumber(bookingData?.phone || "");
  const summaryLines = [
    bookingData?.destination ? `Destination: ${bookingData.destination}` : "",
    bookingData?.travelDate ? `Travel Date: ${bookingData.travelDate}` : "",
    bookingData?.stayDays ? `Duration: ${bookingData.stayDays} day(s)` : "",
    bookingData?.travelers ? `Travelers: ${bookingData.travelers}` : "",
  ].filter(Boolean);

  const whatsappText = encodeURIComponent(
    `Hello ${bookingData?.fullName || "Valued Traveler"}! ` +
      `Your HK Adventure reservation is received successfully.\n\n` +
      `${summaryLines.join("\n")}\n\n` +
      `HK Adventure Tours & Safaris\n\n` +
      `Thank you for choosing HK Adventure Tours & Safaris. ` +
      `Our team will contact you shortly with payment and confirmation details.`
  );
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${whatsappText}` : "";

  const successScreen = document.createElement("div");
  successScreen.className = "booking-success-screen";
  successScreen.innerHTML = `
    <div class="booking-success-card">
      <p class="booking-success-chip">Reservation Confirmed</p>
      <h2>Your application was successful</h2>
      <p>
        Thank you for choosing HK Adventure Tours & Safaris.
        We appreciate your trust and will contact you shortly with the next steps.
      </p>
      ${
        summaryLines.length
          ? `<div class="booking-success-meta">${summaryLines
              .map((line) => `<p>${line}</p>`)
              .join("")}</div>`
          : ""
      }
    </div>
  `;
  document.body.appendChild(successScreen);

  if (whatsappUrl) {
    window.setTimeout(() => {
      const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!popup) {
        window.location.href = whatsappUrl;
      }
    }, 700);
  }

  window.setTimeout(() => {
    successScreen.classList.add("is-leaving");
  }, 9600);

  window.setTimeout(() => {
    successScreen.remove();
    hideBookingForm();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 10000);
};

const bookingSuccessUrl = new URL(window.location.href);
if (bookingSuccessUrl.searchParams.get("booking") === "success") {
  let bookingData = null;
  try {
    bookingData = JSON.parse(sessionStorage.getItem("hkLastBooking") || "null");
  } catch {
    bookingData = null;
  }
  showBookingSuccessScreen(bookingData);
  sessionStorage.removeItem("hkLastBooking");
  bookingSuccessUrl.searchParams.delete("booking");
  bookingSuccessUrl.hash = "";
  window.history.replaceState({}, "", bookingSuccessUrl.toString());
}

const hero = document.querySelector(".hero");
if (hero) {
  const heroImages = [
    "./images/WhatsApp Image 2026-03-20 at 21.47.48.jpeg",
    "./images/five.jpeg",
    "./images/six.jpeg",
    "./images/three.jpeg",
    "./images/mombasa.jpeg",
    "./images/dubai.png",
    "./images/bangkok.jpeg",
    "./images/paris.jpeg",
    "./images/kuara.jpeg",
    "./images/london.jpeg",
    "./images/johannes.jpeg",
    "./images/cairo.jpeg",
    "./images/four.jpeg",
    "./images/two.jpeg",
  ];
  let heroIndex = 0;

  const setHeroBackground = () => {
    hero.style.backgroundImage = `linear-gradient(rgba(17, 31, 19, 0.48), rgba(17, 31, 19, 0.48)), url("${heroImages[heroIndex]}")`;
  };

  setHeroBackground();
  window.setInterval(() => {
    hero.classList.add("hero-fade");
    window.setTimeout(() => {
      heroIndex = (heroIndex + 1) % heroImages.length;
      setHeroBackground();
      hero.classList.remove("hero-fade");
    }, 250);
  }, 5000);
}

const packagesSection = document.getElementById("packages");
const bookingDestinationInput = document.getElementById("bookingDestination");
const bookingNotesInput = document.getElementById("bookingNotes");
const bookingStayDaysInput = document.getElementById("bookingStayDays");

if (packagesSection) {
  const sectionNote = packagesSection.querySelector(".section-note");
  const reservationInvoice = document.createElement("div");
  reservationInvoice.id = "reservationInvoice";
  reservationInvoice.className = "reservation-invoice is-hidden";
  if (sectionNote) {
    sectionNote.insertAdjacentElement("afterend", reservationInvoice);
  }

  const readDestinationData = (destinationHeading) => {
    const detailsCard = destinationHeading.closest("details");
    const packageName =
      detailsCard?.querySelector("summary")?.textContent?.trim() || "Featured Package";
    const destination = destinationHeading.textContent
      .replace(/^Destination:\s*/i, "")
      .trim();

    let duration = "";
    let amount = "";
    let sibling = destinationHeading.nextElementSibling;

    while (sibling && !sibling.matches("h4.package-subtitle, h5.package-subtitle")) {
      const blockText = sibling.textContent.replace(/\s+/g, " ").trim();

      if (!duration) {
        const durationMatch = blockText.match(/Duration:\s*([^|]+)/i);
        if (durationMatch?.[1]) {
          duration = durationMatch[1].trim();
        }
      }

      if (!amount) {
        const amountMatch = blockText.match(/(?:Total Cost|Estimated Cost):\s*\$?([\d,]+)/i);
        if (amountMatch?.[1]) {
          amount = `$${amountMatch[1]}`;
        }
      }

      sibling = sibling.nextElementSibling;
    }

    return {
      packageName,
      destination,
      duration: duration || "To be confirmed",
      amount: amount || "To be confirmed",
      stayDays:
        Number.parseInt((duration.match(/(\d+)\s*days?/i) || [])[1] || "", 10) || null,
    };
  };

  const createInvoiceMessage = (selection) => {
    const now = new Date();
    const reservationId = `HK-${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      "0"
    )}${String(now.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const createdAt = now.toLocaleString();

    reservationInvoice.innerHTML = `
      <h3>Reservation Invoice</h3>
      <p><strong>Invoice ID:</strong> ${reservationId}</p>
      <p><strong>Package:</strong> ${selection.packageName}</p>
      <p><strong>Destination:</strong> ${selection.destination}</p>
      <p><strong>Duration:</strong> ${selection.duration}</p>
      <p><strong>Amount:</strong> ${selection.amount}</p>
      <p><strong>Status:</strong> Pending confirmation</p>
      <p><strong>Created:</strong> ${createdAt}</p>
      <p class="invoice-note">Complete and send the booking form below to finalize this reservation.</p>
    `;
    reservationInvoice.classList.remove("is-hidden");
  };

  const destinationHeadings = packagesSection.querySelectorAll(
    ".package-folder h5.package-subtitle, .package-folder h4.package-subtitle"
  );

  destinationHeadings.forEach((heading) => {
    const headingText = heading.textContent.trim();
    if (!headingText || /^Destinations?:$/i.test(headingText)) {
      return;
    }

    const bookNowBtn = document.createElement("button");
    bookNowBtn.type = "button";
    bookNowBtn.className = "btn btn-primary package-book-btn";
    bookNowBtn.textContent = "Book Now";

    bookNowBtn.addEventListener("click", () => {
      const selection = readDestinationData(heading);
      createInvoiceMessage(selection);
      showBookingForm();

      if (bookingDestinationInput) {
        bookingDestinationInput.value = selection.destination;
      }
      if (bookingStayDaysInput && selection.stayDays) {
        bookingStayDaysInput.value = String(selection.stayDays);
      }
      if (bookingNotesInput) {
        bookingNotesInput.value = `Reservation request for ${selection.packageName} - ${selection.destination}. Duration: ${selection.duration}. Amount: ${selection.amount}.`;
      }

      const bookingSection = document.getElementById("plan-trip");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    let insertAfter = heading;
    let cursor = heading.nextElementSibling;
    while (cursor && !cursor.matches("h4.package-subtitle, h5.package-subtitle")) {
      insertAfter = cursor;
      cursor = cursor.nextElementSibling;
    }

    insertAfter.insertAdjacentElement("afterend", bookNowBtn);
  });
}
