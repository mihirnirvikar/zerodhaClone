import React from 'react';

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6 p-5 ">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>

                <div className="col-md-6 p-5 mt-4">
                    <h1>{productName}</h1>
                    <p className="text-muted, mt-3">{productDescription}</p>
                    <div className= "mt-3">
                        <a href={tryDemo} style={{marginLeft: "10px", textDecoration: "none"}}>Try Demo <i class="fa fa-long-arrow-right" ></i> </a>

                        <a href={learnMore} style={{marginLeft: "70px", textDecoration: "none"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                    </div>

                    <div className="mt-3">
                        <a href={googlePlay}><img src="media\images\googlePlayBadge.svg" alt="Google Play" className="img-fluid" style={{width: "20%", textDecoration: "none"}} /></a>

                        <a href={appStore}><img src="media\images\appStoreBadge.svg" alt="App Store" className="img-fluid" style={{width: "20%", marginLeft: "50px", textDecoration: "none"}} />  </a>
                    </div>

                </div>
            </div>
        </div>
    );
}   

export default LeftSection;