import React from "react";
import "./header.scss"
import seachicon from "../../assets/images/searchIcon.svg"
import logo from "../../assets/logo/SIROlogoWhite-svg.svg"

export default function Header() {
    return(
        <div>
            <header>
                <div className="header-main-container">
                    <div className="header-first-bgcolor">
                    <div className="header-first-container">
                        <div className="header-language">
                            <select>
                                <option selected >EN</option>
                                <option>AR</option>
                                <option>RU</option>
                            </select>
                        </div>
                        <div className="search-icon">
                            <img src={seachicon} alt="seach icon"/>
                        </div>

                    </div>
                    </div>

                    <div className="header-second-bgcolor">
                        <div className="header-second-container">
                            <div className="header-second-left">
                                <div className="header-details">
                                    <span>Hotels</span>
                                    <span>Our Philosophy</span>
                                    <span>The Journal</span>
                                    <span>Our App</span>
                                </div>
                            </div>
                            <div className="header-second-center">
                                <img src={logo} alt="logo"/>
                            </div>
                            <div className="header-second-right">
                                 <div className="header-details">
                                    <span>Membership</span>
                                    <span>Newsletter</span>
                                    <span>Contact Us</span>
                                    <div>
                                        <button className="button fill white">Book</button>
                                    </div>
                                </div>

                            </div>

                    </div>
                    
                </div>
                </div>
            </header>

        </div>
    );
}