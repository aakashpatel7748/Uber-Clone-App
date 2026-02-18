import React from 'react'

const VehiclePanel = (props) => {
    return (
        <div>
            <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
                props.setVehiclePanel(false)
            }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
            <h3 className='text-2xl font-semibold mb-5 text-gray-800'>Choose a Vehicle</h3>

            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('car')
            }} className='flex border-2 active:border-black mb-3 rounded-2xl w-full p-3 items-center justify-between transition-all duration-200'>
                <img className='h-12' src="images/uber-car-images.jpg" alt="UberGo" />
                <div className='ml-2 w-1/2'>
                    <h4 className='font-semibold text-lg flex items-center gap-1'>UberGo <span><i className="ri-user-3-fill text-sm"></i>4</span></h4>
                    <h5 className='font-medium text-sm text-gray-800'>2 mins away </h5>
                    <p className='font-normal text-xs text-gray-500 leading-tight'>Affordable, compact rides for everyday travel</p>
                </div>
                <h2 className='text-xl font-bold text-gray-900'>₹{props.fare.car}</h2>
            </div>

            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('motorcycle')
            }} className='flex border-2 active:border-black mb-3 rounded-2xl w-full p-3 items-center justify-between transition-all duration-200'>
                <img className='h-12 ' src="images/uber-bike-images.jpg" alt="Moto" />
                <div className='ml-2 w-1/2'>
                    <h4 className='font-semibold text-lg flex items-center gap-1'>Moto <span><i className="ri-user-3-fill text-sm"></i>1</span></h4>
                    <h5 className='font-medium text-sm text-gray-800'>3 mins away </h5>
                    <p className='font-normal text-xs text-gray-500 leading-tight'>Affordable motorcycle rides for quick travel</p>
                </div>
                <h2 className='text-xl font-bold text-gray-900'>₹{props.fare.motorcycle}</h2>
            </div>

            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('auto')
            }} className='flex border-2 active:border-black mb-3 rounded-2xl w-full p-3 items-center justify-between transition-all duration-200'>
                <img className='h-12 w-12' src="images/uber-auto-image.jpg" alt="UberAuto" />
                <div className='ml-2 w-1/2'>
                    <h4 className='font-semibold text-lg flex items-center gap-1'>UberAuto <span><i className="ri-user-3-fill text-sm"></i>3</span></h4>
                    <h5 className='font-medium text-sm text-gray-800'>3 mins away </h5>
                    <p className='font-normal text-xs text-gray-500 leading-tight'>Affordable Auto rides with no hassle</p>
                </div>
                <h2 className='text-xl font-bold text-gray-900'>₹{props.fare.auto}</h2>
            </div>
        </div>
    )
}

export default VehiclePanel
