import React from "react";

function Brokerage() {
  return (
    <div className="container p-5 mb-5">
      <div className="row border-bottom text-muted mb-5">
        <div className="col-5 p-4 mb-3">
            <a href="" style={{textDecoration: "none"}}><h1 className="fs-4">Brokerage calculator</h1></a>

            <ul className="mt-3">
                <li className="mb-2">Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.</li>
                <li className="mb-2">Flat ₹20 on all option trades.</li>
                <li className="mb-2">Free equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</li>
                <li className="mb-2">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</li>
                <li className="mb-2">No brokerage on delivery trades.</li>
                <li className="mb-2">No minimum brokerage.</li>
            </ul>
        </div>

        <div className="col-2 text-center p-4"></div>

        <div className="col-5 p-4 mb-3">
            <a href="" style={{textDecoration: "none"}}><h1 className="fs-4">List of charges</h1></a>
            <ul className="mt-3">
                <li className="mb-2">Transaction charges: ₹0.00345% of the turnover for equity delivery trades.</li>
                <li className="mb-2">Transaction charges: ₹0.00345% of the turnover for equity intraday trades.</li>
                <li className="mb-2">Transaction charges: ₹0.0009% of the turnover for equity F&O trades.</li>
                <li className="mb-2">Transaction charges: ₹0.0009% of the turnover for currency F&O trades.</li>
                <li className="mb-2">Transaction charges: ₹0.0009% of the turnover for commodity F&O trades.</li>
                <li className="mb-2">SEBI charges: ₹10 per crore on total turnover.</li>
            </ul>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
