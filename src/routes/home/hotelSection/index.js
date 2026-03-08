import React from "react";
import "./hotelsection.scss"
import backgroundImage from "../../../assets/images/hotelimage.webp"
export default function HotelSection(){
    return (
        <div className="hotelsection-main-cobtainer">
            
            <div className="hotelsection-bgimage">
                <img src={backgroundImage} alt="hotel background Image"/>
                <div className="hotelDarkbg"></div>
            <div className="hotelsection-contant animate__animated animate__fadeInLeft wow" data-wow-offset="200">
                <div className="hotelsection-title">
                <h2>A hotel by Kerzner International</h2>
                </div>
            <div className="hotelsection-paragraph">
                <p>Kerzner International is a globally renowned leader in the development and operation of destination resorts, ultra-luxury hotels, and exclusive private homes. Since 1993, Kerzner has expanded its iconic brand collection to include One&Only, Atlantis, SIRO and Rare Finds.</p>
            </div>
            <div className="learnmore-btn">
                <button className="button fill red">LEARN MORE</button>
            </div>
            </div>
            </div>

        </div>
    );
}