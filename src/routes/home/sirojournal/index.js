import React from "react";
import "./sirojurnal.scss"
import rightArro from "../../../assets/images/rightArrowBlack.svg" 
import leftArro from "../../../assets/images/leftArrowBlack.svg"
import journal1 from "../../../assets/images/journalcard1.webp"
import journal2 from "../../../assets/images/journalcard2.webp"
import journal3 from "../../../assets/images/journalcard3.webp"
export  default function SiroJournal(){
    return(
        <div className="journal-main-container">
            <div className="journal-contant">
                <div className="journal-title">
                    <h2>SIRO Journal</h2>
                </div>
                <div className="journal-pagination">
                    <div className="journal-page">
                        <img src={leftArro} alt="left Arrow"/>
                        <span>1 / 18</span>
                        <img src={rightArro} alt="right Arrow"/>
                    </div>
                </div>

            </div>
            <div className="journalcards">
                <div className="journalcard">
                    <div className="journal-img">
                        <img src={journal1} alt="journal1 image"/>
                        <div className="dark-imag"></div>
                    </div>
                    <div className="jounalcard-details animate__animated animate__fadeInLeft wow" data-wow-offset="100">
                        <span> NUTRITION</span>
                        <h4>5 tips to eat better this Ramadan</h4>
                        <div className="jounalcard-btn">
                            <button>READ MORE</button>
                        </div>

                    </div>
                </div>

                 <div className="journalcard">
                    <div className="journal-img">
                        <img src={journal2} alt="journal2 image"/>
                         <div className="dark-imag"></div>
                    </div>
                    <div className="jounalcard-details animate__animated animate__fadeInLeft wow" data-wow-offset="100">
                        <span> FITNESS</span>
                        <h4>Move better anywhere</h4>
                        <div className="jounalcard-btn">
                            <button>READ MORE</button>
                        </div>

                    </div>
                </div>


                 <div className="journalcard">
                    <div className="journal-img">
                        <img src={journal3} alt="journal3 image"/>
                         <div className="dark-imag"></div>
                    </div>
                    <div className="jounalcard-details animate__animated animate__fadeInLeft wow" data-wow-offset="100">
                        <span> THE SIRO PHILOSOPHY</span>
                        <h4>Built for better</h4>
                        <div className="jounalcard-btn">
                            <button>READ MORE</button>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}