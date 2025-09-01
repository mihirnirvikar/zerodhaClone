import React from "react";

function Universe() {
  return (
    <div className="container mb-5">
      <div className="row text-center mt-5 p-2">
        <h2 className="mt-5">The Zerodha Universe</h2>
        <h5 className="fs-4 mt-3 text-muted">
          Our asset management venture that is creating simple and transparent
          index funds to help you save for your goals.
        </h5>
      

      <div className="col-md-4 p-5 ">
        <img
          src="media/images/zerodhaFundhouse.png"
          alt="Zerodha Fund House"
          className="img-fluid" style={{ width: "200px", height: "80px" }}
        />
        <p className="text-muted mt-3 fs-6">
          Options trading platform that lets you create strategies, analyze
          positions, and examine data points like open interest, FII/DII, and
          more.
        </p>
      </div>

      <div className="col-md-4 p-5">
        <img
          src="media/images/sensibullLogo.svg"
          alt="Sensibull"
          className="img-fluid" style={{ width: "200px", height: "80px" }}
        />
        <p className="text-muted mt-3">
          Investment research platform that offers detailed insights on stocks,
          sectors, supply chains, and more.
        </p>
      </div>

      <div className="col-md-4 p-5">
        <img src="media/images/tijori.svg" alt="Tijori" className="img-fluid" style={{ width: "200px", height: "80px" }} />
        <p className="text-muted mt-3">
          Systematic trading platform that allows you to create and backtest
          strategies without coding.
        </p>
      </div>

      <div className="col-md-4 p-5 ">
        <img
          src="media/images/streakLogo.png"
          alt="Streak"
          className="img-fluid" style={{ width: "200px", height: "80px" }}
        />
        <p className="text-muted mt-3">
          Thematic investing platform that helps you invest in diversified
          baskets of stocks on ETFs.
        </p>
      </div>

      <div className="col-md-4 p-5  ">
        <img
          src="media/images/smallcaseLogo.png"
          alt="Smallcase"
          className="img-fluid" style={{ width: "200px", height: "80px" }}
        />
        <p className="text-muted mt-3">
          Personalized advice on life and health insurance. No spam and no
          mis-selling.
        </p>
      </div>

      <div className="col-md-4 p-5  ">
        <img
          src="media/images/dittoLogo.png"
          alt="Ditto"
          className="img-fluid" style={{ width: "200px", height: "80px" }}
        />
        <p className="text-muted mt-3 ">
          Buy direct mutual funds online, commission-free, delivered directly to
          your Demat account.
        </p>
      </div>
      </div>

      <button
        className="btn btn-primary fs-6 mb-5"
        style={{
          justifyContent: "center",
          justifyitems: "center",
          display: "block",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Sign up for free
      </button>
    </div>

  );
}

export default Universe;
