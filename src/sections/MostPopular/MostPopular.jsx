import './MostPopular.css'
import React from 'react'

import popular_01 from '../../assets/images/popular-01.jpg'
function MostPopular() {
  return (
    <>
        <div className="section-wrapper">
            <div className="section-header">
                <h4>Most Popular</h4>
            </div>
            <div className="most-popluar-items">
                <div className="most-popular-item">
                    <div className="card-wrapper">
                        <img src={popular_01} alt="" />
                        <div className="most-popular-item-content">
                            <h4 className="most-popular-item-title">
                                Fortnite
                                <br />
                                Sandbox
                            </h4>
                            <ul>
                                <li><span>4.8</span></li>
                                <li><span>2.3M</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default MostPopular