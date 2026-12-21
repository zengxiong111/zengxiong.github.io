---
title: "Why More Robot Orders Can Drain a Startup’s Cash"
lang: en
permalink: /blog/robotics-cash-flow/
excerpt: "Ten dual-arm workstations earn the same CNY 600,000 in gross profit under two contracts. One requires the startup to put up CNY 1 million. Under the other, customer payments cover every bill as it falls due."
---

A customer wants 10,000 robots. Each sells for CNY 200,000 and costs CNY 140,000 to build. Would you take the order?

There’s CNY 600 million in gross profit on the table. But suppose the customer pays only after accepting the entire batch, and your suppliers insist on payment up front. **Where will you find CNY 1.4 billion before the first payment arrives?**

Reading Ben Bolte’s account of what happened at K-Scale made me want to follow the cash through a single robot order. It helps to start with a bookseller.

## 1. How Amazon could collect cash before paying suppliers

Imagine an online bookstore that takes delivery of a shipment on day 0, sells the books on day 10 and receives the money on day 12. The supplier gives the store 60 days to pay. For 48 days, the store has the cash in hand and still owes the supplier.

The [cash conversion cycle](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html) (CCC) measures the time between paying suppliers and collecting from customers.

**Cash conversion cycle = days in inventory + days sales outstanding − days payable outstanding**

For this hypothetical bookstore, the cycle is 10 + 2 − 60 = **−48 days**. If the store consistently buys and sells CNY 1 million worth of books a day, measured at cost, that timing gives it roughly CNY 48 million of supplier financing.

