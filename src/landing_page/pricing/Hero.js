import React from "react";

function Hero() {
  return (
    <div className="container p-5 border-bottom ">
      <div className="row border-bottom pb-5 mb-5">
        <h1 className="text-center text-muted">Pricing</h1>
        <h3 className="text-center text-muted fs-4 mt-3">
          Free equity investments and flat ₹20 traday and F&O trades.
        </h3>
      </div>

      <div className="row text-center text-muted p-5" >
        <div className="col-md-4">
            <img src="media/images/pricingEquity.svg" alt="Pricing Equity" className="img-fluid mb-3" style={{ height: "200px" }} />
            <h1 className="mb-3">Free equity delivery</h1>
            <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col-md-4">
            <img src="media/images/intradayTrades.svg" alt="Pricing Equity" className="img-fluid mb-3" style={{ height: "200px" }} />
            <h1 className="mb-3">Intraday and F&O trades</h1>
            <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col-md-4">
            <img src="media/images/pricing0.svg" alt="Pricing Equity" className="img-fluid mb-3" style={{ height: "200px" }} />
            <h1 className="mb-3">Free direct MF</h1>
            <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
