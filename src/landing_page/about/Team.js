import React from 'react';

function Team() {
    return (
        <div className="container border-top mb-5">
            <div className="row">
                <h1 className="text-center mt-5 p-5">People</h1>
            </div>

            <div className="row p-3 text-muted fs-6 " style={{lineHeight: "1.8", fontSize: "1.2em" }}>
                <div className="col-6  text-center">
                    <img src="media\images\nithinKamath.jpg" className="img-fluid" style={{width: "50%", borderRadius: "100%"}}/>
                    <h3 className="mt-3">Nithin Kamath</h3>
                    <p className="">Founder, CEO</p>
                </div>
                <div className="col-6 p-3">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing basketball is his zen.</p>

                    <p>Connect on <a href=""  style={{textDecoration: "none"}}>Homepage</a> / <a href=""  style={{textDecoration: "none"}}>TradingQnA</a> / <a href=""  style={{textDecoration: "none"}}>Twitter</a></p>
                </div>
            </div>
        </div>
    );  
}   

export default Team