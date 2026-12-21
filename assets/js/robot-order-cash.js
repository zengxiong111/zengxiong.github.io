// The HTML table also works as a static example when scripts are disabled.
(() => {
  const root = document.getElementById("order-cash");
  const count = root.querySelector("#order-count");
  const deposit = root.querySelector("#order-deposit");
  const table = root.querySelector("table");
  const amount = new Intl.NumberFormat("en-US");
  const price = 200000;
  const hardware = 100000;
  const installation = 40000;

  function balances(units, upfrontPct, factoryPct) {
    const upfront = price * upfrontPct / 100;
    const factory = price * factoryPct / 100;
    const final = price - upfront - factory;
    const payments = [upfront, -hardware, factory, -installation, final];
    let balance = 0;
    return payments.map(payment => {
      balance += units * payment;
      return balance;
    });
  }

  function render() {
    const units = count.valueAsNumber;
    const pct = deposit.valueAsNumber;
    root.querySelector("#order-count-value").value = units;
    root.querySelector("#order-deposit-value").value = pct + "%";
    deposit.setAttribute("aria-valuetext", pct + "%");
    root.querySelector("#order-split").textContent = pct + "% / 30% / " + (70 - pct) + "%";

    const plans = [balances(units, 20, 0), balances(units, pct, 30)];
    const scale = Math.max(...plans.flat().map(Math.abs));
    plans.forEach((plan, index) => {
      const column = index + 1;
      plan.forEach((cash, row) => {
        const cell = table.tBodies[0].rows[row].cells[column];
        const sign = cash < 0 ? "−" : cash > 0 ? "+" : "";
        cell.textContent = sign + amount.format(Math.abs(cash));
        cell.classList.toggle("deficit", cash < 0);
        cell.style.setProperty("--bar", (48 * Math.abs(cash) / scale) + "%");
      });
      const gap = Math.max(0, -Math.min(...plan));
      table.tFoot.rows[0].cells[column].textContent = amount.format(gap);
    });
  }

  count.addEventListener("input", render);
  deposit.addEventListener("input", render);
  render();
  root.querySelector(".order-controls").hidden = false;
})();
