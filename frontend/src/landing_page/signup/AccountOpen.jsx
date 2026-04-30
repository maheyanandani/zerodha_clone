import React from "react";
import "./Signup.css";

function AccountOpen(){
    return(
        <>
        <div className="accountopen-sec">
            <div className="accountopen-photo">
                <img src="/assets/account_open.svg" alt="accountopenphoto" className="account-photo" />
            </div>

            <div className="accountopen-form">
                <p className="form-head"> Signup Now </p>
                <p className="form-content">Or track your existing application</p>
                <div className="form">
                    <a href="#" className="indian-flag"><img src="/assets/india-flag.svg" /> &nbsp; + 91</a>
                    <input placeholder="Enter your mobile number" className="openAcc-inp" />
                </div><br/>
                <a class="accountopen-btn">Get OTP</a><br/><br/>
                <p className="accountopen-policy">By proceeding, you agree to the Zerodha <a href="#">terms & privacy policy</a></p>
                <hr />
                <p className="accountopen-policy">Looking to open an NRI account? <a href="#">Click here</a></p>
                <br/><br />
            </div>
        </div>
        </>
    )
}
export default AccountOpen;