const dropdowns = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const exchangeIcon = document.querySelector(".fa-arrow-right-arrow-left");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

const updateflag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// New API
const BASE_URL = "https://open.er-api.com/v6/latest";

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}/${fromCurr.value}`;

  try {
    let response = await fetch(URL);

    if (!response.ok) {
      throw new Error("Failed to fetch exchange rates");
    }

     let data = await response.json();


    let rate = data.rates[toCurr.value];
    let finalAmount = amtVal * rate;

    let msg = document.querySelector(".msg");
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    if (rate > 1) {
     msg.style.color = "#306D29";
    } else if (rate < 1) {
     msg.style.color = "#F62440";
    } else {
    msg.style.color = "#232F72";
   }

  } catch (error) {
    console.error("Fetch failed:", error);
  }
});

// Show default flags on page load
updateflag(fromCurr);
updateflag(toCurr);

exchangeIcon.addEventListener("click", () => {
    // Store the current "from" value
    let temp = fromCurr.value;

    // Swap the values
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    // Update the flags
    updateflag(fromCurr);
    updateflag(toCurr);
});