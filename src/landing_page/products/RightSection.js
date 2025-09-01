import React from 'react';

function RightSection({imageURL, productName, productDescription, learnMore}) {
    return (
        <div className="container">
            <div className="row mt-3">
                <div className="col-md-6 p-5 mt-5 ">
                    <h1>{productName}</h1>
                    <p className="text-muted mt-3">{productDescription}</p>
                    <div className="mt-3">
                        <a href={learnMore} style={{ textDecoration: "none" }}>Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                </div>
                <div className="col-md-6 p-5">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>
            </div>
        </div>
    );
}

export default RightSection;