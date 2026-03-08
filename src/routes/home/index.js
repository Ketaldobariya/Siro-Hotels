import React from "react";
import Herosection from "./herosection";
import SiroJournal from "./sirojournal";
import HotelSection from "./hotelSection";
import MemberPage from "./member";
export default function HomePage(){
    return(
        <div>
            <Herosection/>
            <SiroJournal/>
            <HotelSection/>
            <MemberPage/>
        </div>    
);
}