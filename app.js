// Drip pricing: totals are shown as a transparent comparison.
const money = value => `$${value.toFixed(2)}`;

// Fake countdown: intentionally restarts to demonstrate a deceptive timer.
let seconds = 8;
const fakeTimer = document.getElementById("fakeTimer");
setInterval(() => {
  seconds = seconds <= 0 ? 8 : seconds - 1;
  fakeTimer.textContent = `00:${String(seconds).padStart(2, "0")}`;
}, 1000);
document.getElementById("restartTimer").addEventListener("click", () => {
  seconds = 8;
  fakeTimer.textContent = "00:08";
  document.getElementById("fakeResult").textContent = "Timer restarted after the buy click — a warning sign.";
});

// Preselected add-on vs explicit opt-in.
function bindInsurance(inputId, totalId, buttonId) {
  const input = document.getElementById(inputId);
  const total = document.getElementById(totalId);
  const button = document.getElementById(buttonId);
  const render = () => {
    const amount = 120 + (input.checked ? 4.99 : 0);
    total.textContent = money(amount);
    button.textContent = `Pay ${money(amount)}`;
    input.closest(".insurance").classList.toggle("selected", input.checked);
  };
  input.addEventListener("change", render);
  button.addEventListener("click", () => {
    button.textContent = "Demo checkout · " + total.textContent;
  });
  render();
}
bindInsurance("sneakInsurance", "sneakTotal", "sneakPay");
bindInsurance("honestInsurance", "honestTotal", "honestPay");

// Confirmshaming: show the contrast without submitting personal data.
document.getElementById("guiltDecline").addEventListener("click", () => {
  document.getElementById("guiltResult").textContent = "Declined — but the interface tried to shame the choice.";
});
document.getElementById("guiltAccept").addEventListener("click", () => {
  document.getElementById("guiltResult").textContent = "Offer selected in this local demo.";
});
document.getElementById("neutralDecline").addEventListener("click", () => {
  document.getElementById("neutralResult").textContent = "No thanks. Your choice is respected.";
});
document.getElementById("neutralAccept").addEventListener("click", () => {
  document.getElementById("neutralResult").textContent = "Offer selected in this local demo.";
});

// Misdirection: the deliberately buried reject path has 3 interactions.
let rejectStage = 0;
document.getElementById("acceptEasy").addEventListener("click", () => {
  document.getElementById("misleadResult").textContent = "Accepted in 1 click.";
});
document.getElementById("openReject").addEventListener("click", () => {
  rejectStage = 1;
  document.getElementById("rejectStep").hidden = false;
  document.getElementById("misleadResult").textContent = "Step 1 of 3: options opened.";
});
document.getElementById("rejectStepTwo").addEventListener("click", () => {
  rejectStage = 2;
  document.getElementById("misleadResult").textContent = "Step 2 of 3: find the reject control.";
});
document.getElementById("rejectStepThree").addEventListener("click", () => {
  rejectStage = 3;
  document.getElementById("misleadResult").textContent = `Rejected after ${rejectStage} clicks.`;
});
document.getElementById("acceptEqual").addEventListener("click", () => {
  document.getElementById("equalResult").textContent = "Accepted in 1 click.";
});
document.getElementById("rejectEqual").addEventListener("click", () => {
  document.getElementById("equalResult").textContent = "Rejected in 1 click. Same visibility, same effort.";
});
document.getElementById("equalManage").addEventListener("click", () => {
  document.getElementById("equalResult").textContent = "Preference controls opened in this demo.";
});

// Roach motel: show the extra steps, then complete the cancellation demo.
const cancelButtons = [...document.querySelectorAll("#cancelSteps button")];
let cancelIndex = 0;
cancelButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (index !== cancelIndex) {
      document.getElementById("cancelResult").textContent = `Step ${cancelIndex + 1} is next: follow the sequence to cancel.`;
      return;
    }
    button.disabled = true;
    cancelIndex++;
    document.getElementById("cancelCount").textContent = `${7 - cancelIndex} taps left`;
    if (cancelIndex === cancelButtons.length) {
      document.getElementById("cancelDone").hidden = false;
      document.getElementById("cancelResult").textContent = "Cancelled after 7 steps in the deliberately difficult demo.";
    }
  });
});
document.getElementById("easyCancel").addEventListener("click", () => {
  document.getElementById("easyDone").hidden = false;
});
