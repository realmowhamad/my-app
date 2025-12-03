
import { useRouter } from 'next/router'
import { useState } from 'react'

function BottomBar() {

    const router = useRouter()


    return (
        <>
            {/* Bottom Floating Bar */}
            <div
                className={` w-full h-12 bg-primary-400 text-white fixed bottom-0 cursor-pointer font-bold flex items-center justify-evenly md:justify-center z-40 md:gap-8`}
            >
                <p className="block">Checkout</p>
                <p>£0.00</p>
            </div>

        </>
    );
}

export default BottomBar;