Amazon described this mechanism in its [2008 annual report](https://www.sec.gov/Archives/edgar/vprr/0901/09010927.pdf#page=28). It sold inventory fast enough to collect from customers before most supplier bills came due. That year, inventory turned over 12 times and payables averaged 62 days.

Amazon’s [IPO prospectus](https://www.sec.gov/Archives/edgar/data/1018724/0000891020-97-000868.txt) gives a real example of how earnings and cash flow can diverge. In the first quarter of 1997, Amazon lost about $3 million yet generated $1.2 million in operating cash flow. A $4.6 million increase in accounts payable and accrued expenses was a major reason.

Today’s sales can help pay last month’s bills. When sales slow, those bills still come due. Amazon also raised outside capital. By the end of March 1997, private sales of common and preferred stock had raised about $10.2 million. Its [1997 letter to shareholders](https://www.sec.gov/Archives/edgar/data/1018724/000103221002000654/dex991.txt) also mentions a $75 million loan.

## 2. When does a robotics startup spend the money?

A robot order can reverse that sequence. Suppose the manufacturer pays all direct costs when production starts and the customer puts down no deposit.

| Day | Milestone | Cumulative cash per robot (CNY) |
|---:|:---|---:|
| 0 | Pay production costs | −140,000 |
| 30 | Finish assembly | −140,000 |
| 60 | Complete testing | −140,000 |
| 90 | Deliver to the customer | −140,000 |
| 120 | Pass site acceptance | −140,000 |
| 180 | Collect full payment | +60,000 |

Every robot earns a 30% gross margin, but the company has to finance six months of production. Assuming 30-day months and 100 new units a month, it must cover **100 × CNY 140,000 × 6 = CNY 84 million** before the first payment arrives. At 1,000 units a month, the figure rises to **CNY 840 million**. That leaves out R&D, facilities, sales and support.

Consider two ways to reduce that initial outlay at 100 units a month. Getting paid a month sooner cuts the funding requirement by one batch, or CNY 14 million. Cutting unit cost by CNY 10,000 saves CNY 6 million across the six batches and adds CNY 10,000 to gross profit on every unit sold. Which one I’d prioritize depends on whether the more urgent problem is cash or margin.

### K-Scale’s $2 million in preorders

I added up the K-Bot preorders in Table 17 of Appendix C in Ben Bolte’s [K-Scale Business Plan](https://ben.bolte.cc/posts/2025-09-01-kscale-plan/). After excluding orders marked with refund requests, I counted 140 orders for 146 robots.

| Item | Amount |
|:---|---:|
| Total preorder value | $2,015,839.17 |
| Amount recorded as paid | $97,711.97 |
| Share paid | **4.85%** |

On one $18,499 order, the buyer paid $500 up front. If a supplier needed payment that day, the order had contributed just $500 toward the bill. These figures capture the preorders at one point in time. They tell us little about eventual revenue or the company’s cash balance.

In the preface, Bolte recalls that K-Scale had less than two months of cash left heading into launch. A bridge round bought a few more months, but the company still couldn’t fund the design for manufacturability (DfM) work needed to ship. A company with paying customers can still run out of cash between the prototype and the first shipment.

## 3. Six questions I’d ask before scaling a robotics company

### 1. How much cash does the contract require up front?

Take a dual-arm workstation that sells for CNY 200,000. After collecting the deposit, the builder spends CNY 100,000 on hardware. After factory acceptance, it spends another CNY 40,000 installing the system on site. Assume payments arrive on time and set aside taxes and fixed overhead.

- **Plan A** collects 20% at signing and 80% at final site acceptance.
- **Plan B** collects 50% at signing, 30% at factory acceptance and 20% at final site acceptance.

Start ten workstations together. Under Plan A, the builder collects CNY 400,000 and then spends CNY 1.4 million. The gap peaks at **CNY 1 million**. Under Plan B, the CNY 1 million deposit covers the hardware, and the next CNY 600,000 more than covers installation. Both contracts earn CNY 600,000 in gross profit.

{% include robot-order-cash.html %}

Keep the batch at ten and move Plan B’s deposit to 40%. By factory acceptance, the customer has paid enough to cover all direct costs. Yet on the day the hardware bill comes due, the builder is still CNY 200,000 short. **I look for the lowest cash balance anywhere in the schedule.**

Getting a customer to pay earlier depends on what they can verify at the factory. Both parties can agree on test parts, run time, cycle time and the number of failures allowed. Tests that require the customer’s own production line can wait for site acceptance.

### 2. Which components are worth building in-house?

In Shenzhen, I’d start with commercially available arms, dexterous hands, depth cameras and the vendor’s control interfaces. I’d spend the first engineering hours on manipulation skills, task planning and failure recovery. Building a custom joint means paying for prototypes, tooling, spare parts and reliability tests.

If a purchased wrist repeatedly overheats during the acceptance run, the calculation changes. I can put a price on the downtime and delayed payments, then compare that with the cost of replacing the wrist or designing our own.

### 3. If customers pay monthly, who buys the robots?

Suppose a robot costs CNY 150,000 and rents for CNY 5,000 a month. Even with every payment collected in full, it takes **30 months** to recover the hardware cost, before maintenance, operating expenses or financing. Deploy 10,000 at once and the initial outlay is CNY 1.5 billion.

For robotics as a service (RaaS), I’d want to know who owns the equipment, who pays for idle time and whether a returned robot can go straight to another customer. A customer could buy the hardware and pay an annual software fee, or a leasing company could own the equipment. Either arrangement changes how much cash the startup needs. Someone still has to price in financing and repairs.

### 4. Which technical improvement gets the customer to sign off sooner?

Suppose a robot-use agent cuts deployment time for a new task from 30 days to three. The team finishes 27 days earlier. Does the final payment arrive 27 days sooner? If the customer can run acceptance tests only during a monthly production shutdown, the answer depends on whether the team catches an earlier window.

For each technical result, I’d track a second measure in the field. How many hours of testing on real hardware did sim-to-real transfer save? How many site visits did automatic calibration eliminate? How often does an operator still intervene per shift after we add failure recovery? With the same cycle time and success rate, how much does model quantization save on computing hardware per workstation?

### 5. What do we still have to rebuild for customer 100?

Two factories both need a robot to insert connectors. The second customer uses a different camera position, fixture and connector. How much of the first installation can we reuse?

I’d track the hours spent changing configuration, recalibrating, rewriting control code and troubleshooting on site. If every deployment takes two weeks of the same senior engineer’s time, doubling orders will quickly fill that engineer’s calendar. Reusable skills and regression tests start to pay off when the next installation requires only a parameter change and a test on the new part.

### 6. How much capital will the next CNY 100 million in sales take?

An established company can measure [return on invested capital](https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/returnmeasures.pdf) (ROIC) by dividing after-tax operating profit by invested capital. For a startup still developing its product, I’d ask a more immediate question when setting the budget. **If annual sales rise by CNY 100 million, how much more cash will be tied up in inventory, receivables and equipment, and for how long?**

That brings me back to the 10,000 robots. If the customer can accept and pay for smaller batches, the first payment could help fund the next round of purchases. Before taking the order, I’d sit down with the customer and agree on the size of the first batch, the test it has to pass and the day the money lands in the bank.
