import React from "react";
import "./member.scss"
import memberlogo from "../../../assets/images/Membership-Logo.svg"
import sirologo from "../../../assets/images/SIRO-svg.svg"
export default function MemberPage(){
    return(
             <div className="siromembership-container">
            <div className="siromembershipCard-container-1">
                <div className="becomeMenberCard">
                    <img src={memberlogo} alt="Siroticklogo"/>
                    <h2>Become a SIRO member</h2>
                    <p>Join SIRO and unlock a range of exclusive fitness, wellness and retail benefits.</p>
                    <button className="siromember-signup-btn button outline red" >SIGN UP</button>

                </div>
                <div className="SIROAppcard">
                     <img src={sirologo} alt="SiroSlogo"/>
                     <h2>The SIRO app</h2>
                     <p>Plan your stay and explore fitness activities&nbsp;and&nbsp;recovery treatments with&nbsp;a tap.</p>
                     <button class="siromember-down-btn button outline red">DOWNLOAD NOW</button>

                </div>


            </div>

        </div>
    );
}