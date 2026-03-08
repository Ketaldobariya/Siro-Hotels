import React from "react";
import "./herosection.scss";
import herosectionvideo2 from "../../../assets/videos/14997475_1920_1080_25fps.mp4";
import herosectionvideo1 from "../../../assets/videos/HeaderBGVideo.mp4";
import herosectionvideo3 from "../../../assets/videos/15175130_3840_2160_30fps.mp4"
import herosectionvideo4 from "../../../assets/videos/3037539-uhd_3840_2160_30fps.mp4"
import pausebtn from "../../../assets/images/playButton.svg";
import unmutebtn from "../../../assets/images/unMuteButton.svg";

export default function Herosection() {
  return (
    <div className="herosection-container">
      <div className="herosection-ax">
        <div className="herosection-video-container">
          <video
            src={herosectionvideo2}
            autoPlay
            loop
            muted
            playsInline
          ></video>
          <div className="dark"></div>
        </div>
        <div className="herosection-content-container">
          <div className="herosection-content animate__animated animate__fadeInUp wow" data-wow-offset="150">
            <p>THE SIRO PHILOSOPHY</p>
            <h1>Destinations built for better</h1>
            <div className="herosection-content-text">
              <p>
                Discover how SIRO hotels are designed to support better
                wellness, routines and a more balanced way of living.
              </p>
            </div>
            <div className="herosection-content-button">
              <div className="herosection-content-btn">
                <button className="button fill white">READ MORE</button>
              </div>
            </div>
          </div>
        </div>
        <div className="image-container">
          <div className="herosection-image-container">
            <img src={pausebtn} alt="pause btn" />
            <img src={unmutebtn} alt="unmute btn" />
          </div>
        </div>
      </div>

      <div className="montenegro-ax">
        <div className="montenegro-video-container">
          <video
            src={herosectionvideo1}
            autoPlay
            loop
            muted
            playsInline
          ></video>
           <div className="dark"></div>
        </div>

        <div className="montenegro-content-container">
          <div className="montenegro-content animate__animated animate__fadeInUp wow" data-wow-offset="150">
            <p> SIRO BOKA PLACE</p>
            <h1>Better begins in Montenegro</h1>
            <div className="montenegro-content-text">
              <p>
                Stay at SIRO Boka Place, a haven of nature, adventure and
                wellbeing in the heart of Montenegro.
              </p>
            </div>
            <div className="montenegro-content-button">
              <div className="montenegro-content-btn">
                <button className="button fill white">EXPLORE</button>
              </div>
            </div>
          </div>
        </div>
        <div className="image-container">
          <div className="montenegro-image-container">
            <img src={pausebtn} alt="pause btn" />
          </div>
        </div>
      </div>


      <div className="montenegro-ax">
        <div className="montenegro-video-container">
          <video
            src={herosectionvideo3}
            autoPlay
            loop
            muted
            playsInline
          ></video>
            <div className="dark"></div>
        </div>

        <div className="montenegro-content-container">
          <div className="montenegro-content  animate__animated animate__fadeInUp wow" data-wow-offset="150">
            <p> SIRO ONE ZA'ABEEL</p>
            <h1>Live better in the heart of Dubai</h1>
            <div className="montenegro-content-text">
              <p>
                Stay at SIRO One Za’abeel, your base for world-class fitness, recovery and leisure, just steps from Dubai World Trade Centre.
              </p>
            </div>
            <div className="montenegro-content-button">
              <div className="montenegro-content-btn">
                <button className="button fill white">EXPLORE</button>
              </div>
            </div>
          </div>
        </div>
        <div className="image-container">
          <div className="montenegro-image-container">
            <img src={pausebtn} alt="pause btn" />
          </div>
        </div>
      </div>


       
      <div className="montenegro-ax">
        <div className="montenegro-video-container">
          <video
            src={herosectionvideo4}
            autoPlay
            loop
            muted
            playsInline
          ></video>
          <div className="dark"></div>
        </div>

        <div className="montenegro-content-container">
          <div className="montenegro-content animate__animated animate__fadeInUp wow" data-wow-offset="150">
            <p>Upcoming hotel</p>
            <h1>SIRO Brickell, Miami</h1>
            <div className="montenegro-content-button">
              <div className="montenegro-content-btn">
                <button className="button fill white">READ MORE</button>
              </div>
            </div>
          </div>
        </div>
        <div className="image-container">
          <div className="montenegro-image-container">
            <img src={pausebtn} alt="pause btn" />
            <img src={unmutebtn} alt="unmute btn" />
          </div>
        </div>
      </div>

    

    </div>
  );
}
